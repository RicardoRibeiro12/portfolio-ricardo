import { useState } from 'react';
import { Upload, FileText, Download, Trash2 } from '@/components/icons';

const CVManager = () => {
  const [currentCV, setCurrentCV] = useState('Ricardo_Ribeiro_CV.pdf');
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setIsUploading(true);
      // TODO: Upload to server
      setTimeout(() => {
        setCurrentCV(file.name);
        setIsUploading(false);
        alert('CV atualizado com sucesso!');
      }, 1500);
    } else {
      alert('Por favor, selecione um ficheiro PDF');
    }
  };

  const handleDownload = () => {
    // TODO: Download from server
    window.open(`/cv/${currentCV}`, '_blank');
  };

  const handleDelete = () => {
    if (window.confirm('Tem a certeza que quer remover o CV?')) {
      // TODO: Delete from server
      setCurrentCV(null);
    }
  };

  return (
    <div>
      <h2 className="page-title">Gestão de CV</h2>

      <div className="card">
        {currentCV ? (
          <div className="cv-current">
            <div className="cv-info">
              <FileText size={48} className="cv-icon" />
              <div>
                <h3 className="cv-filename">{currentCV}</h3>
                <p className="cv-description">CV atual disponível para download no portfolio</p>
              </div>
            </div>

            <div className="cv-actions">
              <button onClick={handleDownload} className="btn btn-secondary">
                <Download size={20} />
                Download
              </button>
              <button onClick={handleDelete} className="btn btn-danger">
                <Trash2 size={20} />
                Remover
              </button>
            </div>
          </div>
        ) : (
          <div className="cv-empty">
            <FileText size={64} className="cv-icon-large" />
            <p>Nenhum CV carregado</p>
          </div>
        )}

        <div className="cv-upload-section">
          <h3>Carregar Novo CV</h3>
          <label className="file-upload-area">
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileUpload}
              disabled={isUploading}
              style={{ display: 'none' }}
            />
            <Upload size={48} />
            <p>{isUploading ? 'A carregar...' : 'Clique ou arraste o ficheiro PDF'}</p>
            <span className="file-hint">Apenas ficheiros PDF (máx. 5MB)</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default CVManager;