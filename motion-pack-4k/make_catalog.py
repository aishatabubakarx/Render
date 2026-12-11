import json,re
clips=[]
def add(page,g,v,dur,name,loop):
    i=len(clips)+1
    slug=re.sub(r'[^a-z0-9]+','_',name.lower()).strip('_')[:22].rstrip('_')
    clips.append(dict(id=i,page=page,g=g,v=v,dur=dur,title=name,slug=slug,kind='page',mode='opaque',loop=loop,cat=page,file=page+'.html'))
add('xmas',0,0,15,'golden snow frame',True)
for v,n in enumerate('frosty night,new year fireworks,valentine hearts,autumn leaves,cherry blossom,deep sea bubbles,birthday confetti,halloween moon,firefly forest,neon retro'.split(',')):
    add('ten',0,v,15,n+' screen',True)
F=['nebula,halo ring,silk wave,spiral galaxy,rose vortex,twin clouds,ribbon flow,silver sphere,rising column,blue starburst',
 'soft snow,blizzard,wind from left,wind from right,big bokeh,crystal flakes,swirling snow,into camera,fine powder,candle snow',
 'classic blue,midnight avatar,magenta key,slide answer,video call,top banner,neon rings,light minimal,sunset glass,upright phone',
 'fireball,white blast,blue plasma,toxic green,violet nova,ground burst,dust ring,double hit,mushroom cloud,ember cloud',
 'red rose,pink blossom,white petals,gold petals,crosswind,whirlpool,rising petals,centre burst,close up drift,side shower']
for g,row in enumerate(F):
    pre=['gold dust','snow','call','blast','petals'][g]
    for v,n in enumerate(row.split(',')):
        add('fifty',g,v,[10,10,10,5,10][g],pre+' '+n,g!=3)
S=['floating clocks,time tunnel,grand clock,gear works,falling clocks,hourglass,flip countdown,pendulums,time vortex,sundial',
 'fire frame,fire portal,lightning frame,flame lower third,smoke frame,sparkler trace,ice growth,neon plasma,green fire triangle,ember corners',
 'loading bar,progress ring,battery,liquid fill,odometer,block build,calendar flip,countdown,terminal,gathering lights',
 'neon bubble,paper card,giant marks,chat bubbles,chalkboard,comic burst,glass card,editorial,thought cloud,sticky note',
 'word cloud,filling in,bar chart,paid stamp,receipt printer,word sphere,calculator,envelope,coin stacks,type wall']
for g,row in enumerate(S):
    for v,n in enumerate(row.split(',')):
        add('five',g,v,8,['time','','new year','quote','invoice'][g]+' '+n,g in(0,1) and not(g==1 and v in(5,6)))
for v,n in enumerate('perspective,network,depth flight,gold orbit,data rain,tile mosaic,sunburst,magnifier,bubbles,split flap'.split(',')):
    add('inv',0,v,8,'invoice '+n,True)
for v,n in enumerate('marketing,insurance,startup,security,healthcare,education,logistics,property,strategy,growth'.split(',')):
    add('words',0,v,8,n+' title',True)
for v,n in enumerate('travel,cuisine,fitness,music,photography,ecology,science,sports,fashion,coffee,shopping,banking,hiring,schedule,message,innovation,farming,software,news,charity'.split(',')):
    add('more',0,v,8,n+' title',True)
json.dump(dict(name='motion-pack',clips=clips),open('catalog.json','w'),indent=0)
print(len(clips),max(len(f"{c['id']:03d}_{c['slug']}.mov") for c in clips))
