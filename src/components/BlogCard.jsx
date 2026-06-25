// JSX automatic runtime used; no React binding required here
import { Link } from 'react-router-dom';

export default function BlogCard({ post, onDelete }) {
  const preview = post.content?.length > 160 ? post.content.slice(0, 160) + '...' : post.content;
  const date = new Date(post.createdAt).toLocaleString();

  return (
    <article className="card" aria-labelledby={`title-${post.id}`}>
      <div className="card-head">
        <h3 className="card-title" id={`title-${post.id}`}>{post.title}</h3>
        <span className={`badge ${post.status === 'Published' ? 'published' : 'draft'}`} aria-hidden>{post.status}</span>
      </div>

      <p className="meta">{date}</p>
      <p className="preview">{preview}</p>

      <div className="card-actions">
        <Link to={`/post/${post.id}`} className="btn btn-secondary" aria-label={`View ${post.title}`}>View</Link>
        <Link to={`/edit/${post.id}`} className="btn btn-secondary" aria-label={`Edit ${post.title}`}>Edit</Link>
        <button className="btn btn-danger" onClick={() => onDelete && onDelete(post.id)} aria-label={`Delete ${post.title}`}>Delete</button>
      </div>
    </article>
  );
}
