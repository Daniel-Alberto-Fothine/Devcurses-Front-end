import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react";
import AuthVisual from "./components/AuthVisual";
import NetworkIntro from "./components/NetworkIntro";
import "./auth.css";

type Mode = "login" | "register";
const INTRO_KEY = "devcurses.auth-intro.seen";

export default function AuthPage({ initialMode }: { initialMode: Mode }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [intro, setIntro] = useState(() => {
    try { return !localStorage.getItem(INTRO_KEY) && !matchMedia("(prefers-reduced-motion: reduce)").matches; }
    catch { return false; }
  });
  const [visible, setVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [message, setMessage] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => setMode(location.pathname === "/cadastro" ? "register" : "login"), [location.pathname]);

  function finishIntro() {
    try { localStorage.setItem(INTRO_KEY, "true"); } catch { /* storage optional */ }
    setIntro(false);
  }
  function changeMode(next: Mode) {
    setMessage("");
    setMode(next);
    navigate(next === "login" ? "/login" : "/cadastro");
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Interface pronta. A autenticação real será ligada ao backend quando os endpoints estiverem disponíveis.");
  }

  if (intro) return <NetworkIntro onComplete={finishIntro} />;

  return <main className="auth-page"><div className="auth-shell">
    <section className="auth-art-panel">
      <Link className="auth-back" to="/"><ArrowLeft size={17}/> Página inicial</Link>
      <AuthVisual mode={mode}/>
      <div className="auth-art-copy">
        <span className="auth-eyebrow">DEVCOURSES · APRENDER E CONSTRUIR</span>
        <h1>{mode === "login" ? "O teu próximo nível começa aqui." : "Toda jornada começa com um primeiro passo."}</h1>
        <p>{mode === "login" ? "Aprende programação. Constrói projetos reais. Evolui ao teu ritmo." : "Cria a tua conta e começa a transformar curiosidade em competências."}</p>
      </div>
      <span className="auth-art-footer">Aprender. Descobrir. Evoluir.</span>
    </section>
    <section className="auth-form-panel"><div className="auth-form-wrap" key={mode}>
      <Link className="auth-mobile-back" to="/"><ArrowLeft size={17}/> Início</Link>
      <div className="auth-mark">D<span>.</span></div>
      <header className="auth-heading">
        <span className="auth-eyebrow">{mode === "login" ? "BEM-VINDO DE VOLTA" : "FAZ PARTE DA COMUNIDADE"}</span>
        <h2>{mode === "login" ? "Bem-vindo de volta!" : "Cria a tua conta."}</h2>
        <p>{mode === "login" ? "Entra na tua conta para continuares a aprender." : "Preenche os teus dados para começares a aprender."}</p>
      </header>
      <div className="auth-tabs" role="tablist" aria-label="Tipo de autenticação">
        <button type="button" role="tab" aria-selected={mode === "login"} className={mode === "login" ? "active" : ""} onClick={() => changeMode("login")}>Entrar</button>
        <button type="button" role="tab" aria-selected={mode === "register"} className={mode === "register" ? "active" : ""} onClick={() => changeMode("register")}>Criar conta</button>
      </div>
      <form className="auth-form" onSubmit={submit}>
        {mode === "register" && <div className="auth-name-grid">
          <label className="auth-field"><span>Nome</span><span className="auth-input"><UserRound size={17}/><input name="firstName" autoComplete="given-name" placeholder="O teu nome" required/></span></label>
          <label className="auth-field"><span>Apelido</span><span className="auth-input"><UserRound size={17}/><input name="lastName" autoComplete="family-name" placeholder="O teu apelido" required/></span></label>
        </div>}
        <label className="auth-field"><span>Email</span><span className="auth-input"><Mail size={17}/><input name="email" type="email" autoComplete="email" placeholder="nome@exemplo.com" required/></span></label>
        <label className="auth-field"><span>Palavra-passe</span><span className="auth-input"><LockKeyhole size={17}/><input name="password" type={visible ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"} placeholder="Mínimo de 8 caracteres" minLength={8} required/><button className="auth-eye" type="button" aria-label={visible ? "Ocultar palavra-passe" : "Mostrar palavra-passe"} onClick={() => setVisible(v => !v)}>{visible ? <EyeOff size={17}/> : <Eye size={17}/>}</button></span></label>
        {mode === "register" && <label className="auth-field"><span>Confirmar palavra-passe</span><span className="auth-input"><LockKeyhole size={17}/><input name="confirmPassword" type={confirmVisible ? "text" : "password"} autoComplete="new-password" placeholder="Repete a palavra-passe" minLength={8} required/><button className="auth-eye" type="button" aria-label={confirmVisible ? "Ocultar confirmação" : "Mostrar confirmação"} onClick={() => setConfirmVisible(v => !v)}>{confirmVisible ? <EyeOff size={17}/> : <Eye size={17}/>}</button></span></label>}
        {mode === "login" && <div className="auth-forgot"><button type="button" onClick={() => setMessage("A recuperação de palavra-passe será ativada com o backend.")}>Esqueceste a palavra-passe?</button></div>}
        <button className="auth-submit" type="submit">{mode === "login" ? "Entrar na minha conta" : "Criar conta"} <span>→</span></button>
        {message && <p className="auth-message" role="status">{message}</p>}
      </form>
      <p className="auth-switch">{mode === "login" ? "Ainda não tens uma conta?" : "Já tens uma conta?"} <button type="button" onClick={() => changeMode(mode === "login" ? "register" : "login")}>{mode === "login" ? "Criar conta" : "Entrar"}</button></p>
      <p className="auth-note">Nunca partilhes a tua palavra-passe. A segurança da conta será tratada pelo backend.</p>
    </div></section>
  </div></main>;
}
