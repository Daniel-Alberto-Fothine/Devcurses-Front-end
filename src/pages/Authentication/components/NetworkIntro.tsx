import { useEffect } from "react";
export default function NetworkIntro({ onComplete }: { onComplete: () => void }) {
  useEffect(() => { const id = window.setTimeout(onComplete, 2900); return () => window.clearTimeout(id); }, [onComplete]);
  const nodes = [[90,420],[230,300],[360,370],[500,190],[670,260],[810,120],[160,150],[410,80],[740,470]];
  return <section className="network-intro" aria-label="Introdução DevCurses">
    <svg className="intro-network" viewBox="0 0 900 600" aria-hidden="true">
      <g className="intro-lines"><path d="M90 420 230 300 360 370 500 190 670 260 810 120"/><path d="M90 420 160 150 360 370 410 80 670 260 740 470"/><path d="M230 300 410 80 500 190 740 470 810 120"/><path d="M160 150 500 190 670 260"/></g>
      <g className="intro-nodes">{nodes.map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i%3===0?5:3.5}/>)}</g>
    </svg>
    <div className="intro-content"><div className="intro-mark">D<span>.</span></div><p className="intro-kicker">DEVCOURSES · A TUA JORNADA COMEÇA AQUI</p><h1>Aprender. <b>Construir.</b> Evoluir.</h1><p className="intro-description">Aprende programação. Constrói projetos reais. Evolui ao teu ritmo.</p><div className="intro-words">PROGRAMAR <i/> CONSTRUIR <i/> PRATICAR <i/> EVOLUIR</div></div>
    <div className="intro-progress"><span/></div><button className="intro-skip" type="button" onClick={onComplete}>Saltar introdução</button>
  </section>;
}
