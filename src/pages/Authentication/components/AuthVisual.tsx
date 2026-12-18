type Props = { mode: "login" | "register" };
export default function AuthVisual({ mode }: Props) {
  const register = mode === "register";
  const points = register ? [[70,300],[190,210],[300,290],[430,130],[550,210],[120,90],[350,80],[500,360],[220,370]] : [[65,180],[180,95],[300,180],[430,90],[550,180],[180,330],[430,330]];
  return <div className={`auth-visual ${register ? "visual-register" : "visual-login"}`} aria-hidden="true">
    <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
    <svg viewBox="0 0 620 440" className="visual-network">
      <g className="visual-lines">{register ? <><path d="M70 300 190 210 300 290 430 130 550 210"/><path d="M120 90 190 210 350 80 430 130 500 360"/><path d="M70 300 220 370 300 290 500 360 550 210"/></> : <><path d="M65 180 180 95 300 180 430 90 550 180"/><path d="M65 180 180 330 300 180 430 330 550 180"/><path d="M180 95 180 330 430 330 430 90"/></>}</g>
      <g className="visual-points">{points.map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i%3===0?6:4}/>)}</g>
      <g className="visual-code"><rect x="220" y="145" width="180" height="110" rx="12"/><path d="m275 183-18 17 18 17m70-34 18 17-18 17m-22-44-14 54"/></g>
    </svg>
    <div className="visual-chip chip-one">{register ? "create()" : "connect()"}</div><div className="visual-chip chip-two">{register ? "new journey" : "continue →"}</div><div className="visual-glow"/>
  </div>;
}
