import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Gift, Heart, Music2, Pause, Play, RotateCcw, Sparkles, VolumeX, Volume2 } from "lucide-react";
import meiMei from "@/assets/mei-mei.png";
import christmasMeiMei from "@/assets/mei-mei-weihnachten.png";

// Verwendung:
<img src={meiMei} alt="Mei Mei" />

import { christmasContent as content, boundedScene, boundedVolume, sceneNames } from "@/components/christmas/content";
import { Fireplace, Garland, Snow, Teacup, Tree } from "@/components/christmas/Decorations";


import { QualityCards, WishSky, WinterOasis, SparkleTrail } from "@/components/christmas/Experience";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { scene?: number } => ({ ...(search["scene"] !== undefined ? {scene: boundedScene(Number(search["scene"]))} : {}) }),
  head: () => ({ meta: [
    {title: "Eine kleine Weihnachtswelt · Nur für dich"},
    {name: "description", content: "Sieben kleine Kapitel voller Weihnachtszauber, gemeinsamer Insider und persönlicher Worte. Eine Weihnachtsüberraschung nur für dich."},
    {property: "og:title", content: "Eine kleine Weihnachtswelt · Nur für dich"},
    {property: "og:description", content: "Ein persönliches Weihnachtsgeschenk in sieben liebevoll gestalteten Kapiteln."},
    {property: "og:type", content: "website"}, {name: "twitter:card", content: "summary_large_image"},
  ]}),
  component: ChristmasGift,
});

function ChristmasGift() {
 const [replay,setReplay]=useState(0);
 return <ChristmasWorld key={replay} onRestart={()=>setReplay(previous=>previous+1)}/>;
}

