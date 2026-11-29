import Head from 'next/head';
import {useState,useRef,useEffect} from 'react';
function Scene(){
 const [damaged,D]=useState(true),[reverse,R]=useState(false),[active,A]=useState(0);
 const ids=['00123','123','00091'],names=['Asha','Dev','Mira'],edited=damaged?['123','123','00091']:ids;
 const matching=edited.filter(v=>v===ids[active]).length;
 const [phase,Q]=useState(0),track=useRef(null);useEffect(()=>{const onScroll=()=>Q(Math.max(0,Math.min(1,scrollY/(track.current.offsetHeight-innerHeight))));onScroll();window.addEventListener('scroll',onScroll,{passive:true});return()=>window.removeEventListener('scroll',onScroll)},[]);const chapter=Math.min(2,Math.floor(phase*3));function seek(j){scrollTo({top:(track.current.offsetHeight-innerHeight)*[0,.50,.99][j],behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
  return <main ref={track} className="journey"><div className="screen" data-chapter={chapter}><Field kind={2} phase={phase} selected={active} reversed={reverse} signal={!damaged} action={()=>D(!damaged)} /><nav><b>MSP07　/　Roster Check</b><a href="./workspace.html">Full workspace ↗</a></nav><header><small>EXAM OPERATIONS • IMPORT REVIEW</small><h1>Where did 00123 go?</h1><p>Follow the streams. Click the field to split the colliding IDs.</p></header><div className="stage"><section className="board"><div className="cap">Identity trace <b>SAMPLE ROSTER</b></div><div className="columns">{['Original','Edited'].map((side,col)=><div key={side}><h3>{side}</h3>{(col&&reverse?[2,1,0]:[0,1,2]).map(i=><button key={i} className={'record '+((col?edited[i]===ids[active]:i===active)?'lit':'')} onPointerEnter={()=>A(i)} onFocus={()=>A(i)} onClick={()=>A(i)}><small>{names[i]}</small><code>{col?edited[i]:ids[i]}</code></button>)}</div>)}</div><p>Hover or focus a source record. Matching identifiers light up across the edited roster.</p></section><aside><small>Selected identifier</small><strong>{ids[active]}</strong><h2 aria-live="polite">{matching} matching {matching===1?'record':'records'}</h2><p>{damaged?'Import on hold. The edited roster has lost 00123 and contains 123 twice.':'Import ready. Each original ID has one exact match.'}</p><button onClick={()=>D(!damaged)}>{damaged?'Restore leading zeros':'Simulate spreadsheet conversion'} →</button><button className="quiet" onClick={()=>R(!reverse)}>Reverse edited rows ↕</button></aside></div><footer><div className="steps">{["Trace","Collide","Restore"].map((s,j)=><button key={s} aria-current={chapter===j?"step":undefined} onClick={()=>seek(j)}>0{j+1}　{s}</button>)}</div><p>{["Three students enter with three distinct identifiers.","Two edited records now share 123.","Restore the original ID to separate the streams."][chapter]}</p><small>Scroll to travel ↓</small></footer><div className="fill" style={{width:phase*100+"%"}}/></div></main>
}
function Field({kind,phase,signal,selected,reversed,action,drag}){
 const canvas=useRef(null),data=useRef({}),pos=useRef({x:.6,y:.5});data.current={phase,signal,selected,reversed};
 useEffect(()=>{const el=canvas.current,c=el.getContext('2d');let handle;const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function fit(){const d=Math.min(devicePixelRatio,1.5);el.width=el.clientWidth*d;el.height=el.clientHeight*d;c.setTransform(d,0,0,d,0,0)}
 function paint(now){const w=el.clientWidth,h=el.clientHeight,{phase:p,signal:s}=data.current,{x,y}=pos.current,t=reduced.matches?0:now/1000;
 const cx=w*(.58+(x-.5)*.10),cy=h*(.42+(y-.5)*.08);const g=c.createRadialGradient(cx,cy,6,cx,cy,w*.85);g.addColorStop(0,['#563421','#452366','#174843'][kind]);g.addColorStop(1,['#0b1016','#110b1b','#071515'][kind]);c.fillStyle=g;c.fillRect(0,0,w,h);
 function path(fn,n,color,l){c.beginPath();for(let j=0;j<=n;j++){let [a,b]=fn(j/n);j?c.lineTo(a,b):c.moveTo(a,b)}c.lineWidth=l;c.strokeStyle=color;c.stroke()}
 function dot(a,b,r,color){c.fillStyle=color;c.beginPath();c.arc(a,b,r,0,Math.PI*2);c.fill()}
 if(kind===0){for(let i=0;i<42;i++){let a=i*Math.PI/21;path(u=>[cx+u*w*Math.cos(a),cy+u*h*Math.sin(a)],1,'#c5c2a644',1)}
 for(let i=0;i<31;i++){let z=((i/31+t*.022+p*.35)%1)**2,rx=15+z*w,ry=8+z*h;path(u=>[cx+rx*Math.cos(u*6.283),cy+ry*Math.sin(u*6.283)],80,i%4?'#7c919452':'#ffc37dac',1+3*z);for(let side of [-1,1]){path(u=>[cx+side*rx*(.8+.11*u),cy-ry*(.45+.04*u)],1,'#ffbd70',2+7*z)}}
 for(let side of [-1,1])path(u=>[cx+side*w*.38*u,cy+(h-cy)*u],1,s>=37?'#a7e4ae':'#eeac77',4)}
 else if(kind===1){for(let k=0;k<52;k++){let r=(.13+.016*k)*Math.min(w,h);path(u=>{let a=u*Math.PI*2,b=1+.15*Math.sin(3*a+t*.7+p*5+k*.06)+.05*Math.cos(a*7-t*.2);return [cx+Math.cos(a)*r*b*1.48,cy+Math.sin(a)*r*b*(s?.79:.57)]},100,'hsla('+(240+k)+',85%,73%,.32)',1.3)}
 let lens=c.createRadialGradient(w*x,h*y,0,w*x,h*y,130);lens.addColorStop(0,'#e7d4ff55');lens.addColorStop(1,'#ad8bff00');c.fillStyle=lens;c.fillRect(w*x-130,h*y-130,260,260);path(u=>[w*x+52*Math.cos(6.283*u),h*y+52*Math.sin(6.283*u)],80,'#ebd7ff88',1)}
 else{for(let k=0;k<150;k++){let a=((k*73.9)%100)/100*w,b=((k*38.4)%100)/100*h,dx=a-x*w,dy=b-y*h,d=Math.hypot(dx,dy);if(d&&d<120){a+=dx/d*(120-d)*.45;b+=dy/d*(120-d)*.45}dot(a,b,1.2,'#d3f6c491')}
 const ids=['00123','123','00091'],edited=s?ids:['123','123','00091']; 
 for(let i=0;i<3;i++){
 const startY=h*(.34+i*.09),color=['#ffbe81','#8cf1d1','#c7b3ff'][i],highlight=i===data.current.selected;
 const targets=edited.flatMap((id,j)=>id===ids[i]?[j]:[]);
 c.globalAlpha=highlight?1:.26;
 if(!targets.length){path(u=>[w*.12+w*.32*u,startY+Math.sin(u*Math.PI)*15],48,color,3);c.font='bold 13px monospace';c.fillStyle=color;c.fillText('× MISSING',w*.45,startY+4)}
 for(let j of targets){const dest=data.current.reversed?2-j:j;for(let k=-2;k<=2;k++){const curve=u=>[w*(.12+.76*u),startY+(h*(.34+dest*.09)-startY)*u+Math.sin(u*Math.PI)*(Math.sin(t*.42+p*3+i)*18+k*4)];path(curve,72,color,highlight?2:1);for(let b=0;b<5;b++)dot(...curve((b/5+t*.07+.02*k+1)%1),highlight?3:1.5,color)}}
 c.font='bold '+(w<650?12:16)+'px monospace';c.fillStyle=color;c.fillText(ids[i],w*.025,startY+4);c.globalAlpha=1;}
 c.fillStyle='#d4fbe7';edited.forEach((id,j)=>c.fillText(id,w*.885,h*(.34+(data.current.reversed?2-j:j)*.09)+4))}
 handle=requestAnimationFrame(paint)}fit();handle=requestAnimationFrame(paint);window.addEventListener('resize',fit);const move=e=>pos.current={x:e.clientX/innerWidth,y:e.clientY/innerHeight};window.addEventListener('pointermove',move);return()=>{cancelAnimationFrame(handle);window.removeEventListener('resize',fit);window.removeEventListener('pointermove',move)}},[kind]);
 return <canvas aria-hidden="true" ref={canvas} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag?drag(e.clientX/innerWidth):action()}} onPointerMove={e=>drag&&e.buttons===1&&drag(e.clientX/innerWidth)}/>}
export default function Home(){return <><Head><title>Roster Check | Live experiment</title><meta name="viewport" content="width=device-width,initial-scale=1"/></Head><Scene/></>}
