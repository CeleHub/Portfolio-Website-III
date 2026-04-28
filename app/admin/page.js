'use client';

import { useState, useEffect } from 'react';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [data, setData] = useState({ profile: {}, skills: [], projects: [] });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchData();

    // Poll every minute to enforce the 10-minute timeout automatically
    const interval = setInterval(() => {
      if (isAuthenticated) {
        fetchData();
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [isAuthenticated]);

  const fetchData = async () => {
    try {
      const res = await fetch('/api/data', { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        setData(json);
        setIsAuthenticated(true);
      } else if (res.status === 401) {
        setIsAuthenticated(false);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        setIsAuthenticated(true);
        fetchData();
      } else {
        alert('Invalid password');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        alert('Saved successfully!');
      } else if (res.status === 401) {
        setIsAuthenticated(false);
        alert('Session expired. Please log in again.');
      } else {
        alert('Failed to save');
      }
    } catch (e) {
      console.error(e);
      alert('Error saving data');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth', { method: 'DELETE' });
      setIsAuthenticated(false);
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpload = async (e, projectId) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('files', files[i]);
    }

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        const json = await res.json();
        const project = data.projects.find(p => p.id === projectId);
        const currentImages = project.images ? project.images.split(',').map(s => s.trim()).filter(Boolean) : [];
        const newImagesString = [...currentImages, ...json.urls].join(', ');
        handleUpdateProject(projectId, 'images', newImagesString);
        alert('Images uploaded successfully!');
      } else if (res.status === 401) {
        setIsAuthenticated(false);
        alert('Session expired. Please log in again.');
      } else {
        alert('Upload failed.');
      }
    } catch (err) {
      console.error(err);
      alert('Error uploading images');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, profile: { ...data.profile, [name]: value } });
  };

  const handleAddSkill = () => {
    const newSkill = { id: Date.now().toString(), name: 'New Skill', level: 'Beginner' };
    setData({ ...data, skills: [...data.skills, newSkill] });
  };

  const handleUpdateSkill = (id, field, value) => {
    const updated = data.skills.map(s => s.id === id ? { ...s, [field]: value } : s);
    setData({ ...data, skills: updated });
  };

  const handleDeleteSkill = (id) => {
    setData({ ...data, skills: data.skills.filter(s => s.id !== id) });
  };

  const handleAddProject = () => {
    const newProject = { id: Date.now().toString(), title: 'New Project', description: '', link: '#', images: '' };
    setData({ ...data, projects: [...data.projects, newProject] });
  };

  const handleUpdateProject = (id, field, value) => {
    const updated = data.projects.map(p => p.id === id ? { ...p, [field]: value } : p);
    setData({ ...data, projects: updated });
  };

  const handleDeleteProject = (id) => {
    setData({ ...data, projects: data.projects.filter(p => p.id !== id) });
  };

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading...</div>;

  if (!isAuthenticated) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div className="glass-panel" style={{ width: '400px', textAlign: 'center' }}>
          <h2 style={{ marginBottom: '2rem' }}>Admin Login</h2>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              className="input-field"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Login</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <h2>Admin <span className="text-gradient">Dashboard</span></h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <a href="/" className="btn btn-secondary">View Site</a>
          <button onClick={handleSave} className="btn btn-primary">{saving ? 'Saving...' : 'Save All Changes'}</button>
          <button onClick={handleLogout} className="btn btn-secondary" style={{ borderColor: 'var(--accent-magenta)', color: 'var(--accent-magenta)' }}>Logout</button>
        </div>
      </div>

      {/* Profile Editor */}
      <div className="glass-panel" style={{ marginBottom: '3rem' }}>
        <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent-cyan)' }}>Profile Information</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label>Full Name</label>
            <input className="input-field" name="name" value={data.profile?.name || ''} onChange={handleProfileChange} />
          </div>
          <div>
            <label>Job Title</label>
            <input className="input-field" name="title" value={data.profile?.title || ''} onChange={handleProfileChange} />
          </div>
          <div style={{ gridColumn: 'span 2' }}>
            <label>About Me</label>
            <textarea className="input-field" name="about" value={data.profile?.about || ''} onChange={handleProfileChange} />
          </div>
          <div>
            <label>Email</label>
            <input className="input-field" name="email" value={data.profile?.email || ''} onChange={handleProfileChange} />
          </div>
          <div>
            <label>Resume Link</label>
            <input className="input-field" name="resumeLink" value={data.profile?.resumeLink || ''} onChange={handleProfileChange} />
          </div>
          <div>
            <label>GitHub Profile</label>
            <input className="input-field" name="github" value={data.profile?.github || ''} onChange={handleProfileChange} />
          </div>
          <div>
            <label>LinkedIn Profile</label>
            <input className="input-field" name="linkedin" value={data.profile?.linkedin || ''} onChange={handleProfileChange} />
          </div>
        </div>
      </div>

      {/* Skills Editor */}
      <div className="glass-panel" style={{ marginBottom: '3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'var(--accent-cyan)' }}>Skills</h3>
          <button onClick={handleAddSkill} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>+ Add Skill</button>
        </div>
        {data.skills?.map(skill => (
          <div key={skill.id} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'center' }}>
            <input className="input-field" style={{ margin: 0 }} value={skill.name} onChange={(e) => handleUpdateSkill(skill.id, 'name', e.target.value)} placeholder="Skill Name" />
            <input className="input-field" style={{ margin: 0 }} value={skill.level} onChange={(e) => handleUpdateSkill(skill.id, 'level', e.target.value)} placeholder="Level (e.g. Expert)" />
            <button onClick={() => handleDeleteSkill(skill.id)} className="btn btn-secondary" style={{ padding: '0.8rem', color: 'var(--accent-magenta)', borderColor: 'var(--accent-magenta)' }}>X</button>
          </div>
        ))}
      </div>

      {/* Projects Editor */}
      <div className="glass-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'var(--accent-cyan)' }}>Projects</h3>
          <button onClick={handleAddProject} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>+ Add Project</button>
        </div>
        {data.projects?.map(project => (
          <div key={project.id} style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', marginBottom: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label>Project Title</label>
                <input className="input-field" style={{ margin: 0 }} value={project.title} onChange={(e) => handleUpdateProject(project.id, 'title', e.target.value)} />
              </div>
              <div>
                <label>Project Link</label>
                <input className="input-field" style={{ margin: 0 }} value={project.link} onChange={(e) => handleUpdateProject(project.id, 'link', e.target.value)} />
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.5rem' }}>
                  <span>Images (Comma-separated URLs)</span>
                  <label className="btn btn-secondary" style={{ padding: '0.3rem 0.8rem', fontSize: '0.8rem', cursor: 'pointer', margin: 0 }}>
                    {uploading ? 'Uploading...' : 'Upload Image(s)'}
                    <input type="file" multiple accept="image/*" style={{ display: 'none' }} onChange={(e) => handleUpload(e, project.id)} />
                  </label>
                </label>
                <input className="input-field" style={{ margin: 0 }} value={project.images || ''} onChange={(e) => handleUpdateProject(project.id, 'images', e.target.value)} placeholder="https://example.com/img1.png, /uploads/my-image.png" />
                
                {/* Images Preview & Remove */}
                {project.images && (
                  <div style={{ display: 'flex', gap: '0.8rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                    {project.images.split(',').map(s => s.trim()).filter(Boolean).map((imgUrl, idx) => (
                      <div key={idx} style={{ position: 'relative', width: '80px', height: '60px' }}>
                        <img src={imgUrl} alt={`Preview ${idx}`} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '6px', border: '1px solid var(--glass-border)' }} />
                        <button 
                          onClick={async (e) => {
                            e.preventDefault();
                            
                            // Check if it's a locally uploaded file and delete it from the server
                            if (imgUrl.startsWith('/uploads/')) {
                              try {
                                await fetch('/api/upload', {
                                  method: 'DELETE',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({ url: imgUrl })
                                });
                              } catch (err) {
                                console.error('Failed to delete physical file', err);
                              }
                            }

                            const urls = project.images.split(',').map(s => s.trim()).filter(Boolean);
                            urls.splice(idx, 1);
                            handleUpdateProject(project.id, 'images', urls.join(', '));
                          }}
                          style={{
                            position: 'absolute', top: '-8px', right: '-8px', background: 'var(--accent-magenta)', color: 'white', 
                            border: 'none', borderRadius: '50%', width: '22px', height: '22px', cursor: 'pointer', fontSize: '12px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.5)'
                          }}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <label>Description</label>
            <textarea className="input-field" style={{ minHeight: '80px', marginBottom: '1rem' }} value={project.description} onChange={(e) => handleUpdateProject(project.id, 'description', e.target.value)} />
            <button onClick={() => handleDeleteProject(project.id)} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', color: 'var(--accent-magenta)', borderColor: 'var(--accent-magenta)', fontSize: '0.9rem' }}>Delete Project</button>
          </div>
        ))}
      </div>
    </div>
  );
}
