import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { FEATURED_WORK } from '../mock/mock';

const boards = ['loopdesk', 'halo', 'quallo'].map(id => FEATURED_WORK.find(w => w.id === id));

export default function ProjectDeck() {
  const [active, select] = useState(0);
  const [direction, setDirection] = useState(1);
  const base = useRef(null);
  const start = useRef(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const rotateY = useSpring(x, { stiffness: 130, damping: 19 });
  const rotateX = useSpring(y, { stiffness: 130, damping: 19 });
  const {scrollYProgress} = useScroll({target:base, offset:['center center','end start']});
  const rise = useTransform(scrollYProgress,[0,1],[0,-62]);
  const fan = useTransform(scrollYProgress,[0,1],[0,9]);
  function step(n) {
    setDirection(n);
    select(i => (i + n + boards.length) % boards.length);
  }
  function follow(e) {
    if (reduced || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX-r.left)/r.width-.5)*19);
    y.set((.5-(e.clientY-r.top)/r.height)*16);
  }
  const current = boards[active];
  return <div className="portfolio-deck" ref={base} role="region" aria-label="Featured case studies"
    onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}}}>
    <div className="deck-scene" onPointerMove={follow} onPointerLeave={()=>{x.set(0);y.set(0)}}
      onTouchStart={e=>{start.current=e.touches[0]}}
      onTouchEnd={e=>{if(!start.current)return;const end=e.changedTouches[0], dx=end.clientX-start.current.clientX;
        if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(end.clientY-start.current.clientY))step(dx<0?1:-1);start.current=null}}>
      <motion.div className="deck-stack" style={reduced?{}:{rotateX,rotateY,y:rise,rotateZ:fan}}>
        {boards.map((w,i)=>{
          const slot=(i-active+boards.length)%boards.length;
          return <motion.div key={w.id} className="deck-sheet"
            initial={reduced?false:{opacity:0,y:55,rotate:8}}
            animate={{opacity:1,x:['0%','8%','-7%'][slot],y:['0%','-9%','-18%'][slot],rotate:[-3,6,-10][slot],scale:[1,.96,.91][slot]}}
            transition={reduced?{duration:0}:{type:'spring',stiffness:95,damping:17,delay:slot*.045}}
            style={{zIndex:3-slot,pointerEvents:slot?'none':'auto'}} aria-hidden={slot!==0}>
            <Link to={'/work/'+w.id} tabIndex={slot?-1:0} aria-label={'Open '+w.title+' case study'}>
              <img src={w.images[0]} alt={w.title} draggable="false" fetchPriority={slot?'auto':'high'}/>
            </Link>
          </motion.div>
        })}
      </motion.div>
    </div>
    <div className="deck-controls">
      <motion.div key={current.id} initial={reduced?false:{opacity:0,x:direction*14}} animate={{opacity:1,x:0}} aria-live="polite">
        <Link to={'/work/'+current.id}>{current.title}</Link>
        <p>{current.category}</p>
      </motion.div>
      <button type="button" aria-label="Previous project" onClick={()=>step(-1)}><ChevronLeft size={20}/></button>
      <button type="button" aria-label="Next project" onClick={()=>step(1)}><ChevronRight size={20}/></button>
    </div>
  </div>;
}
