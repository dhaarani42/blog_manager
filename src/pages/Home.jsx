import { useState } from 'react';
import { Link } from 'react-router-dom';
import BlogCard from '../components/BlogCard';
import SearchBar from '../components/SearchBar';
import { getPosts, deletePost } from '../utils/storage';

export default function Home() {
  const [query, setQuery] = useState('');
  const [, setRefresh] = useState(0);

  const posts = getPosts();

  function refreshPosts() {
    setRefresh((prev) => prev + 1);
  }

  function handleDelete(id) {
    if (!confirm('Delete this post?')) return;
    deletePost(id);
    refreshPosts();
  }

  const filtered = posts.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="page home">
      <div className="page-head">
        <h1>Content Creator Blog Manager</h1>
        <div className="controls">
          <SearchBar value={query} onChange={setQuery} />
          <Link to="/create" className="btn btn-primary">Create New Post</Link>
        </div>
      </div>

      <section className="stats">
        <div className="stat-card">
          <div className="label">Total Posts</div>
          <div className="value">{posts.length}</div>
        </div>
        <div className="stat-card">
          <div className="label">Draft Posts</div>
          <div className="value">{posts.filter(p => p.status === 'Draft').length}</div>
        </div>
        <div className="stat-card">
          <div className="label">Published Posts</div>
          <div className="value">{posts.filter(p => p.status === 'Published').length}</div>
        </div>
      </section>

      {posts.length === 0 ? (
        <div className="empty-state">
          <h3>No posts yet</h3>
          <p>Create your first post to see it appear here. Drafts are saved locally in your browser.</p>
          <Link to="/create" className="btn btn-primary">Create your first post</Link>
        </div>
      ) : (
        <section className="grid">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <h3>No results</h3>
              <p>Try another search or create a new post.</p>
            </div>
          ) : (
            filtered.map((post) => (
              <BlogCard key={post.id} post={post} onDelete={handleDelete} />
            ))
          )}
        </section>
      )}
    </div>
  );
}
