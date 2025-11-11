import { useState } from 'react';
import { Save, X, Upload } from '@/components/icons';

const ProjectForm = ({ project, onSave, onClose }) => {
  const [formData, setFormData] = useState(project || {
    title: '',
    description: '',
    tags: '',
    url: '',
    image: '',
    status: 'Draft'
  });
  const [imagePreview, setImagePreview] = useState(project?.image || '');

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData({...formData, image: reader.result});
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const tagsArray = formData.tags.split(',').map(t => t.trim()).filter(Boolean);
    onSave({ ...formData, tags: tagsArray });
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>{project ? 'Editar Projeto' : 'Adicionar Projeto'}</h2>
          <button onClick={onClose} className="close-btn">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label>Título *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              placeholder="Nome do projeto"
              required
            />
          </div>

          <div className="form-group">
            <label>Descrição *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows="4"
              placeholder="Descreva o projeto..."
              required
            />
          </div>

          <div className="form-group">
            <label>URL do Projeto</label>
            <input
              type="url"
              value={formData.url}
              onChange={(e) => setFormData({...formData, url: e.target.value})}
              placeholder="https://exemplo.com"
            />
            <small style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
              Link para o projeto ou repositório GitHub
            </small>
          </div>

          <div className="form-group">
            <label>Imagem do Projeto</label>
            <div className="image-upload-container">
              {imagePreview ? (
                <div className="image-preview">
                  <img src={imagePreview} alt="Preview" />
                  <button
                    type="button"
                    onClick={() => {
                      setImagePreview('');
                      setFormData({...formData, image: ''});
                    }}
                    className="remove-image-btn"
                  >
                    <X size={20} />
                  </button>
                </div>
              ) : (
                <label className="image-upload-label">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                  <Upload size={32} />
                  <span>Clique para fazer upload</span>
                  <small>PNG, JPG ou WebP (máx. 2MB)</small>
                </label>
              )}
            </div>
          </div>

          <div className="form-group">
            <label>Tags (separadas por vírgula)</label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({...formData, tags: e.target.value})}
              placeholder="React, Node.js, MongoDB"
            />
          </div>

          <div className="form-group">
            <label>Status *</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
            >
              <option>Draft</option>
              <option>Published</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              <Save size={20} />
              Guardar
            </button>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectForm;