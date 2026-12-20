import { type ReactNode, useRef, useState } from "react";
import { Heart } from "lucide-react";
import { christmasContent, splitQuality } from "./content";

export function QualityCards() {
 const [flipped, setFlipped] = useState<number[]>([]);
 return <><div className="qualities-display"><div className="quality-string"/>{christmasContent.qualities.map((quality,i)=>{
  const {title,text}=splitQuality(quality); const open=flipped.includes(i);
  return <button key={title} className={`flip-card tag-${i} ${open?"is-flipped":""}`} aria-label={`${title}: ${open?"Vorderseite zeigen":"Botschaft lesen"}`} aria-pressed={open} onClick={()=>setFlipped(prev=>open?prev.filter(n=>n!==i):[...prev,i])}><span className="flip-inner"><span className="card-face card-front" aria-hidden={open}><span className="tag-hole"/><Heart size={22} strokeWidth={1}/><span className="tag-number">0{i+1}</span><strong>{title}</strong><span className="tag-star">✧</span><small>Antippen & umdrehen ↗</small></span><span className="card-face card-back" aria-hidden={!open}><span className="tag-hole"/><span className="tag-number">{title}</span><span className="quality-message">{text}</span><Heart size={18}/><small>Zurück zur Vorderseite ↶</small></span></span></button>;
 })}</div><p className="scene-footnote">{flipped.length} von 4 Botschaften aufgedeckt.</p></>;
}

export const wishes = [
 {title:"Zeit für dich",text:"Ich wünsche dir kleine Pausen, in denen du nichts musst und einfach du selbst sein kannst."},
 {title:"Ganz viel Lachen",text:"Ich wünsche dir Lachanfälle, die anstecken und genug Unsinnig sind, um den Alltag leichter zu machen."},
 {title:"Geborgenheit",text:"Ich wünsche dir Menschen, bei denen du dich wohlfühlst, und Momente, die sich nach Zuhause anfühlen."},
 {title:"Neue Lieblingsmomente",text:"Ich wünsche dir ein neues Jahr voller schöner Überraschungen und kleiner Dinge, die lange in Erinnerung bleiben."},
 {title:"Weihnachtsruhe",text:"Ich wünsche dir warme Feiertage, ein gemütliches Plätzchen und Zeit für das, was dir wichtig ist."},
];
export function WishSky() {
 const [selected,setSelected]=useState<number|null>(null); const [opened,setOpened]=useState<number[]>([]);
 return <><div className="wish-sky"><div className="sky-dust" aria-hidden="true">✧ · ✦ · · ✧ · ✦ · ✧</div>{wishes.map((wish,i)=><button className={`wish-star wish-${i} ${opened.includes(i)?"discovered":""}`} key={wish.title} aria-label={`Wunsch: ${wish.title}`} aria-pressed={selected===i} onClick={()=>{setSelected(i);setOpened(prev=>prev.includes(i)?prev:[...prev,i]);}}><span aria-hidden="true">✦</span><small>{wish.title}</small></button>)}<div className="wish-message" role="status" key={selected}>{selected===null?<p>Jeder Stern trägt einen kleinen Wunsch.<br/>Such dir einen aus.</p>:<><span className="star-burst" aria-hidden="true">✧</span><h2>{wishes[selected]?.title}</h2><p>{wishes[selected]?.text}</p></>}</div></div><p className="scene-footnote">{opened.length} von 5 Sternen zum Leuchten gebracht.</p></>;
}

export function WinterOasis({snow,setSnow}:{snow:number;setSnow:(n:number)=>void}) {
 const [lit,setLit]=useState<number[]>([]); const [gift,setGift]=useState(false);
 return <><div className="winter-oasis"><div className="oasis-window" aria-hidden="true"><span>☾</span><i>✧ · ✦ · ✧</i></div><div className="oasis-candles">{[0,1,2].map(i=><button key={i} className={`oasis-candle ${lit.includes(i)?"lit":""}`} aria-label={`Kerze ${i+1} ${lit.includes(i)?"löschen":"anzünden"}`} aria-pressed={lit.includes(i)} onClick={()=>setLit(prev=>prev.includes(i)?prev.filter(n=>n!==i):[...prev,i])}><span className="candle-flame"/><span className="candle-body">♡</span></button>)}</div><button className="oasis-gift" aria-label="Winterüberraschung öffnen" onClick={()=>setGift(!gift)}>🎁</button></div><div className="oasis-controls"><label>Schneestärke <input aria-label="Schneestärke" type="range" min="0" max="56" value={snow} onChange={e=>setSnow(Number(e.target.value))}/></label><p role="status">{gift?"Eine kleine Pause ist auch ein Geschenk. Mach es dir gemütlich. ✨":lit.length===3?"Alle Kerzen leuchten. Dieser Moment gehört dir.":"Zünde die Kerzen an, hör der Musik zu und lass den Rest kurz warten."}</p></div><p className="scene-footnote">Bleib gern einen Moment. Hier gibt es nichts zu erledigen.</p></>;
}

export function SparkleTrail({paused,children}:{paused:boolean;children:ReactNode}) {
 const [points,setPoints]=useState<{x:number;y:number;id:number}[]>([]); const serial=useRef(0); const last=useRef(0);
 return <div className="pointer-magic" onPointerMove={e=>{
  if(paused||window.matchMedia("(prefers-reduced-motion: reduce)").matches||e.timeStamp-last.current<70)return;
  e.currentTarget.style.setProperty("--snow-drift", `${(e.clientX / window.innerWidth - .5)*20}px`);
  last.current=e.timeStamp; const box=e.currentTarget.getBoundingClientRect(); const id=++serial.current;
  setPoints(prev=>[...prev.slice(-12),{x:e.clientX-box.left,y:e.clientY-box.top,id}]);
 }}>{children}{points.map(p=><span key={p.id} className="pointer-spark" aria-hidden="true" style={{left:p.x,top:p.y}} onAnimationEnd={()=>setPoints(prev=>prev.filter(n=>n.id!==p.id))}>✧</span>)}</div>;
}