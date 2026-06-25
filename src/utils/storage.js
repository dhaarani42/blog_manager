// Utility for managing posts in localStorage
const STORAGE_KEY = 'content_creator_posts_v1';

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export function getPosts() {
  const raw = localStorage.getItem(STORAGE_KEY);
  try {
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Failed to parse posts from localStorage', e);
    return [];
  }
}

export function savePosts(posts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

export function getPostById(id) {
  return getPosts().find((post) => post.id === id);
}

export function createPost({ title, content, status }) {
  const posts = getPosts();
  const post = {
    id: generateId(),
    title,
    content,
    status,
    createdAt: new Date().toISOString(),
  };
  posts.unshift(post);
  savePosts(posts);
  return post;
}

export function updatePost(id, updates) {
  const posts = getPosts().map((p) => (p.id === id ? { ...p, ...updates } : p));
  savePosts(posts);
}

export function deletePost(id) {
  const posts = getPosts().filter((p) => p.id !== id);
  savePosts(posts);
}

export function createSampleData() {
  if (getPosts().length > 0) return;

  const sample = [
    {
      id: generateId(),
      title: 'Getting started with freelance blogging',
      content:
        'This post walks through setting up a freelance blogging workflow: finding clients, drafting efficiently, and publishing on a schedule. Use templates and batch work to stay productive.',
      status: 'Published',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    },
    {
      id: generateId(),
      title: 'Draft: Monetization strategies',
      content:
        'Explore affiliate links, sponsored posts, and digital products. This draft outlines the pros and cons of each approach and includes a sample outreach template for sponsors.',
      status: 'Draft',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    },
  ];
  savePosts([...getPosts(), ...sample]);
}

export default {
  getPosts,
  savePosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  createSampleData,
};
