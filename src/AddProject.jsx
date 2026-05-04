import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function AddProject({ addProject }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    addProject({ title, description, imageUrl });
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h1>Add New Project</h1>
      <form onSubmit={handleSubmit}>
        <label>Title:</label>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Project Title" required />
        <label>Description:</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Project Description" required />
        <label>Image URL:</label>
        <input value={imageUrl} onChange={e => setImageUrl(e.target.value)} placeholder="Image URL (optional)" />
        <button type="submit">Add Project</button>
      </form>
      <Link to="/" style={{ display: 'inline-block', marginTop: '20px', padding: '10px 20px', background: 'gray', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>Cancel</Link>
    </div>
  );
}

export default AddProject;