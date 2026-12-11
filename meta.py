import json
# per set: adobe category, shutterstock codes, shared keywords, clause
sets={
'words':(8,'BF,SS','keywords,word cloud,kinetic typography,title,business,concept,text animation,presentation','an animated topic title with related words'),
'xmas':(15,'HO,BG','christmas,xmas,green screen,chroma key,holiday,frame,winter,festive','a green screen panel framed by festive decoration'),
'ten':(8,'BG,HO','green screen,chroma key,frame,placeholder,copy space,border,seasonal,video template','an animated border around a green screen area'),
'0':(8,'AB,BG','particles,dust,glitter,sparkle,black background,abstract,glow,elegant','glowing particles moving on black'),
'1':(5,'NA,BG','snow,snowfall,winter,snowflakes,black background,overlay,cold,christmas','falling snow on black for screen blending'),
'2':(19,'TE,SS','incoming call,phone,smartphone,ringing,accept,decline,interface,mobile screen','an incoming phone call interface'),
'3':(8,'AB,BG','explosion,blast,burst,fireball,debris,vfx,black background,impact','a burst of cloud and debris on black'),
'4':(14,'NA,BG','petals,flower,falling,romantic,floral,black background,overlay,wedding','flower petals moving on black'),
'f0':(8,'AB,OB','time,clock,deadline,schedule,hours,passing time,countdown,concept','an animated concept about time'),
'f1':(8,'AB,BG','frame,border,glowing,black background,overlay,copy space,effect,energy','a glowing animated frame with an empty centre'),
'f2':(15,'HO,SS','new year,2027,loading,progress,celebration,new year eve,january,countdown','a new year 2027 transition animation'),
'f3':(8,'BG,SS','quote,speech bubble,quotation marks,copy space,testimonial,message,template,text box','an empty quote box with space for text'),
'f4':(3,'BF,SS','invoice,billing,payment,finance,accounting,business,money,bill','an animated invoice and billing concept')}
# one line per clip, written from its rendered still
T='''Golden snowflakes and bokeh around a green screen|gold snowflakes,bokeh,red,navy
Frosty blue snowflake frame green screen|ice,frost,blue,snowflake border
Fireworks and gold stars around green screen|fireworks,new year,stars,night sky
Pink hearts around an oval green screen|valentine,hearts,pink,love
Autumn leaves around a green screen|fall,orange leaves,harvest,thanksgiving
Cherry blossom petals with two green screens|sakura,spring,split screen,pink petals
Underwater bubbles around a green screen|ocean,bubbles,aquatic,teal
Colorful confetti around a green screen|birthday,party,confetti,celebration
Halloween moon and bats green screen frame|halloween,bats,full moon,spooky
Fireflies forest with vertical green screen|fireflies,forest,vertical phone,night
Retro neon grid with green screen|synthwave,retro,80s,neon grid
Gold dust nebula cloud drifting on black|nebula,golden cloud,shimmer,drifting
Gold particle halo ring on black|halo,ring,circle,golden
Gold particle silk wave on black|wave,flowing,ribbon,golden
Gold particle spiral galaxy on black|galaxy,spiral,cosmos,rotation
Rose gold particle vortex on black|vortex,rose gold,swirl,rotation
Twin gold dust clouds on black|two clouds,cluster,golden,floating
Gold particle ribbons flowing on black|ribbons,strands,flow,golden
Silver particle sphere rotating on black|sphere,silver,globe,rotation
Rising column of gold particles on black|rising,column,beam,golden
Blue particle starburst on black|starburst,blue,radial,expanding
Soft gentle snowfall on black|soft snow,gentle,calm,peaceful
Heavy blizzard snow on black|blizzard,storm,heavy snow,wind
Snow blowing from the left on black|wind,blowing snow,left to right,drift
Snow blowing from the right on black|wind,blowing snow,right to left,drift
Large soft bokeh snow on black|bokeh,defocused,soft circles,depth
Crystal snowflakes falling on black|crystals,ice flakes,rotating,detailed
Swirling snow flurry on black|swirl,flurry,wavy,turbulence
Snow flying toward the camera on black|toward camera,flight,depth,tunnel
Fine powder snow on black|powder,fine particles,dense,light snow
Warm golden snow on black|warm light,candlelight,golden snow,cozy
Incoming call screen on blue background|blue screen,classic,call buttons,ringtone
Incoming call with avatar on dark screen|avatar,unknown caller,dark mode,contact
Incoming call buttons on magenta key screen|magenta screen,chroma key,keying,call buttons
Slide to answer incoming call screen|slide to answer,swipe,lock screen,gesture
Incoming video call screen|video call,video chat,camera preview,online meeting
Incoming call notification banner|notification,banner,popup,alert
Incoming call with neon ripple rings|neon,ripples,rings,pulse
Minimal light incoming call screen|light mode,minimal,white,clean
Incoming call on sunset glass card|glassmorphism,gradient,sunset,card
Vertical smartphone with incoming call|device mockup,vertical,handset,unknown caller
Orange fireball explosion on black|orange,fire,flames,detonation
White smoke blast on black|white,smoke,monochrome,dust blast
Blue plasma explosion on black|blue,plasma,energy,sci fi
Green toxic explosion on black|green,toxic,chemical,fantasy
Violet nova explosion on black|purple,nova,magic,space
Ground burst explosion on black|ground,upward blast,eruption,dirt
Explosion with expanding dust ring|dust ring,shockwave,ring,expanding
Two explosions in sequence on black|double blast,two bursts,chain reaction,action
Mushroom cloud explosion on black|mushroom cloud,rising smoke,column,huge blast
Ember cloud burst on black|embers,sparks,glowing,scatter
Red rose petals falling on black|rose,red petals,valentine,love
Pink blossom petals falling on black|pink,blossom,spring,sakura
White petals falling on black|white,bridal,pure,ceremony
Golden petals falling on black|gold,luxury,golden,award
Red petals blowing in a crosswind|crosswind,blowing,red,breeze
Petals swirling in a whirlpool on black|whirlpool,swirl,spiral,rotation
Petals rising upward on black|rising,upward,floating,reverse
Petals bursting from the center on black|burst,radial,celebration,center
Close up red petals drifting on black|close up,large petals,macro style,slow
Petal showers from both sides on black|side shower,both sides,confetti style,entrance
Floating clocks drifting on black|floating clocks,many clocks,black and white,drift
Time tunnel of clocks rushing forward|tunnel,time travel,zoom,depth
Grand vintage clock with spinning rings|vintage clock,antique,rings,golden
Clockwork gears turning with a clock|gears,cogs,mechanism,machinery
Clocks falling and tumbling|falling,tumbling,white background,time flies
Hourglass with flowing sand|hourglass,sand timer,patience,flow
Flip clock countdown|flip clock,digital,timer,numbers
Clock pendulums swinging in a wave|pendulum,wave motion,swinging,rhythm
Spiral vortex of clocks|spiral,vortex,hypnotic,purple
Sundial with moving shadow and sun|sundial,sun,shadow,ancient
Burning fire rectangle frame|fire,flames,burning,rectangle
Swirling fire portal ring|portal,ring of fire,swirl,magic
Electric lightning frame|lightning,electricity,blue,voltage
Flame lower third on black|lower third,flames,title bar,broadcast
White smoke rectangle frame|smoke,fog,white,mist
Sparkler tracing a golden frame|sparkler,tracing,golden,drawing
Ice crystals growing into a frame|ice,crystals,frozen,winter
Rainbow neon plasma frame|neon,plasma,rainbow,colorful
Green fire triangle frame|triangle,green fire,mystic,shape
Ember corner brackets with rising sparks|corners,brackets,embers,sparks
Loading bar from 2026 to 2027|loading bar,progress bar,2026,transition
Progress ring changing 2026 to 2027|progress ring,percentage,circle,2026
Battery charging for 2027|battery,charging,power,ready
Liquid filling the number 2027|liquid,water fill,blue,numbers
Number reels rolling from 2026 to 2027|odometer,rolling digits,flip,year change
Blocks building up for 2027|blocks,building,construction,grid
Calendar page turning to January 2027|calendar,page flip,december 31,january 1
Countdown to 2027 with confetti|three two one,confetti,happy new year,party
Terminal booting the year 2027|terminal,computer code,technology,boot
Lights gathering into 2027|light dots,particles,forming,glowing numbers
Neon quote bubble drawing on|neon,outline,purple,glow
Paper quote card with ornaments|paper,card,vintage,elegant
Giant quotation marks opening on yellow|yellow,bold,big marks,reveal
Blank chat message bubbles popping up|chat,conversation,social,messaging
Chalk speech bubble on green board|chalkboard,chalk,school,hand drawn
Comic speech burst on pink|comic,pop art,burst,shout
Glass quote card with bokeh lights|glass,bokeh,modern,floating
Minimal editorial quote lines|minimal,editorial,lines,white
Thought cloud on blue sky|thought bubble,cloud,idea,thinking
Pinned sticky note swinging|sticky note,pin,cork board,reminder
Invoice title with finance word cloud|word cloud,typography,keywords,topographic
Invoice document filling in line by line|document,paperwork,form,total
Invoice report bar chart growing|bar chart,graph,report,growth
Paid stamp landing on an invoice|paid stamp,approved,settled,red stamp
Receipt printing from a slot|receipt,printer,purchase,shopping
Rotating finance word sphere with invoice title|word sphere,rotating,3d style,tags
Calculator totaling an invoice amount|calculator,calculation,total,sum
Invoice sliding out of an envelope|envelope,mail,send,delivery
Coins stacking up for an invoice due|coins,stacking,savings,debt
Invoice kinetic typography wall|kinetic typography,red,scrolling text,repeat
Invoice title over a perspective grid floor|perspective,grid floor,neon blue,horizon
Invoice title in a finance word network|network,connections,nodes,data
Finance words flying past an invoice title|depth,fly through,purple,zoom
Finance words orbiting a golden invoice title|orbit,gold,rings,rotation
Invoice title with falling finance data|data rain,green,digital,scanning
Invoice title in a colorful word tile mosaic|tiles,mosaic,flat design,colorful
Invoice badge with rotating finance sunburst|sunburst,light background,corporate,rotating
Magnifying glass searching invoice words|magnifying glass,search,audit,inspection
Invoice title with floating finance bubbles|bubbles,teal,floating,rising
Split flap board spelling invoice|split flap,airport board,flip letters,reveal
Marketing title with megaphone word burst|megaphone,advertising,brand,campaign
Insurance title with umbrella and falling words|umbrella,protection,policy,coverage
Startup title with rocket launch|rocket,launch,entrepreneur,innovation
Cyber security title with locking padlock|cyber security,padlock,privacy,firewall
Healthcare title with heartbeat monitor line|heartbeat,medical,ecg,hospital
Education title with words flying from a book|open book,learning,school,knowledge
Logistics title with cargo conveyor belt|conveyor,cargo,delivery,supply chain
Property title with rising city skyline|real estate,skyline,mortgage,buildings
Strategy title with jigsaw pieces assembling|jigsaw,puzzle,teamwork,planning
Growth title with a growing word tree|tree,growing,development,success
Travel title with airplane circling a globe|airplane,globe,vacation,tourism
Cuisine title with a lifting serving cloche|cloche,restaurant,food,chef
Fitness title with a lifting barbell|barbell,gym,workout,exercise
Music title with equalizer bars|equalizer,audio,notes,concert
Photography title with camera shutter iris|shutter,camera,aperture,lens
Ecology title with wind turbines on hills|wind turbine,environment,renewable,sustainability
Science title with orbiting atom words|atom,research,physics,laboratory
Sports title on an LED scoreboard|scoreboard,stadium,game,ticker
Fashion title over a lit runway|runway,catwalk,spotlight,style
Coffee title with a steaming cup|coffee cup,steam,cafe,drink
Shopping title with swinging bags|shopping bags,sale,retail,discount
Banking title with a turning vault wheel|vault,safe,bank,savings
Hiring title with a candidate card carousel|recruitment,candidates,jobs,career
Schedule title with a filling calendar|calendar,planner,appointments,organization
Message title with flying paper planes|paper plane,send,communication,mail
Innovation title with a glowing light bulb|light bulb,idea,creativity,inspiration
Farming title with sprouting crop rows|agriculture,crops,harvest,field
Software title with a typing code editor|code editor,programming,developer,terminal
News title broadcast graphic with ticker|breaking news,broadcast,ticker,headline
Charity title with hearts filling a jar|donation,hearts,jar,volunteer'''.split('\n')
cat=json.load(open('catalog.json'))['clips']; assert len(T)==len(cat)==151
with open('clip_meta.txt','w') as f:
    for c,l in zip(cat,T):
        t,k=l.split('|'); key='f4' if c['page']=='inv' else 'words' if c['page'] in('words','more') else c['page'] if c['page'] in('xmas','ten') else str(c['g']) if c['page']=='fifty' else 'f%d'%c['g']
        a,ss,kw,cl=sets[key]; f.write(f"{c['id']}|{t}|{k},{kw}|{a}|{ss}|{cl}\n")
