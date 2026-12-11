import { useState } from "react";
import "./App.css";

type Page =
  | "home"
  | "chat"
  | "memory"
  | "automations"
  | "devices"
  | "voice"
  | "settings";

const navigation = [
  { id: "home", icon: "⌂", label: "Início" },
  { id: "chat", icon: "◈", label: "Conversas" },
  { id: "memory", icon: "◉", label: "Memória" },
  { id: "automations", icon: "⌘", label: "Automações" },
  { id: "devices", icon: "▣", label: "Dispositivos" },
  { id: "voice", icon: "♫", label: "Voz" },
  { id: "settings", icon: "⚙", label: "Configurações" },
];

function App() {
  const [page, setPage] = useState<Page>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);

  const currentPage = navigation.find((item) => item.id === page);

  function navigate(id: Page) {
    setPage(id);
    setMenuOpen(false);
  }

  function sendMessage() {
    if (!message.trim()) return;

    setMessages((previous) => [...previous, message.trim()]);
    setMessage("");
  }

  return (
    <div className="app">
      <style>{styles}</style>

      {menuOpen && (
        <div
          className="overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">C</div>
          <div>
            <h2>COCOTA</h2>
            <span>PERSONAL AI</span>
          </div>
          <button
            className="close-menu"
            onClick={() => setMenuOpen(false)}
          >
            ×
          </button>
        </div>

        <div className="profile">
          <div className="avatar-small">C</div>
          <div>
            <strong>COCOTA</strong>
            <span>Assistente pessoal</span>
          </div>
          <div className="online-dot" />
        </div>

        <span className="section-label">MENU PRINCIPAL</span>

        <nav>
          {navigation.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${
                page === item.id ? "active" : ""
              }`}
              onClick={() => navigate(item.id as Page)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
              {page === item.id && <span className="active-mark" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="system-status">
            <div className="status-indicator" />
            <div>
              <strong>Sistema visual</strong>
              <span>Interface operacional</span>
            </div>
          </div>

          <span className="version">COCOTA PROJECT · V0.1</span>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button
            className="menu-button"
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </button>

          <div className="breadcrumb">
            <span>COCOTA</span>
            <span className="separator">/</span>
            <strong>{currentPage?.label}</strong>
          </div>

          <div className="topbar-right">
            <span className="system-badge">
              <span className="status-indicator" />
              ONLINE UI
            </span>
            <div className="user-avatar">P</div>
          </div>
        </header>

        <div className="content">
          {page === "home" && (
            <section className="home-page">
              <div className="welcome">
                <span className="eyebrow">
                  YOUR PERSONAL INTELLIGENCE
                </span>
                <h1>Olá, Painho<span>.</span></h1>
                <p>
                  Sua assistente está esperando por você.
                  O que vamos fazer hoje?
                </p>
              </div>

              <div className="hero-card">
                <div className="hero-glow" />
                <div className="orb">
                  <div className="orb-inner">
                    <span>C</span>
                  </div>
                  <div className="orb-ring ring-one" />
                  <div className="orb-ring ring-two" />
                  <div className="orb-ring ring-three" />
                </div>

                <div className="hero-info">
                  <span className="eyebrow">COCOTA CORE</span>
                  <h2>Estou aqui, Painho.</h2>
                  <p>
                    Minha interface está pronta para receber
                    novas funcionalidades.
                  </p>
                  <button
                    className="primary-button"
                    onClick={() => navigate("chat")}
                  >
                    Iniciar conversa <span>→</span>
                  </button>
                </div>

                <div className="hero-version">CORE 0.1</div>
              </div>

              <div className="section-heading">
                <div>
                  <h2>Acesso rápido</h2>
                  <p>Suas ferramentas principais.</p>
                </div>
              </div>

              <div className="quick-grid">
                {[
                  ["◈", "Conversar", "Interaja com a Cocota", "chat"],
                  ["◉", "Memória", "Informações armazenadas", "memory"],
                  ["⌘", "Automações", "Gerencie suas tarefas", "automations"],
                  ["♫", "Minha voz", "Configurações de voz", "voice"],
                ].map(([icon, title, description, target]) => (
                  <button
                    className="quick-card"
                    key={target}
                    onClick={() => navigate(target as Page)}
                  >
                    <span className="quick-icon">{icon}</span>
                    <strong>{title}</strong>
                    <span>{description}</span>
                    <span className="card-arrow">↗</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {page === "chat" && (
            <section className="inner-page chat-page">
              <span className="eyebrow">COCOTA INTERFACE</span>
              <h1>Conversas<span>.</span></h1>
              <p>Um espaço para conversar com sua assistente.</p>

              <div className="chat-window">
                <div className="chat-empty">
                  <div className="chat-symbol">C</div>
                  <h2>Oi, Painho!</h2>
                  <p>
                    Ainda não estou conectada ao meu cérebro.
                    Mas nossa interface já está pronta.
                  </p>
                </div>

                {messages.map((msg, index) => (
                  <div className="user-message" key={index}>
                    {msg}
                  </div>
                ))}

                <div className="chat-input">
                  <input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) =>
                      e.key === "Enter" && sendMessage()
                    }
                    placeholder="Escreva uma mensagem..."
                  />
                  <button onClick={sendMessage}>↑</button>
                </div>
              </div>
            </section>
          )}

          {page === "memory" && (
            <InnerPage
              eyebrow="COCOTA MEMORY"
              title="Memória"
              description="O espaço onde futuramente ficarão armazenadas suas memórias e informações."
              icon="◉"
              cards={["Memórias pessoais", "Conhecimentos", "Histórico de conversas"]}
            />
          )}

          {page === "automations" && (
            <InnerPage
              eyebrow="COCOTA AGENT"
              title="Automações"
              description="Gerencie tarefas e ações que sua assistente poderá executar."
              icon="⌘"
              cards={["Tarefas programadas", "Rotinas automáticas", "Histórico de execuções"]}
            />
          )}

          {page === "devices" && (
            <InnerPage
              eyebrow="COCOTA CONTROL"
              title="Dispositivos"
              description="Central de gerenciamento dos dispositivos conectados."
              icon="▣"
              cards={["iPhone", "Computadores", "Dispositivos conectados"]}
            />
          )}

          {page === "voice" && (
            <InnerPage
              eyebrow="COCOTA VOICE"
              title="Minha voz"
              description="Personalização da identidade vocal da Cocota."
              icon="♫"
              cards={["Identidade vocal", "Reconhecimento de voz", "Configurações de áudio"]}
            />
          )}

          {page === "settings" && (
            <InnerPage
              eyebrow="SYSTEM PREFERENCES"
              title="Configurações"
              description="Personalize sua assistente e gerencie as preferências do sistema."
              icon="⚙"
              cards={["Aparência", "Personalidade", "Privacidade e segurança"]}
            />
          )}
        </div>

        <footer>
          <span>COCOTA © 2026</span>
          <span>BUILT FOR YOUR WORLD.</span>
        </footer>
      </main>
    </div>
  );
}

function InnerPage({
  eyebrow,
  title,
  description,
  icon,
  cards,
}: {
  eyebrow: string;
  title: string;
  description: string;
  icon: string;
  cards: string[];
}) {
  return (
    <section className="inner-page">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}<span>.</span></h1>
      <p>{description}</p>

      <div className="inner-grid">
        {cards.map((card) => (
          <div className="inner-card" key={card}>
            <span>{icon}</span>
            <h3>{card}</h3>
            <p>Área preparada para implementação.</p>
            <span className="coming">EM DESENVOLVIMENTO</span>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = `
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #08090d;
  color: #f5f5fa;
  font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif;
}

button, input {
  font: inherit;
}

button {
  cursor: pointer;
}

.app {
  min-height: 100vh;
  display: flex;
  background: #08090d;
}

.sidebar {
  width: 255px;
  flex-shrink: 0;
  background: #0d0e14;
  border-right: 1px solid #20212d;
  padding: 25px 17px;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  z-index: 20;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 5px 8px 30px;
}

.brand-icon {
  width: 39px;
  height: 39px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: linear-gradient(135deg,#a855f7,#4545c9);
  font-size: 23px;
  font-weight: 800;
  box-shadow: 0 0 25px #8b5cf644;
}

.brand h2 {
  margin: 0;
  font-size: 16px;
  letter-spacing: 2px;
}

.brand span {
  color: #85859b;
  font-size: 9px;
  letter-spacing: 2px;
}

.profile {
  background: #171821;
  border: 1px solid #252635;
  border-radius: 13px;
  padding: 13px;
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 35px;
}

.avatar-small, .user-avatar {
  width: 35px;
  height: 35px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg,#914df0,#4545bb);
  font-weight: bold;
}

.profile strong, .profile span {
  display: block;
  font-size: 12px;
}

.profile span {
  color: #818195;
  font-size: 10px;
  margin-top: 4px;
}

.online-dot {
  width: 7px;
  height: 7px;
  background: #6be6a2;
  border-radius: 50%;
  margin-left: auto;
  box-shadow: 0 0 10px #6be6a2;
}

.section-label, .eyebrow {
  font-size: 10px;
  letter-spacing: 2px;
  color: #85849e;
}

.section-label {
  padding-left: 10px;
  margin-bottom: 13px;
}

nav {
  display: grid;
  gap: 6px;
}

.nav-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 13px;
  color: #9999aa;
  background: transparent;
  border: 0;
  border-radius: 10px;
  text-align: left;
  font-size: 13px;
}

.nav-item:hover, .nav-item.active {
  color: white;
  background: #242033;
}

.nav-item.active {
  box-shadow: inset 2px 0 #a56bff;
}

.nav-icon {
  font-size: 19px;
  width: 20px;
  text-align: center;
}

.active-mark {
  margin-left: auto;
  width: 5px;
  height: 5px;
  background: #a56bff;
  border-radius: 50%;
}

.sidebar-bottom {
  margin-top: auto;
}

.system-status {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #151820;
  border-radius: 10px;
  padding: 13px;
}

.status-indicator {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #65dca0;
  box-shadow: 0 0 9px #65dca0;
  display: inline-block;
}

.system-status strong, .system-status span {
  display: block;
  font-size: 11px;
}

.system-status span {
  color: #77798a;
  margin-top: 4px;
  font-size: 9px;
}

.version {
  display: block;
  color: #55566a;
  font-size: 9px;
  letter-spacing: 1px;
  margin: 20px 5px 0;
}

.main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.topbar {
  height: 75px;
  padding: 0 35px;
  border-bottom: 1px solid #20212d;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.breadcrumb {
  display: flex;
  gap: 12px;
  align-items: center;
  font-size: 12px;
  color: #77798b;
}

.breadcrumb strong {
  color: #f1f0f8;
}

.separator {
  color: #454557;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.system-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 9px;
  letter-spacing: 1px;
  color: #9293a5;
}

.content {
  width: 100%;
  max-width: 1250px;
  margin: auto;
  padding: 55px 45px;
  flex: 1;
}

.welcome h1, .inner-page h1 {
  font-size: clamp(32px,5vw,48px);
  letter-spacing: -2px;
  margin: 15px 0 8px;
}

.welcome h1 span, .inner-page h1 span {
  color: #a56bff;
}

.welcome p, .inner-page > p {
  color: #9293a5;
  font-size: 14px;
  line-height: 1.7;
}

.hero-card {
  min-height: 330px;
  margin-top: 42px;
  border: 1px solid #393052;
  border-radius: 20px;
  background: linear-gradient(115deg,#191526,#11121c 65%,#17152a);
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 30px;
}

.hero-glow {
  position: absolute;
  width: 350px;
  height: 350px;
  background: #8749ef22;
  filter: blur(80px);
  border-radius: 50%;
  left: 10%;
}

.orb {
  width: 190px;
  height: 190px;
  position: relative;
  display: grid;
  place-items: center;
}

.orb-inner {
  width: 110px;
  height: 110px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%,#c2a1ff,#7242d1 50%,#17112c);
  box-shadow: 0 0 45px #995cff88,inset 0 0 25px #fff5;
  font-size: 45px;
  font-weight: 800;
  z-index: 2;
  animation: float 4s ease-in-out infinite;
}

.orb-ring {
  position: absolute;
  border: 1px solid #a77aff66;
  border-radius: 50%;
  inset: 0;
  animation: rotate 12s linear infinite;
}

.ring-two {
  inset: 17px -12px;
  transform: rotate(60deg);
  border-color: #559cff66;
}

.ring-three {
  inset: -12px 17px;
  transform: rotate(-60deg);
  border-color: #b17aff66;
}

.hero-info {
  max-width: 420px;
  z-index: 2;
}

.hero-info h2 {
  font-size: 27px;
  margin: 14px 0;
}

.hero-info p {
  font-size: 13px;
  line-height: 1.7;
  color: #aaa9ba;
}

.primary-button {
  background: linear-gradient(100deg,#874ce0,#5955d9);
  border: 0;
  color: white;
  padding: 13px 19px;
  border-radius: 9px;
  margin-top: 15px;
  font-size: 12px;
}

.primary-button span {
  margin-left: 15px;
}

.hero-version {
  position: absolute;
  right: 20px;
  bottom: 15px;
  color: #676078;
  font-size: 9px;
  letter-spacing: 2px;
}

.section-heading {
  margin: 42px 0 20px;
}

.section-heading h2 {
  font-size: 18px;
  margin: 0 0 6px;
}

.section-heading p {
  font-size: 12px;
  color: #858597;
  margin: 0;
}

.quick-grid, .inner-grid {
  display: grid;
  grid-template-columns: repeat(4,minmax(0,1fr));
  gap: 14px;
}

.quick-card, .inner-card {
  background: #12131b;
  border: 1px solid #252635;
  border-radius: 13px;
  padding: 20px;
  text-align: left;
  position: relative;
  color: white;
  min-width: 0;
}

.quick-card:hover, .inner-card:hover {
  border-color: #8555d6;
  background: #191624;
}

.quick-icon, .inner-card > span:first-child {
  display: block;
  color: #ac7aff;
  font-size: 24px;
  margin-bottom: 18px;
}

.quick-card strong {
  display: block;
  font-size: 13px;
  margin-bottom: 8px;
}

.quick-card > span:not(.quick-icon):not(.card-arrow) {
  color: #858597;
  font-size: 10px;
}

.card-arrow {
  position: absolute;
  right: 17px;
  top: 17px;
  color: #77738a;
}

.inner-page {
  padding-top: 20px;
}

.inner-grid {
  grid-template-columns: repeat(3,minmax(0,1fr));
  margin-top: 45px;
}

.inner-card h3 {
  font-size: 15px;
}

.inner-card p {
  color: #858597;
  font-size: 11px;
  line-height: 1.6;
}

.coming {
  font-size: 9px !important;
  letter-spacing: 1px;
  color: #a77aff !important;
  margin-top: 22px;
}

.chat-window {
  background: #11121a;
  border: 1px solid #272738;
  border-radius: 17px;
  min-height: 420px;
  margin-top: 35px;
  padding: 25px;
  display: flex;
  flex-direction: column;
}

.chat-empty {
  text-align: center;
  margin: auto;
  max-width: 300px;
}

.chat-symbol {
  width: 65px;
  height: 65px;
  margin: auto;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: linear-gradient(135deg,#a56bff,#4949bc);
  font-size: 30px;
}

.chat-empty h2 {
  font-size: 20px;
}

.chat-empty p {
  color: #88899b;
  font-size: 12px;
  line-height: 1.7;
}

.user-message {
  align-self: flex-end;
  background: #34234c;
  border-radius: 12px 12px 2px 12px;
  padding: 12px;
  margin: 8px 0;
  font-size: 13px;
  max-width: 80%;
  overflow-wrap: anywhere;
}

.chat-input {
  display: flex;
  gap: 10px;
  background: #1a1b26;
  border: 1px solid #363044;
  border-radius: 12px;
  padding: 7px;
  margin-top: auto;
}

.chat-input input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: white;
  padding: 10px;
  font-size: 12px;
}

.chat-input button {
  width: 38px;
  height: 38px;
  border: 0;
  border-radius: 9px;
  background: #8651d9;
  color: white;
  font-size: 20px;
}

footer {
  padding: 20px 35px;
  border-top: 1px solid #20212d;
  display: flex;
  justify-content: space-between;
  color: #55566a;
  font-size: 9px;
  letter-spacing: 1px;
}

.menu-button, .close-menu {
  display: none;
}

.overlay {
  display: none;
}

@keyframes float {
  0%,100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}

@keyframes rotate {
  to { transform: rotate(360deg); }
}

@media(max-width:900px) {
  .sidebar {
    width: 220px;
  }

  .content {
    padding: 40px 25px;
  }

  .quick-grid {
    grid-template-columns: repeat(2,1fr);
  }
}

@media(max-width:600px) {
  .sidebar {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    width: 270px;
    transform: translateX(-105%);
    transition: transform .3s ease;
    box-shadow: 15px 0 50px #0008;
  }

  .sidebar.open {
    transform: translateX(0);
  }

  .overlay {
    display: block;
    position: fixed;
    inset: 0;
    background: #0009;
    z-index: 19;
  }

  .menu-button, .close-menu {
    display: block;
    background: transparent;
    border: 0;
    color: white;
    font-size: 23px;
  }

  .close-menu {
    margin-left: auto;
  }

  .topbar {
    height: 65px;
    padding: 0 16px;
    gap: 15px;
  }

  .topbar-right {
    gap: 10px;
  }

  .system-badge {
    font-size: 8px;
  }

  .content {
    padding: 35px 18px;
  }

  .welcome h1 {
    font-size: 37px;
  }

  .hero-card {
    flex-direction: column;
    text-align: center;
    padding: 30px 20px;
    gap: 20px;
  }

  .orb {
    width: 150px;
    height: 150px;
  }

  .orb-inner {
    width: 90px;
    height: 90px;
  }

  .hero-info h2 {
    font-size: 22px;
  }

  .quick-grid {
    grid-template-columns: repeat(2,minmax(0,1fr));
    gap: 10px;
  }

  .quick-card {
    padding: 15px;
  }

  .inner-grid {
    grid-template-columns: 1fr;
  }

  footer {
    padding: 18px;
    font-size: 8px;
  }
}
`;

export default App;
