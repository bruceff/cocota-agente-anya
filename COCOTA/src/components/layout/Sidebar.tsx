import {
  Home,
  MessageCircle,
  Brain,
  Workflow,
  Monitor,
  Settings,
  Sparkles,
  Menu
} from "lucide-react";

const menuItems = [
  { label: "Início", icon: Home, active: true },
  { label: "Conversas", icon: MessageCircle },
  { label: "Memória", icon: Brain },
  { label: "Automações", icon: Workflow },
  { label: "Dispositivos", icon: Monitor }
];

export default function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-brand">
        <div className="brand-icon">
          <Sparkles size={23} />
        </div>

        <div>
          <h1>COCOTA</h1>
          <span>PERSONAL AI</span>
        </div>

        <button className="mobile-menu">
          <Menu size={21} />
        </button>
      </div>

      <div className="sidebar-section">
        <span className="section-label">MENU PRINCIPAL</span>

        <nav>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                className={`nav-item ${item.active ? "active" : ""}`}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-bottom">

        <button className="nav-item">
          <Settings size={19} />
          <span>Configurações</span>
        </button>

        <div className="sidebar-profile">
          <div className="profile-avatar">P</div>

          <div>
            <strong>Painho</strong>
            <span>Administrador</span>
          </div>

          <div className="online-indicator" />
        </div>

      </div>
    </aside>
  );
}
