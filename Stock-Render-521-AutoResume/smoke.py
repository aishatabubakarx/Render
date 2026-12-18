from resume import *
def smoke():
    with sync_playwright() as p:
        browser=launch(p)
        for i in (503,504,505,1,12,142):
            c=clips[i-1]
            pg=scene(browser,c,180)
            try:
                raw=snap(pg,180)
                image=Image.open(io.BytesIO(raw))
                if image.convert('RGB').getcolors(1) is not None:
                    raise RuntimeError(f'Blank scene {i}')
                encode(c,Path('probe.mov'),[raw,raw],2,180)
                print(f'Checked {i} {image.size}',flush=True)
            finally:pg.close()
        browser.close()
if __name__=='__main__':smoke()
