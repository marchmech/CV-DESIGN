import {Vector3 as V, CatmullRomCurve3, Euler, Quaternion} from 'three'
export const finishes=['#ff5011','#c1c4cb','#9b79fa','#c4ed36','#252529']
const tau=2*Math.PI
function curve(shape,t){
 let r=2+.74*Math.cos(3*t)
 if(shape===0)return new V(r*Math.cos(2*t),r*Math.sin(2*t),1.24*Math.sin(3*t))
 if(shape===1)return new V(2.38*Math.cos(t),2*Math.sin(2*t),1.25*Math.sin(t))
 if(shape===2)return new V(2.14*Math.cos(t),2.14*Math.sin(t),1.55*Math.sin(4*t))
 return new V(2.25*Math.cos(t)+.67*Math.cos(5*t),2.25*Math.sin(t)+.67*Math.sin(5*t),.81*Math.sin(5*t))
}
function mesh(s,high){
 const N=high?720:360,M=high?64:32
 const path=new CatmullRomCurve3(Array.from({length:120},(_,i)=>curve(s.shape,i*tau/120)),true)
 path.arcLengthDivisions=1800;path.updateArcLengths()
 const {normals,binormals}=path.computeFrenetFrames(N,true)
 const pts=[]
 for(let i=0;i<N;i++){
  const p=path.getPointAt(i/N),u=i*tau/N
  for(let j=0;j<M;j++){
   let v=j*tau/M,ang=v+u*s.twist
   const axis=normals[i].clone().multiplyScalar(Math.cos(v)).addScaledVector(binormals[i],Math.sin(v))
   const radius=s.size*(1+.055*Math.cos(6*ang)+.035*Math.sin(u*8))
   pts.push(p.clone().addScaledVector(axis,radius))
  }
 }
 const normal=pts.map((p,k)=>{
  let row=k-k%M
  let a=pts[row+(k+1)%M].clone().sub(pts[row+(k+M-1)%M])
  let b=pts[(k+M)%pts.length].clone().sub(pts[(k+pts.length-M)%pts.length])
  return a.cross(b).normalize()
 })
 return {pts,normal,M}
}
function shade(nx,ny,nz,z,c,blend){
 const r=2*nz*ny, u=2*nz*nx
 const band=(f,w)=>Math.exp(-f*f/w)
 const fres=(1-Math.max(0,nz))**3
 let horizon=.5+.5*Math.tanh((-r+.14*Math.sin(u*4))*14)
 let steel=18+154*horizon+95*band(r-.56,.032)+82*band(r+.42,.015)-124*band(u+.54,.018)*horizon+55*fres
 steel+=40*Math.sin(4*u+r*4)*horizon+85*band(r+.4*u-.11,.004)
 const metal=[steel*.98+10*band(r-.51,.05),steel,steel*1.035+10*horizon]
 if(c===1||blend===1)return metal
 
 let key=Math.max(0,-nx*.42-ny*.73+nz*.53),rim=(1-Math.max(0,nz))**3
 let spec=Math.pow(Math.max(0,-nx*.35-ny*.55+nz*.758),32)*.85+Math.pow(Math.max(0,nx*.77-ny*.36+nz*.523),48)*.78
 let edge=Math.exp(-((ny-.6)**2)*110)*.26
 let l=.24+key*.84+rim*.44+.095*z+edge
 spec+=.54*band(r+.56+u*.16,.006)*band(u+.22,.38)+.36*band(u-.82,.003)*band(r,.3)
 if(c===4)spec*=.53
 if(c===3)spec*=.38
 if(c===1){l=.45+.36*Math.tanh(-ny*10)+.44*Math.exp(-((ny-.52)**2)*20)+.25*Math.sin(nx*9+ny*6)+rim*.5;spec+=.52*Math.exp(-((ny+.07)**2)*360)}
 let rgb=[[255,78,9],[229,231,235],[155,108,250],[190,235,38],[43,42,46]][c]
 if(c===2){rgb=[153+75*Math.sin(r*3+u),115+75*Math.sin(u*3.8+1),247-90*r]}
 return rgb.map((v,j)=>metal[j]*blend+(1-blend)*Math.min(255,Math.max(0,v*l+(c===0&&j===0?38:0)+spec*210+rim*32+edge*78)))
}
export function mount(canvas,s){
 const ctx=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 let model,key='',frame,prev=0,last='',dx=0,dy=0,drag=null,angle=0
 function draw(out,n,high=false){
 let id=[s.shape,s.size,s.twist].join()
 if(key!==id){model=mesh(s,false);key=id}
 let {pts,normal,M}=high?mesh(s,true):model
 const q=new Quaternion().setFromEuler(new Euler(s.x+(s.orbit||0)*.6,s.y+angle+(s.orbit||0)*2.7,s.z+(s.orbit||0)*.6,'XYZ')),scale=n*.119
 const im=out.createImageData(n,n),buf=im.data,depth=new Float32Array(n*n).fill(-20)
 const v=pts.map((pt,i)=>{let p=pt.clone().applyQuaternion(q),a=normal[i].clone().applyQuaternion(q);return [n/2+p.x*scale,n/2+p.y*scale,p.z,...shade(a.x,a.y,a.z,p.z,s.color,s.blend||0)]})
 function tri(a,b,c){
 let x0=Math.max(0,Math.ceil(Math.min(a[0],b[0],c[0]))),x1=Math.min(n-1,Math.floor(Math.max(a[0],b[0],c[0]))),y0=Math.max(0,Math.ceil(Math.min(a[1],b[1],c[1]))),y1=Math.min(n-1,Math.floor(Math.max(a[1],b[1],c[1])))
 let bx=b[0]-a[0],by=b[1]-a[1],cx=c[0]-a[0],cy=c[1]-a[1],d=bx*cy-by*cx
 if(Math.abs(d)<=.00001)return
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
 let u=((x-a[0])*cy-(y-a[1])*cx)/d,t=((y-a[1])*bx-(x-a[0])*by)/d,w=1-u-t
 if(u<-.0001||t<-.0001||w<-.0001)continue
 let k=y*n+x,z=w*a[2]+u*b[2]+t*c[2]
 if(z<depth[k])continue
 depth[k]=z;k*=4
 for(let j=0;j<3;j++)buf[k+j]=a[j+3]*w+b[j+3]*u+c[j+3]*t
 buf[k+3]=255
 }}
 for(let k=0;k<v.length;k++){let b=k%M===M-1?k-M+1:k+1,c=(k+M)%v.length,d=(b+M)%v.length;tri(v[k],v[b],v[c]);tri(v[b],v[d],v[c])}
 out.putImageData(im,0,0)
 }
 function loop(time){
 frame=requestAnimationFrame(loop)
 if(time-prev<33||document.hidden||s.hidden)return
 let dt=Math.min(60,time-prev);prev=time
 if(!drag){if(s.spin&&(!reduce||s.allow))angle+=dt*.00021;s.x+=dy;s.y+=dx;dx*=.9;dy*=.9}
 const n=Math.min(950,Math.max(420,Math.round(canvas.clientWidth*1.3)))
 const state=[s.shape,s.color,s.size,s.twist,s.x.toFixed(4),s.y.toFixed(4),s.z,angle,n,s.blend,s.orbit].join()
 if(last===state)return
 last=state;if(canvas.width!==n)canvas.width=canvas.height=n
 draw(ctx,n)
 }
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e;dx=dy=0}
 canvas.onpointermove=e=>{if(!drag||e.pointerId!==drag.pointerId)return;dx=(e.clientX-drag.clientX)*.007;dy=(drag.clientY-e.clientY)*.007;if(e.pointerType==="touch")dy=0;s.y+=dx;s.x+=dy;drag=e}
 canvas.onlostpointercapture=()=>{drag=null}
 s.reset=()=>{angle=dx=dy=0;s.x=-.31;s.y=.1;s.z=.18}
 s.export=()=>{let c=document.createElement('canvas');c.width=c.height=2048;draw(c.getContext('2d'),2048,true);c.toBlob(blob=>{let a=document.createElement('a');a.download='formplay.png';a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6000)})}
 if(s.still){canvas.width=canvas.height=500;draw(ctx,500);return}
 frame=requestAnimationFrame(loop);return()=>cancelAnimationFrame(frame)
}
