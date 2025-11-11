import { useState } from 'react';
import { Menu, X, LogOut, Home, Briefcase, User, FileText } from '@/components/icons';
import { useNavigate } from 'react-router-dom';
import DashboardHome from './DashboardHome';
import ProjectsManager from './ProjectsManager';
import AboutManager from './AboutManager';
import CVManager from './CVManager';
import ThemeToggle from './ThemeToggle';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remover token e redirecionar
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-content">
          <div className="sidebar-header">
            <h1 className="sidebar-title">Admin</h1>
            <ThemeToggle />
          </div>
          
          <nav className="sidebar-nav">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            >
              <Home size={20} />
              Dashboard
            </button>
            
            <button
              onClick={() => setActiveTab('projects')}
              className={`nav-item ${activeTab === 'projects' ? 'active' : ''}`}
            >
              <Briefcase size={20} />
              Projetos
            </button>
            
            <button
              onClick={() => setActiveTab('about')}
              className={`nav-item ${activeTab === 'about' ? 'active' : ''}`}
            >
              <User size={20} />
              About Me
            </button>
            
            <button
              onClick={() => setActiveTab('cv')}
              className={`nav-item ${activeTab === 'cv' ? 'active' : ''}`}
            >
              <FileText size={20} />
              CV
            </button>
          </nav>

          <button onClick={handleLogout} className="logout-btn">
            <LogOut size={20} />
            Sair
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`admin-main ${sidebarOpen ? 'shifted' : ''}`}>
        <header className="admin-header">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="toggle-sidebar-btn"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </header>

        <div className="admin-content">
          {activeTab === 'dashboard' && <DashboardHome />}
          {activeTab === 'projects' && <ProjectsManager />}
          {activeTab === 'about' && <AboutManager />}
          {activeTab === 'cv' && <CVManager />}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;