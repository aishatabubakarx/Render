import csv,datetime,json,re,sys
from pathlib import Path
def write(folder,rows,date):
 folder.mkdir(parents=True,exist_ok=True)
 headers=['Filename,Title,Keywords,Category,Releases','Filename,Description,Keywords,Categories,Illustration,Mature Content,Editorial','originalfilename,title,description,keywords,city,region,country,specifysource,modelreleased,propertyreleased,release,copyright,price,pricelarge,editorial,datecreated']
 for j,site in enumerate(['AishatAbubakar','Shutterstock','Pond5']):
  with (folder/f'{site}_{date}.csv').open('w',newline='',encoding='utf8') as file:
   w=csv.writer(file);w.writerow(headers[j].split(','))
   for name,title,kw,ad,ss,desc,source in rows:
    w.writerow([[name,title,kw,ad,''],[name,desc,kw,ss,'Yes','No','No'],[name,title,desc,kw,'','','',source,'no','no','','Aishat Abubakar','','','no',date]][j])
def generate(clips,root,date):
 for still in [False,True]:
  rows=[]
  for c in clips:
   if still and 'still' not in c:continue
   m=c['meta'];name=f"{c['id']:03d}_{c['slug']}."+('jpg' if still else 'mov')
   t=re.sub(r' (Seamless )?Loop( 4K)?$| 4K$','',c['title']).strip()
   t=re.sub(r' (Seamless )?Loop$','',t)
   title=t if still else t+' Animation' if len(t)<=60 else t
   kw=[k.lower().strip() for k in m['kw'] if not re.search(r'youtube|tiktok|instagram|facebook|4k|uhd|3840|seconds|no text|no people|reels|shorts|loop|b.roll|hd$|9:16|16:9|animation|video|animated|motion graphic|motion background|footage',k,re.I)]
   kw=list(dict.fromkeys(kw+(['digital illustration','digital art','design','wallpaper','illustration','graphic resource'] if still else ['animation','motion graphics','loop','video','motion design','digital art'])))[:49]
   assert len(kw)>=10 and len(title)<=70 and len(name)<=30,(name,title,kw)
   mapping={'Abstract':'Backgrounds/Textures','Parks/Outdoor':'Nature','Healthcare/Medical':'Health care','Beauty/Fashion':'Objects','Interiors':'Buildings/Landmarks','Miscellaneous':'Objects'}
   ss=','.join(dict.fromkeys(mapping.get(k,k) for k in m['ss'].split(',')))
   desc=t+(' in a digital illustration' if still else ' in a fifteen second animation')+(' with a vertical composition.' if c['vertical'] else ' in widescreen format.')
   rows.append((name,title,','.join(kw),m['ad'],ss,desc,'Digital illustration' if still else 'Computer-generated animation'))
  if rows:write(Path(root)/('images' if still else 'videos'),rows,date)
if __name__=='__main__':
 generate(json.load(open('catalog.json'))['clips'],'csv',datetime.date.today().isoformat())
