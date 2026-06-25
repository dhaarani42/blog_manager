// JSX automatic runtime used; no React binding required here
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getPostById } from '../utils/storage';

export default function BlogDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = getPostById(id);

  if (!post) {
    return (
      <div className="page">
        <h2>Post not found</h2>
        <button className="btn" onClick={() => navigate(-1)}>Back</button>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="post-details">
        <div className="details-head">
          <h2>{post.title}</h2>
          <span className={`badge ${post.status === 'Published' ? 'published' : 'draft'}`}>{post.status}</span>
        </div>

        <p className="meta">{new Date(post.createdAt).toLocaleString()}</p>
        <div className="content">{post.content}</div>

        <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
          <Link to={`/edit/${post.id}`} className="btn btn-secondary">Edit</Link>
          <button className="btn" onClick={() => navigate(-1)}>Back</button>
        </div>
      </div>
    </div>
  );
}
