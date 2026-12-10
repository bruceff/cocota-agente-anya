import { Bell, Search, CircleHelp } from "lucide-react";

export default function Header() {
  return (
    <header className="top-header">

      <div className="breadcrumb">
        <span>Workspace</span>
        <span className="breadcrumb-divider">/</span>
        <strong>Início</strong>
      </div>

      <div className="header-actions">

        <button className="header-button">
          <Search size={19} />
        </button>

        <button className="header-button">
          <CircleHelp size={19} />
        </button>

        <button className="header-button notification-button">
          <Bell size={19} />
          <span />
        </button>

        <div className="header-status">
          <span className="status-dot" />
          Interface offline
        </div>

      </div>
    </header>
  );
}
