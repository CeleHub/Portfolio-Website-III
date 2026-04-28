import fs from 'fs';
import path from 'path';
import BackgroundGlow from './components/BackgroundGlow';

export const dynamic = 'force-dynamic'; // Ensure we get fresh data

export default async function Home() {
  const dataFilePath = path.join(process.cwd(), 'data.json');
  let data = { profile: {}, skills: [], projects: [] };
  
  try {
    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    data = JSON.parse(fileContents);
  } catch (error) {
    console.error('Error reading data:', error);
  }

  const { profile, skills, projects } = data;

  return (
    <main>
      <BackgroundGlow />
      
      {/* Navigation */}
      <nav style={{ padding: '2rem 0', position: 'fixed', top: 0, width: '100%', zIndex: 100, background: 'rgba(5,5,5,0.8)', backdropFilter: 'blur(10px)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{profile.name?.split(' ')[0] || 'Portfolio'}.</h2>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="#about" style={{ fontWeight: 500, transition: 'color 0.3s' }}>About</a>
            <a href="#skills" style={{ fontWeight: 500, transition: 'color 0.3s' }}>Skills</a>
            <a href="#projects" style={{ fontWeight: 500, transition: 'color 0.3s' }}>Projects</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '80px' }}>
        <div className="container" style={{ textAlign: 'center', zIndex: 1 }}>
          <h1 style={{ fontSize: '5rem', lineHeight: 1.1, marginBottom: '1rem', fontWeight: 800 }}>
            Hi, I'm <br />
            <span className="text-gradient">{profile.name}</span>
          </h1>
          <h2 style={{ fontSize: '2rem', color: 'var(--text-secondary)', marginBottom: '2rem', fontWeight: 300 }}>
            {profile.title}
          </h2>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '3rem' }}>
            <a href="#projects" className="btn btn-primary">View Projects</a>
            {profile.resumeLink && (
              <a href={profile.resumeLink} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">Resume</a>
            )}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={{ padding: '8rem 0' }}>
        <div className="container">
          <h2 style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center' }}>About <span className="text-gradient">Me</span></h2>
          <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', fontSize: '1.2rem', lineHeight: 1.8 }}>
            <p>{profile.about}</p>
            <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
              {profile.email && <a href={`mailto:${profile.email}`} className="text-gradient" style={{fontWeight: 'bold'}}>Email</a>}
              {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer" style={{color: 'white', fontWeight: 'bold'}}>GitHub</a>}
              {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" style={{color: '#00f2fe', fontWeight: 'bold'}}>LinkedIn</a>}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" style={{ padding: '8rem 0' }}>
        <div className="container">
          <h2 style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center' }}>My <span className="text-gradient">Skills</span></h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '2rem' }}>
            {skills.map((skill) => (
              <div key={skill.id} className="glass-panel" style={{ textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{skill.name}</h3>
                <span style={{ color: 'var(--accent-cyan)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{skill.level}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" style={{ padding: '8rem 0', marginBottom: '4rem' }}>
        <div className="container">
          <h2 style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center' }}>Featured <span className="text-gradient">Projects</span></h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
            {projects.map((project) => {
              const imageList = project.images ? project.images.split(',').map(s => s.trim()).filter(Boolean) : [];
              const mainImage = imageList.length > 0 ? imageList[0] : null;
              const otherImages = imageList.slice(1);
              
              return (
                <div key={project.id} className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
                  {mainImage && (
                    <div style={{ marginBottom: '1.5rem', borderRadius: '12px', overflow: 'hidden' }}>
                      <img src={mainImage} alt={project.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                      {otherImages.length > 0 && (
                        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', overflowX: 'auto' }}>
                          {otherImages.map((img, idx) => (
                            <img key={idx} src={img} alt={`${project.title} thumbnail`} style={{ width: '60px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                  <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{project.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', flexGrow: 1 }}>{project.description}</p>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ textAlign: 'center' }}>View Project</a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer style={{ padding: '3rem 0', textAlign: 'center', borderTop: '1px solid var(--glass-border)' }}>
        <p style={{ color: 'var(--text-secondary)' }}>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </footer>
    </main>
  );
}
