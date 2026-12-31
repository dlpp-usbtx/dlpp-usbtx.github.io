import { useState } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data/content';
import { getAllPosts } from '../utils/posts';

export default function Home() {
  const recentPosts = getAllPosts().slice(0, 3);
  const [imgError, setImgError] = useState(false);

  return (
    <div className="space-y-14">
      {/* Intro Section - Bố cục giống andrewng.org */}
      <section className="flex flex-col md:flex-row gap-10 md:gap-12 items-start">
        {/* Bên trái: Avatar vuông bo góc nhẹ */}
        {!imgError && profile.avatar ? (
          <img
            src={profile.avatar}
            alt={profile.name}
            onError={() => setImgError(true)}
            className="w-48 h-48 md:w-56 md:h-56 rounded-md object-cover shrink-0 bg-neutral-100"
          />
        ) : (
          <div className="w-48 h-48 md:w-56 md:h-56 rounded-md bg-neutral-100 border border-neutral-200 shrink-0 flex items-center justify-center text-3xl font-serif text-neutral-400">
            PD
          </div>
        )}

        {/* Bên phải: Tên serif lớn + Bio */}
        <div className="flex-1 space-y-5">
          <h1 className="text-4xl md:text-5xl font-serif font-normal tracking-tight text-neutral-900">
            {profile.name}
          </h1>
          <div className="space-y-4 text-base md:text-[17px] text-neutral-700 leading-relaxed">
            <p>{profile.bio}</p>
            <p className="text-neutral-600">{profile.role}</p>
          </div>
        </div>
      </section>

      {/* Recent Writing - Đọc trực tiếp từ src/posts/*.md */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-2">
          <h2 className="text-xl font-serif font-normal text-neutral-900">
            Recent Writing
          </h2>
          <Link
            to="/writing"
            className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            View all →
          </Link>
        </div>

        {recentPosts.length === 0 ? (
          <p className="text-sm text-neutral-500 italic">
            Chưa có bài viết nào. Thêm file <code>.md</code> vào thư mục{' '}
            <code>src/posts/</code> để hiển thị ở đây.
          </p>
        ) : (
          <ul className="space-y-3">
            {recentPosts.map((post) => (
              <li
                key={post.id}
                className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5"
              >
                <span className="text-sm text-neutral-500 w-24 shrink-0">
                  {post.date}
                </span>
                <Link
                  to="/writing"
                  className="text-base md:text-[17px] text-neutral-800 hover:opacity-60 transition-opacity"
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}