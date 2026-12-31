"""Keep the Adobe-only and three-site render checks identical."""
import json
import sys
from pathlib import Path
from encode import render

if __name__=='__main__':
    item=json.loads(Path('list.json').read_text())[int(sys.argv[1])-1]
    render(item,int(sys.argv[2]) if len(sys.argv)>2 else None)
