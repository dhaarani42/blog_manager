// JSX automatic runtime used; no React binding required here
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import CreatePost from './pages/CreatePost';
import BlogDetails from './pages/BlogDetails';
import './App.css';

export default function App() {
  return (
    <div className="app-root">
      <nav className="nav">
        <div className="nav-inner">
          <Link to="/" className="brand">Content Creator</Link>
          <div className="nav-links">
            <Link to="/create" className="btn-mini">New Post</Link>
          </div>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/edit/:id" element={<CreatePost />} />
          <Route path="/post/:id" element={<BlogDetails />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container">© {new Date().getFullYear()} Content Creator Blog Manager</div>
      </footer>
    </div>
  );
}

