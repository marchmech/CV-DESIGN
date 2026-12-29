import React,{useEffect,useRef,useState} from 'react'
import{createRoot}from'react-dom/client'
import{Download,Shuffle,RotateCcw,Pause,Play,Move3d,Check,X,SlidersHorizontal,ChevronLeft,ChevronRight}from'lucide-react'
import{mount,finishes}from'./sculpture'
const names=['Trefoil','Infinity','Ripple','Bloom'],colors=['Tangerine','Chrome','Iris','Acid','Graphite']
const presets=[
 ['Ultraviolet',2,2,.57,3,-.38,.25,.33,'#e2dafa'],
 ['Citrus peel',3,3,.63,1,.23,.16,-.34,'#e3edaf'],
 ['Carbon loop',1,4,.82,3,-.32,.36,.56,'#c7c7c5'],
 ['Mercury',0,1,.68,0,.55,-.27,.5,'#c5dbf7'],
 ['Heatwave',2,0,.72,2,.6,.26,.35,'#ffd1ad'],
 ['Sugar rush',1,2,.69,1,.26,.1,-.54,'#f2d4ef']]
function Thumbnail({preset,choose}){
 const el=useRef()
 const [title,shape,color,size,twist,x,y,z,bg]=preset
 useEffect(()=>{let observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){mount(el.current,{shape,color,size,twist,x,y,z,still:true});observer.disconnect()}},{rootMargin:'350px'});observer.observe(el.current);return()=>observer.disconnect()},[])
 return <button className="tile" onClick={()=>choose({shape,color,size,twist,x,y,z})}><div style={{background:bg}}><canvas ref={el}/><em>Edit in studio</em></div><span>{title}<small>{names[shape]} / {colors[color]}</small></span></button>
}
function Studio(){
 const c=useRef(),s=useRef({shape:0,color:0,size:.87,twist:2,x:-.31,y:.1,z:.18,spin:!matchMedia('(prefers-reduced-motion: reduce)').matches}).current
 const [,render]=useState(0),[panel,set]=useState(''),dialog=useRef()
 function update(props){Object.assign(s,props);render(n=>n+1)}
 function change(shape){update({shape:(shape+4)%4});s.reset();c.current.animate([{opacity:.3,scale:'.78',rotate:'-14deg'},{opacity:1,scale:'1',rotate:'0deg'}],{duration:460,easing:'cubic-bezier(.2,.9,.2,1.2)'})}
 function open(p){if(p==="Shapes")top();set(p);dialog.current.showModal()}
 useEffect(()=>mount(c.current,s),[])
 function random(){change(s.shape+1+Math.floor(Math.random()*3));update({color:(s.color+1+Math.floor(Math.random()*4))%5,size:+(.54+Math.random()*.39).toFixed(2),twist:Math.floor(Math.random()*5)})}
 const stage=useRef(),strip=useRef(),gallery=useRef()
 function top(){window.scrollTo({top:0,behavior:'instant'})}
 function choose(props){top();s.reset();update({...props,spin:false,blend:0,orbit:0})}
 useEffect(()=>{
 const el=stage.current,wrap=strip.current,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 let pending=false
 function sync(){
 pending=false
 let d=wrap.offsetHeight-el.offsetHeight
 let t=Math.max(0,Math.min(1,-wrap.getBoundingClientRect().top/Math.max(1,d)))
 let ease=a=>{a=Math.min(1,Math.max(0,a));return a*a*(3-2*a)}
 let m=ease((t-.08)*1.45)
 s.hidden=el.getBoundingClientRect().bottom<0
 s.blend=reduce?+(t>.5):m
 s.orbit=reduce?0:t
 el.style.setProperty('--progress',reduce?+(t>.5):m)
 el.style.setProperty('--fade',1-ease(t*3))
 el.style.setProperty('--show',ease((t-.6)*3))
 el.classList.toggle('night',t>.48)
 for(const node of el.querySelectorAll('article,footer,.hint'))node.inert=t>.28
 el.querySelector('.scene').inert=t<.74
 }
 function queue(){if(!pending){pending=true;requestAnimationFrame(sync)}}
 sync();addEventListener('scroll',queue);addEventListener('resize',queue)
 return()=>{removeEventListener('scroll',queue);removeEventListener('resize',queue)}
 },[])
 function browse(){gallery.current.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
 return <><div className="strip" ref={strip}><main ref={stage} style={{'--tone':finishes[s.color]}}>
 <header><div className="logo"><span>{Array.from({length:6},(_,i)=><b key={i} style={{rotate:i*30+'deg'}}/>)}</span>Formplay</div>
 <nav><button onClick={browse}>Gallery</button><button onClick={()=>open('Shapes')}>Shapes</button><button onClick={()=>open('About')}>About</button></nav>
 <button className="dark" onClick={()=>s.export()}><Download/>Save PNG</button></header>
 <section><div className="scene"><div className="label">Finish study</div><h2>Liquid<br/> chrome.</h2><p>Turn the piece and watch the reflections bend around its curves.</p><button className="dark" onClick={()=>{top();update({color:1})}}>Use chrome</button></div><article><div className="label"><i/>Interactive 3D studio</div><h1>Shape <br/>play<span>.</span></h1><p>Spin, twist and colour a little piece of digital sculpture. Make it yours.</p>
 <div className="actions"><button className="dark" onClick={random}><Shuffle/>Shuffle</button><button className="outline" onClick={()=>open('Adjust')}><SlidersHorizontal/>Adjust</button></div></article>
 <div className="art"><div className="shadow"/><canvas ref={c} aria-label="Drag to rotate sculpture or use arrow keys" tabIndex="0" onKeyDown={e=>{if(e.key.startsWith('Arrow')){e.preventDefault();update({y:s.y+(e.key==='ArrowLeft'?-.16:e.key==='ArrowRight'?.16:0),x:s.x+(e.key==='ArrowUp'?.16:e.key==='ArrowDown'?-.16:0)})}}}/><div className="hint"><Move3d/> Drag to rotate</div></div></section>
 <footer><div className="switch"><button aria-label="Previous shape" onClick={()=>change(s.shape-1)}><ChevronLeft/></button><strong>{names[s.shape]}</strong><button aria-label="Next shape" onClick={()=>change(s.shape+1)}><ChevronRight/></button></div>
 <div className="palette">{finishes.map((f,i)=><button key={i} title={colors[i]} aria-label={colors[i]} aria-pressed={s.color===i} onClick={()=>update({color:i})} style={{background:i===1?'linear-gradient(145deg,#777,#fff 40%,#929292 60%,#eee)':f}}>{s.color===i&&<Check color={i===3?'black':'white'}/>}</button>)}</div>
 <div className="tools"><button title="Reset view" aria-label="Reset view" onClick={()=>s.reset()}><RotateCcw/></button><button aria-label={s.spin?'Pause rotation':'Start rotation'} onClick={()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)s.allow=true;update({spin:!s.spin})}}>{s.spin?<Pause/>:<Play/>}</button></div></footer>
 <dialog ref={dialog} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}><div className="box"><button className="close" aria-label="Close" onClick={()=>dialog.current.close()}><X/></button><h2>{panel}</h2>
 {panel==='Adjust'?<>{[['size','Thickness',.38,.98,.01],['twist','Twist',0,5,1]].map(([k,l,min,max,step])=><label key={k}>{l}<output>{s[k]}</output><input type="range" min={min} max={max} step={step} value={s[k]} onChange={e=>update({[k]:+e.target.value})}/></label>)}<button onClick={()=>update({size:.87,twist:2})}>Restore defaults</button></>:panel==='About'?<p>Formplay is a tiny sculpture workshop. Each piece starts as a mathematical curve. Drag to turn it, adjust its profile and choose a finish. Save a transparent 2048 × 2048 PNG from the current angle.</p>:names.map((n,i)=><button className="row" key={n} onClick={()=>{change(i);dialog.current.close()}}>{n}{s.shape===i&&<Check/>}</button>)}</div></dialog>
 </main></div>
 <div ref={gallery} className="gallery"><div className="lead"><div><div className="label">Formplay collection</div><h2>Remix a shape.</h2></div><p>Pick a starting point. Each piece opens in the studio, ready to edit.</p></div>
 <div className="cards">{presets.map(item=><Thumbnail key={item[0]} preset={item} choose={choose}/>)}</div>
 <div className="end"><strong>Formplay</strong><button className="dark" onClick={top}>Back to studio</button></div></div></>}
createRoot(document.querySelector('#root')).render(<Studio/>)
