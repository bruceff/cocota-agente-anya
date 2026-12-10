import Sidebar from "./Sidebar";
import Header from "./Header";

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Header />

        <div className="page-content">
          {children}
        </div>
      </main>
    </div>
  );
}
