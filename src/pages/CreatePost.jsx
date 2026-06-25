import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createPost, getPostById, updatePost } from '../utils/storage';

export default function CreatePost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEdit = Boolean(id);
  const currentPost = isEdit ? getPostById(id) : null;

  const [title, setTitle] = useState(currentPost?.title ?? '');
  const [content, setContent] = useState(currentPost?.content ?? '');
  const [status, setStatus] = useState(currentPost?.status ?? 'Draft');
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!title.trim()) e.title = 'Title is required.';
    if (!content.trim()) e.content = 'Content is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSave(e) {
    e.preventDefault();
    if (!validate()) return;
    if (isEdit) {
      updatePost(id, { title, content, status });
    } else {
      createPost({ title, content, status });
    }
    navigate('/');
  }

  return (
    <div className="page form-page">
      <h2>{isEdit ? 'Edit Post' : 'Create Post'}</h2>
      <form onSubmit={handleSave} className="post-form" noValidate>
        <div className="form-row">
          <input
            id="title"
            type="text"
            placeholder=" "
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            aria-invalid={!!errors.title}
            aria-describedby={errors.title ? 'title-error' : undefined}
          />
          <label htmlFor="title" className="floating">Title</label>
          {errors.title && <div id="title-error" className="error">{errors.title}</div>}
        </div>

        <div className="form-row">
          <textarea
            id="content"
            placeholder=" "
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={10}
            aria-invalid={!!errors.content}
            aria-describedby={errors.content ? 'content-error' : undefined}
          />
          <label htmlFor="content" className="floating">Content</label>
          {errors.content && <div id="content-error" className="error">{errors.content}</div>}
        </div>

        <div className="form-row">
          <select id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>Draft</option>
            <option>Published</option>
          </select>
          <label htmlFor="status" className="floating">Status</label>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">Save</button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
