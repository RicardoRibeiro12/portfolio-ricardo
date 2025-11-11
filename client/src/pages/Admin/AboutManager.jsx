import { useState, useEffect } from 'react';
import { Save } from '@/components/icons';

const AboutManager = () => {
  const [aboutData, setAboutData] = useState({
    paragraph1: '',
    paragraph2: '',
    skills: []
  });
  const [skillInput, setSkillInput] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // TODO: Fetch from API
    setAboutData({
      paragraph1: "I'm a passionate Front-End Developer currently working at Namecheap with 2 years of experience building modern web applications.",
      paragraph2: "When I'm not coding, you can find me enjoying digital sports games like FIFA, Football Manager, and Cycling Manager.",
      skills: ['React', 'JavaScript', 'CSS3', 'HTML5', 'TypeScript', 'Responsive Design', 'Git', 'REST APIs']
    });
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    // TODO: Save to API
    setTimeout(() => {
      setIsSaving(false);
      alert('Alterações guardadas com sucesso!');
    }, 1000);
  };

  const addSkill = () => {
    if (skillInput.trim() && !aboutData.skills.includes(skillInput.trim())) {
      setAboutData({
        ...aboutData,
        skills: [...aboutData.skills, skillInput.trim()]
      });
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setAboutData({
      ...aboutData,
      skills: aboutData.skills.filter(s => s !== skillToRemove)
    });
  };

  return (
    <div>
      <h2 className="page-title">Editar About Me</h2>

      <div className="card">
        <form className="form">
          <div className="form-group">
            <label>Parágrafo 1</label>
            <textarea
              value={aboutData.paragraph1}
              onChange={(e) => setAboutData({...aboutData, paragraph1: e.target.value})}
              rows="4"
              placeholder="Primeira parte do About Me..."
            />
          </div>

          <div className="form-group">
            <label>Parágrafo 2</label>
            <textarea
              value={aboutData.paragraph2}
              onChange={(e) => setAboutData({...aboutData, paragraph2: e.target.value})}
              rows="4"
              placeholder="Segunda parte do About Me..."
            />
          </div>

          <div className="form-group">
            <label>Skills</label>
            <div className="skill-input-wrapper">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                placeholder="Adicionar skill..."
              />
              <button type="button" onClick={addSkill} className="btn btn-secondary">
                Adicionar
              </button>
            </div>
            
            <div className="skills-list">
              {aboutData.skills.map((skill, index) => (
                <span key={index} className="skill-item">
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="skill-remove"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="btn btn-primary"
          >
            <Save size={20} />
            {isSaving ? 'A guardar...' : 'Guardar Alterações'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AboutManager;