import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getAllPosts } from '../utils/posts';

const posts = getAllPosts();

export default function Blog() {
  const [activePost, setActivePost] = useState(null);

  if (activePost) {
    return (
      <article className="space-y-6">
        <button
          onClick={() => setActivePost(null)}
          className="text-sm text-blue-700 hover:underline cursor-pointer"
        >
          ← Back to all posts
        </button>

        <header className="space-y-2 border-b border-neutral-200 pb-4">
          <p className="text-sm text-neutral-500">{activePost.date}</p>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
            {activePost.title}
          </h1>
        </header>

        {/* Class prose tự động format tiêu đề, list, code, bảng, link... */}
        <div className="prose prose-neutral max-w-none prose-a:text-blue-700 prose-pre:bg-neutral-900 prose-pre:text-neutral-100">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {activePost.content}
          </ReactMarkdown>
        </div>
      </article>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Blog & Notes</h1>
      <div className="space-y-6">
        {posts.map((post) => (
          <div key={post.id} className="space-y-1">
            <p className="text-xs text-neutral-500">{post.date}</p>
            <button
              onClick={() => setActivePost(post)}
              className="text-lg font-semibold text-neutral-900 hover:text-blue-700 text-left cursor-pointer"
            >
              {post.title}
            </button>
            <p className="text-sm text-neutral-600">{post.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}