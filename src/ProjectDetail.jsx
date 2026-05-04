import { useParams, Link } from 'react-router-dom';

function ProjectDetail({ projects }) {
  const { id } = useParams();
  const project = projects.find(p => p.id == id);

  if (!project) return <div>Project not found</div>;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <img src={project.imageUrl} alt={project.title} style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '8px' }} />
      <h1>{project.title}</h1>
      <p>{project.description}</p>
      <Link to="/" style={{ display: 'inline-block', marginTop: '20px', padding: '10px 20px', background: 'blue', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>Back to Projects</Link>
    </div>
  );
}

export default ProjectDetail;