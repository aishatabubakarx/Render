async ({item,w,h})=>{
 await document.fonts.ready;
 let cv,render;
 if(item.batch==='adobe'){
  cv=document.querySelector('canvas');
  cv.width=w;cv.height=h;
  render=await window.initialize(cv,w,h,item.i);
 }else{
  await window.prepare(item.i,w,h);
  cv=window.outputCanvas;
  render=window.nxPaint;
 }
 window.paintSample=(u,steps)=>{
   for(let i=0;i<steps;i++)render(u);
   const d=document.createElement('canvas');d.width=w>h?480:270;d.height=w>h?270:480;
   const g=d.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(cv,0,0,d.width,d.height);
   return d.toDataURL().split(',')[1];
 };
 window.nxStream=async ([from,to,total,test])=>{
  for(let n=from;n<to;n++){
   render(test?(n+.4)/total:n/total);
   if(cv.width!==w||cv.height!==h)throw Error('Frame dimensions changed at '+n);
   if(n===0){
    const gl=cv.getContext('2d')?null:cv.getContext('webgl2')||cv.getContext('webgl');
    if(gl&&(gl.isContextLost()||gl.getError()))throw Error('WebGL frame error');
   }
   const png=cv.toDataURL('image/png');
   if(!png.startsWith('data:image/png;base64,'))throw Error('Frame unavailable '+n);
   const res=await fetch('/frame/'+n,{method:'POST',body:png.slice(22)});
   if(!res.ok)throw Error('Frame write failed '+n);
  }
  if(window.gc)window.gc();
 };
}
