import { useState, useEffect } from 'react';

const DashboardHome = () => {
  const [stats, setStats] = useState({
    totalProjects: 0,
    published: 0,
    drafts: 0
  });

  useEffect(() => {
    // TODO: Fetch real stats from API
    setStats({
      totalProjects: 3,
      published: 2,
      drafts: 1
    });
  }, []);

  return (
    <div>
      <h2 className="page-title">Dashboard</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3 className="stat-label">Total Projetos</h3>
          <p className="stat-value">{stats.totalProjects}</p>
        </div>
        
        <div className="stat-card">
          <h3 className="stat-label">Publicados</h3>
          <p className="stat-value success">{stats.published}</p>
        </div>
        
        <div className="stat-card">
          <h3 className="stat-label">Rascunhos</h3>
          <p className="stat-value warning">{stats.drafts}</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;