function ChristmasWorld({onRestart}:{onRestart:()=>void}) {
 const {scene: rawScene} = Route.useSearch();
 const scene = boundedScene(rawScene ?? 0);
 const navigate = Route.useNavigate();
 const [ready,setReady]=useState(false);
 const [musicStarted,setMusicStarted]=useState(false);
 const [volume,setVolume]=useState(40);
 const [snow,setSnow]=useState(28);
 const lastVolume=useRef(40);
 const touchStart=useRef<{x:number;y:number}|null>(null);
 const [musicPanel,setMusicPanel]=useState(false);
 const [paused,setPaused]=useState(false);
 const [active,setActive]=useState<string[]>([]);
 const [letterOpen,setLetterOpen]=useState(false);
 const [surprise,setSurprise]=useState("");
 const frame=useRef<HTMLIFrameElement>(null);
 const heading=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{setReady(true);},[]);
 useEffect(()=>{if(ready) heading.current?.focus({preventScroll:true});},[scene,ready]);
 const setScene=(next:number)=>{setSurprise("");void navigate({to:"/",search:{scene:boundedScene(next)}});};
 const musicCommand=(play:boolean)=>frame.current?.contentWindow?.postMessage(JSON.stringify({event:"command",func:play?"playVideo":"pauseVideo",args:[]}),"https://www.youtube.com");
 const sendVolume=(value:number)=>frame.current?.contentWindow?.postMessage(JSON.stringify({event:"command",func:"setVolume",args:[value]}),"https://www.youtube.com");
 const startMusic=()=>{setMusicStarted(true);musicCommand(true);sendVolume(volume);};
 const restart=()=>{musicCommand(false);setScene(0);onRestart();window.scrollTo({top:0,behavior:"auto"});};
 const changeVolume=(value:number)=>{const next=boundedVolume(value);setVolume(next);if(next>0)lastVolume.current=next;setMusicStarted(true);sendVolume(next);musicCommand(true);};
 useEffect(()=>{
  const keyboard=(e:KeyboardEvent)=>{if(e.target instanceof HTMLElement && (e.target.closest("button,input,textarea,select,a")||e.target.isContentEditable))return;if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();setScene(scene+(e.key==="ArrowRight"?1:-1));}};
  window.addEventListener("keydown",keyboard);return()=>window.removeEventListener("keydown",keyboard);
 },[scene]);
 useEffect(()=>{
  if(!musicStarted)return;
  const onMessage=(e:MessageEvent)=>{if(e.origin!=="https://www.youtube.com"||e.source!==frame.current?.contentWindow)return;try{const data=typeof e.data==="string"?JSON.parse(e.data):e.data;if(data.event==="onReady"){sendVolume(volume);musicCommand(true);}}catch{ /* Ignore non-player messages. */ }};
  window.addEventListener("message",onMessage);return()=>window.removeEventListener("message",onMessage);
 },[musicStarted,volume]);
 const activate=(name:string)=>{setActive(prev=>prev.includes(name)?prev: [...prev,name]);if(name==="fear")setSurprise("🐾 Mei Mei ist zur Stelle. ❤️");};
 return <SparkleTrail paused={paused}><div className={`world ${paused?"motion-paused":""}`} data-testid={ready?"christmas-ready":"christmas-loading"}>
  <Snow paused={paused} count={snow}/>
  <header className="topbar"><div className="wordmark"><Sparkles size={17}/><span>Eine kleine Weihnachtswelt</span></div><span className="topbar-note">mit ♡ vorbereitet</span><div className="topbar-actions"><div className="volume-control"><button aria-label={volume===0?"Ton einschalten":"Stummschalten"} onClick={()=>changeVolume(volume===0?lastVolume.current:0)}>{volume===0?<VolumeX size={16}/>:<Volume2 size={16}/>}</button><input type="range" min="0" max="100" aria-label="Lautstärke" value={volume} onChange={e=>changeVolume(Number(e.target.value))}/><output>{volume}%</output></div></div></header>
  <main className={`christmas-stage scene-${scene}`} onTouchStart={e=>{if((e.target as HTMLElement).closest("button,input"))return;const t=e.touches[0];if(t)touchStart.current={x:t.clientX,y:t.clientY};}} onTouchEnd={e=>{const t=e.changedTouches[0];const start=touchStart.current;touchStart.current=null;if(t&&start&&Math.abs(t.clientX-start.x)>80&&Math.abs(t.clientY-start.y)<50)setScene(scene+(t.clientX<start.x?1:-1));}}>
   <Garland paused={paused}/>
   <div className="stage-corner corner-left" aria-hidden="true">✧</div><div className="stage-corner corner-right" aria-hidden="true">✧</div>
   <section className="scene-content" key={scene} aria-labelledby="scene-heading">
    {scene===0 && <div className="welcome-layout"><div className="welcome-copy"><div className="eyebrow"><span/> EINE ÜBERRASCHUNG. NUR FÜR DICH.</div><h1 id="scene-heading" ref={heading} tabIndex={-1}>Hey {content.name}!<br/>Ein bisschen<br/><em>Weihnachtszauber</em><br/>für dich.</h1><p>Ich habe da eine kleine Weihnachtsüberraschung<br className="desktop-break"/> für dich vorbereitet.</p><p className="welcome-whisper">Muckel dich ein. Der Rest kann kurz warten.</p><button className="primary-button" onClick={()=>{startMusic();setScene(1);}}><Gift size={18}/> Überraschung öffnen <ArrowRight size={17}/></button><span className="sound-note"><Music2 size={12}/> Mit Musik wird’s noch ein bisschen muckeliger.</span></div><div className="welcome-art"><div className="window"><span/><span/><span/><span/><i className="window-moon"/></div><span className="art-spark spark-one">✧</span><span className="art-spark spark-two">✦</span><Tree onStar={()=>setSurprise("Ein kleiner Stern. Ein großer Weihnachtswunsch. ✨")}/><button className="mei-peek mei-button" aria-label="Mei Mei begrüßen" onClick={()=>setSurprise("🐾 Ein Weihnachtsknuddler von Mei Mei! ❤️")}><img src={meiMei} alt="Mei Mei winkt dir zu"/><span>psst … Mei Mei ist auch dabei.</span></button></div></div>}
    {scene===1 && <><div className="section-heading"><div className="eyebrow">KAPITEL 02 · EIN BISSCHEN WÄRME</div><h1 id="scene-heading" ref={heading} tabIndex={-1}>Unsere kleinen <em>Klassiker.</em></h1><p>Drei Sätze. Und wir wissen beide sofort Bescheid.</p></div><div className="classics-room"><div className="room-window" aria-hidden="true">✧<span>❄</span></div><div className="classic-piece fire-piece"><button className="object-button" aria-label="Mir ist Kalt." onClick={()=>activate("cold")}><Fireplace active={active.includes("cold")}/><h2>„Mir ist Kalt.“</h2><span className="object-hint">Ein bisschen Wärme anzünden ↗</span></button>{active.includes("cold")&&<p className="revealed-message">Da hilft wohl nur ein bisschen Wärme.</p>}</div><div className="classic-piece cat-piece"><button className={`object-button ${active.includes("fear")?"cat-wave":""}`} onClick={()=>activate("fear")} aria-label="Ich hab Angst."><div className="cat-portrait"><img src={christmasMeiMei} alt="Das originale Weihnachtsbild von Mei Mei"/><span>Deine Weihnachtswache</span></div><h2>„Ich hab Angst.“</h2><span className="object-hint">Mei Mei ist zur Stelle ↗</span></button>{active.includes("fear")&&<p className="revealed-message">Keine Sorge. Mei Mei passt auf dich auf.</p>}</div><div className="classic-piece tea-piece"><button className="object-button" onClick={()=>activate("tea")} aria-label="Ich hab Bauchweh."><Teacup active={active.includes("tea")}/><h2>„Ich hab Bauchweh.“</h2><span className="object-hint">Ein Tässchen Gemütlichkeit ↗</span></button>{active.includes("tea")&&<p className="revealed-message">Ein Tässchen Tee und die Welt sieht schon wieder besser aus.</p>}</div></div><p className="scene-footnote">Kleine Momente, die auch an Weihnachten nicht fehlen dürfen.</p></>}
    {scene===2 && <><div className="section-heading"><div className="eyebrow">KAPITEL 03 · NUR FÜR DICH</div><h1 id="scene-heading" ref={heading} tabIndex={-1}>Was dich <em>besonders macht.</em></h1><p>Zwischen all den kleinen Späßen ist auch Platz für etwas Ernstes.</p></div><QualityCards/></>}
    {scene===3 && <><div className="section-heading"><div className="eyebrow">KAPITEL 04 · VON HERZEN</div><h1 id="scene-heading" ref={heading} tabIndex={-1}>Ein Brief <em>zu Weihnachten.</em></h1><p>Manche Dinge möchte man nicht nur zwischen Tür und Angel sagen.</p></div><div className={`letter-scene ${letterOpen?"opened":""}`}><div className="letter-candle" aria-hidden="true"><span className="candle"/></div>{!letterOpen?<button className="envelope" onClick={()=>setLetterOpen(true)} aria-label="Weihnachtsbrief öffnen"><span className="envelope-flap"/><span className="envelope-seal"><Heart size={24}/></span><span className="envelope-label">Für {content.name}<small>Ein paar persönliche Worte.</small></span></button>:<article className="letter-paper"><span className="paper-star" aria-hidden="true">✧</span><h2>Liebe {content.name},</h2><p>{content.letter}</p></article>}<img className="letter-mei" src={meiMei} alt="Mei Mei schaut beim Weihnachtsbrief vorbei"/></div>{!letterOpen&&<p className="scene-footnote">Ein kleiner Klick auf den Umschlag. Wichtiges zu sagen.</p>}</>}
    {scene===4 && <><div className="section-heading"><div className="eyebrow">KAPITEL 05 · EIN WUNSCH FÜR DICH</div><h1 id="scene-heading" ref={heading} tabIndex={-1}>Ein Himmel voller <em>Wünsche.</em></h1><p>Fünf kleine Lichtblicke für Weihnachten und das neue Jahr.</p></div><WishSky/></>}
    {scene===5 && <><div className="section-heading"><div className="eyebrow">KAPITEL 06 · ZEIT ZUM DURCHATMEN</div><h1 id="scene-heading" ref={heading} tabIndex={-1}>Deine kleine <em>Winteroase.</em></h1><p>Ein warmes Licht. Leiser Schnee. Ein Moment nur für dich.</p></div><WinterOasis snow={snow} setSnow={setSnow}/></>}
    {scene===6 && <div className="finale-layout"><div className="finale-copy"><div className="eyebrow">KAPITEL 07 · DAS SCHÖNSTE ZUM SCHLUSS</div><h1 id="scene-heading" ref={heading} tabIndex={-1}>Frohe<br/><em>Weihnachten,</em><br/>{content.name}!</h1><p>{content.closing}</p><div className="finale-rule"><span/><Heart size={18}/><span/></div><button className="replay-button" onClick={restart}><RotateCcw size={14}/> Nochmal ansehen</button></div><div className="finale-art"><Tree onStar={()=>setSurprise("Dieser Weihnachtsstern leuchtet nur für dich. ✨")}/><img className="finale-mei" src={christmasMeiMei} alt="Mei Mei wünscht dir frohe Weihnachten"/><button className="surprise-gift" aria-label="Kleines Geschenk öffnen" onClick={()=>setSurprise("Mei Mei schickt dir ein High Five. Und einen Weihnachtsknuddler. 🐾")}><Gift size={27}/></button></div></div>}
   </section>
   {surprise&&<div className="surprise-note" role="status"><Sparkles size={16}/>{surprise}<button aria-label="Nachricht schließen" onClick={()=>setSurprise("")}>×</button></div>}
   <footer className="stage-footer"><span className="footer-love"><Heart size={12}/> Kleine Momente ‧ Viel Weihnachten.</span><span>DEIN WEIHNACHTSGESCHENK</span><span className="footer-stars">✧ &nbsp; ✦ &nbsp; ✧</span></footer>
  </main>
  <nav className="scene-navigation" aria-label="Szenen-Navigation"><button className="nav-back" disabled={scene===0} onClick={()=>setScene(scene-1)}><ArrowLeft size={16}/> Zurück</button><div className="progress"><div className="progress-dots">{sceneNames.map((name,i)=><button key={name} aria-label={`Szene ${i+1}: ${name}`} aria-current={scene===i?"step":undefined} className={scene===i?"current":i<scene?"visited":""} onClick={()=>setScene(i)}/>)}</div><span>{String(scene+1).padStart(2,"0")} <span className="progress-divider">/</span> {String(sceneNames.length).padStart(2,"0")} <span className="progress-name">— {sceneNames[scene]}</span></span></div><button className="nav-next" disabled={scene===sceneNames.length-1} onClick={()=>setScene(scene+1)}>Weiter <ArrowRight size={16}/></button></nav>
  <div className="below-note"><span/> Rund 4 Minuten Weihnachtszauber – in deinem Tempo. <span/></div><label className="motion-setting"><input type="checkbox" checked={paused} onChange={e=>setPaused(e.target.checked)}/> Animationen pausieren</label>
  {musicStarted&&<><button className="music-details" onClick={()=>setMusicPanel(!musicPanel)}>{musicPanel?"Musikfenster schließen":"Musikquelle & Wiedergabe"}</button><div className={`music-panel ${musicPanel?"visible":""}`}><iframe ref={frame} title="Weihnachtliche Hintergrundmusik auf YouTube" width="240" height="200" allow="autoplay; encrypted-media" src="https://www.youtube.com/embed/BoIYjXwlmQ4?autoplay=1&loop=1&playlist=BoIYjXwlmQ4&enablejsapi=1" onLoad={()=>{frame.current?.contentWindow?.postMessage(JSON.stringify({event:"listening",id:"christmas-music"}),"https://www.youtube.com");sendVolume(volume);musicCommand(true);}}/><p>Falls die Musik nicht startet, hier auf Play klicken.</p></div></>}
 </div></SparkleTrail>;
}
