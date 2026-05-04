import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import AddProject from './AddProject';
import ProjectDetail from './ProjectDetail';
import './App.css';

function App() {
  const constructionTitles = [
    'Residential Building Complex',
    'Highway Expansion Project',
    'Commercial Office Tower',
    'Bridge Construction',
    'Urban Development Site'
  ];

  const constructionDescriptions = [
    'A modern residential building project with quality materials and thoughtful design.',
    'Major highway expansion project to improve traffic flow, reduce congestion, and enhance safety with new lanes, bridges, and modern infrastructure.',
    'A high-rise commercial tower built for modern businesses in the city center.',
    'Bridge construction project connecting communities with state-of-the-art engineering, safety features, and sustainable materials.',
    'A mixed-use urban development site with offices, retail, and green space.'
  ];

  const constructionImages = [
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop'
  ];

  const defaultProjects = constructionTitles.map((title, index) => ({
    id: index + 1,
    title,
    description: constructionDescriptions[index],
    imageUrl: constructionImages[index]
  }));

  const [projects, setProjects] = useState(defaultProjects);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .then(res => res.json())
      .then(data => {
        if (!Array.isArray(data)) return;
        setProjects(data.map((p, index) => ({
          id: p.id,
          title: constructionTitles[index] || p.title,
          description: constructionDescriptions[index] || p.body,
          imageUrl: constructionImages[index]
        })));
      })
      .catch(() => {
        // keep the default construction project data if fetching fails
      });
  }, []);

  const addProject = (newProject) => {
    setProjects([...projects, { ...newProject, id: Date.now(), imageUrl: newProject.imageUrl || 'https://picsum.photos/seed/construction/400/300' }]);
  };

  return (
    <BrowserRouter>
      <div className="app">
        <header>
          <h1>Construction Company Showcase</h1>
          <nav>
            <Link to="/">Home</Link> | <Link to="/add">Add Project</Link>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Home projects={projects} />} />
            <Route path="/add" element={<AddProject addProject={addProject} />} />
            <Route path="/project/:id" element={<ProjectDetail projects={projects} />} />
            <Route path="*" element={<Home projects={projects} />} />
          </Routes>
        </main>
        <footer>
          <p>&copy; 2026 Construction Company. All rights reserved.</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
