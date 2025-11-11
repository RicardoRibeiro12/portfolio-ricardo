import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2 } from '@/components/icons';
import ProjectForm from './ProjectForm';

const ProjectsManager = () => {
  const [projects, setProjects] = useState([]);
  const [editingProject, setEditingProject] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    // TODO: Fetch from API
    setProjects([
      { 
        id: 1, 
        title: "E-Commerce Platform", 
        description: "Full-featured online store", 
        tags: ["React", "Node.js"], 
        url: "https://github.com/example",
        image: "",
        status: "Published" 
      },
      { 
        id: 2, 
        title: "Task Manager", 
        description: "Collaborative task manager", 
        tags: ["React", "Firebase"], 
        url: "https://taskmanager.com",
        image: "",
        status: "Draft" 
      },
    ]);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm('Tem a certeza que quer apagar este projeto?')) {
      // TODO: Delete from API
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  const handleSave = (projectData) => {
    if (editingProject) {
      // TODO: Update in API
      setProjects(projects.map(p => p.id === editingProject.id ? { ...p, ...projectData } : p));
      setEditingProject(null);
    } else {
      // TODO: Create in API
      const newProject = { ...projectData, id: Date.now() };
      setProjects([...projects, newProject]);
      setShowAddForm(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h2 className="page-title">Gestão de Projetos</h2>
        <button onClick={() => setShowAddForm(true)} className="btn btn-primary">
          <Plus size={20} />
          Adicionar Projeto
        </button>
      </div>

      <div className="card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Título</th>
              <th>Descrição</th>
              <th>Tags</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {projects.map(project => (
              <tr key={project.id}>
                <td className="font-semibold">{project.title}</td>
                <td className="text-secondary">{project.description}</td>
                <td>
                  <div className="tags">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="tag">{tag}</span>
                    ))}
                  </div>
                </td>
                <td>
                  <span className={`badge ${project.status === 'Published' ? 'badge-success' : 'badge-warning'}`}>
                    {project.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      onClick={() => setEditingProject(project)}
                      className="icon-btn icon-btn-primary"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="icon-btn icon-btn-danger"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editingProject && (
        <ProjectForm
          project={editingProject}
          onSave={handleSave}
          onClose={() => setEditingProject(null)}
        />
      )}
      
      {showAddForm && (
        <ProjectForm
          onSave={handleSave}
          onClose={() => setShowAddForm(false)}
        />
      )}
    </div>
  );
};

export default ProjectsManager;