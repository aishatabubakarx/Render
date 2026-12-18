"""Generate the finite recovery chain. Runners keep the same workflow run ID."""
from pathlib import Path
root=Path('.github/workflows')
base=(root/'render.yml').read_text().split('  render:\n')[0].split('  pass1:\n')[0]
if 'actions: read' not in base:
    base=base.replace('ubuntu-latest','ubuntu-24.04').replace('  contents: read','  contents: read\n  actions: read')
    base=base.replace('      - id: plan','''      - uses: actions/setup-python@v5
        with:
          python-version: '3.12'
      - name: Test the browser, shaders and encoder before starting the matrix
        timeout-minutes: 18
        run: bash setup.sh
      - name: Check sample frames including 503 to 505
        timeout-minutes: 12
        run: |
          python verify.py
          python -u smoke.py
      - id: plan''')
    base=base.replace('          archive: false','          archive: false\n          overwrite: true')
    base=base.replace('    outputs:',"    outputs:\n      again: 'true'")
out=base
for w in range(1,9):
    prev='plan' if w==1 else 'audit'+str(w-1)
    out+='''
  passNUM:
    name: Pass NUM • Render ${{ matrix.ids }}
    needs: PREV
    if: ${{ !cancelled() && needs.PREV.result == 'success' && needs.PREV.outputs.again == 'true' }}
    runs-on: ubuntu-24.04
    timeout-minutes: 345
    continue-on-error: true
    strategy:
      fail-fast: false
      matrix: ${{ fromJSON(needs.PREV.outputs.matrix) }}
    env:
      GROUP_IDS: ${{ matrix.ids }}
    steps:
      - uses: actions/checkout@v4
        with:
          persist-credentials: false
      - uses: actions/setup-python@v5
        with:
          python-version: '3.12'
      - name: Install browser and encoder
        timeout-minutes: 18
        run: bash setup.sh
      - uses: actions/download-artifact@v5
        if: matrix.checkpoint != ''
        with:
          name: ${{ matrix.checkpoint }}
          path: state
'''.replace('NUM',str(w)).replace('PREV',prev)
    for phase in [1,2]:
        condition="steps.check1.outputs.done == 'false' && " if phase==2 else ''
        out+='''
      - name: Render up to 105 minutes • phase PHASE
        id: workPHASE
        if: CONDsuccess()
        shell: bash
        run: |
          set +e
          timeout -k 60s 116m python -u resume.py work "$GROUP_IDS" --minutes 105
          status=$?
          echo "status=$status" >> "$GITHUB_OUTPUT"
          if [[ $status != 0 ]]; then
            echo "::warning::Renderer exited $status. Checking completed work for automatic recovery."
          fi
          exit 0
      - id: checkPHASE
        name: Inspect completed segments and media
        if: steps.workPHASE.outcome == 'success'
        run: python resume.py inspect "$GROUP_IDS"
      - name: Save recovery point PHASE
        if: steps.checkPHASE.outputs.done == 'false' && steps.checkPHASE.outputs.progress != '0' && steps.checkPHASE.outputs.progress != PRIOR
        timeout-minutes: 18
        uses: actions/upload-artifact@v7
        with:
          name: cp-${{ matrix.key }}-${{ github.run_attempt }}-NUM-PHASE-${{ steps.checkPHASE.outputs.progress }}
          path: state/
          compression-level: 0
          retention-days: 7
          if-no-files-found: error
'''.replace('PHASE',str(phase)).replace('COND',condition).replace('NUM',str(w)).replace('PRIOR',"matrix.units" if phase==1 else "steps.check1.outputs.progress")
    out+='''
      - name: Publish verified JPEGs
        if: (steps.check1.outputs.done == 'true' || steps.check2.outputs.done == 'true') && !matrix.photo && hashFiles('images/*.jpg') != ''
        uses: actions/upload-artifact@v7
        with:
          name: images-${{ matrix.key }}
          path: images/*.jpg
          retention-days: 7
          compression-level: 0
          if-no-files-found: error
      - name: Publish verified movies
        if: (steps.check1.outputs.done == 'true' || steps.check2.outputs.done == 'true') && !matrix.video
        uses: actions/upload-artifact@v7
        with:
          name: clips-${{ matrix.key }}
          path: output/*.mov
          retention-days: 7
          compression-level: 0
          if-no-files-found: error
      - name: Preserve work if publishing failed
        if: failure() && (steps.check1.outputs.done == 'true' || steps.check2.outputs.done == 'true')
        uses: actions/upload-artifact@v7
        with:
          name: cp-${{ matrix.key }}-${{ github.run_attempt }}-NUM-3-${{ steps.check2.outputs.progress || steps.check1.outputs.progress }}
          path: state/
          retention-days: 7
          compression-level: 0
          if-no-files-found: error
  auditNUM:
    name: Verify artifacts after pass NUM
    needs: [PREV, passNUM]
    if: ${{ !cancelled() && needs.PREV.result == 'success' && needs.PREV.outputs.again == 'true' }}
    runs-on: ubuntu-24.04
    outputs:
      matrix: ${{ steps.audit.outputs.matrix }}
      again: ${{ steps.audit.outputs.again }}
    steps:
      - uses: actions/checkout@v4
        with:
          persist-credentials: false
      - id: audit
        env:
          GH_TOKEN: ${{ github.token }}
          IDS: ${{ inputs.ids }}
          WAVE: 'NUM'
        run: python3 audit.py
'''.replace('NUM',str(w)).replace('PREV',prev)
(root/'render.yml').write_text(out.lstrip())
