async ({item,w,h,reference=false})=>{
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
   // The ribbon shader can produce RGB above alpha. Preserve its highlights
   // before canvas PNG export clips them. Leave the independent reference untouched.
   if (!reference && item.alpha && item.batch==='new' && item.n===6) {
     const raw=cv,gl=raw.getContext('webgl'),draw=render;
     const bytes=new Uint8Array(w*h*4);
     cv=document.createElement('canvas');cv.width=w;cv.height=h;
     const ctx=cv.getContext('2d'),out=ctx.createImageData(w,h);
     render=u=>{
       draw(u);
       gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
       if(gl.isContextLost()||gl.getError()!==gl.NO_ERROR)throw Error('Cannot read ribbon frame');
       for(let y=0;y<h;y++){
          for(let p=y*w*4,q=(h-y-1)*w*4,lim=(y+1)*w*4;p<lim;p+=4,q+=4){
             const a=Math.max(bytes[p],bytes[p+1],bytes[p+2],bytes[p+3]);
             const scale=a>0?255/a:0;
             out.data[q]=bytes[p]*scale;
             out.data[q+1]=bytes[p+1]*scale;
             out.data[q+2]=bytes[p+2]*scale;
             out.data[q+3]=a;
          }
       }
       ctx.putImageData(out,0,0);
     };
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
