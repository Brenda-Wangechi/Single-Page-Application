import { Link } from 'react-router-dom';

function Home({ projects }) {
  return (
    <div>
      <h1>Construction Company Projects</h1>
      <Link to="/add" style={{ display: 'inline-block', marginBottom: '20px', padding: '10px 20px', background: 'blue', color: 'white', textDecoration: 'none' }}>Add New Project</Link>
      <div className="projects-grid">
        {projects.map(project => (
          <div key={project.id} className="project-card">
            <img src={project.imageUrl || 'https://picsum.photos/seed/construction/400/300'} alt={project.title} />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <Link to={`/project/${project.id}`}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;