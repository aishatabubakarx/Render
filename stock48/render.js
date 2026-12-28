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
 const gl=cv.getContext('webgl2')||cv.getContext('webgl');
 const tmp=gl?document.createElement('canvas'):cv;
 if(gl){tmp.width=w;tmp.height=h}
 const ctx=tmp.getContext('2d',{willReadFrequently:true});
 if(gl)ctx.globalCompositeOperation='copy';
 window.nxStream=async ([from,to,total,test])=>{
  for(let n=from;n<to;n++){
   render(test?(n+.25)/total:n/total);
   if(cv.width!==w||cv.height!==h||gl&&(gl.isContextLost()||gl.getError()))throw Error('Frame error '+n);
   if(gl)ctx.drawImage(cv,0,0);
   const data=ctx.getImageData(0,0,w,h).data;
   const res=await fetch('/frame/'+n,{method:'POST',body:data});
   if(!res.ok)throw Error('Frame write failed '+n);
  }
  if(window.gc)window.gc();
 };
}
