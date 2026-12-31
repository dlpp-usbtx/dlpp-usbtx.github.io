// Tự động import toàn bộ file .md dạng raw text
const postFiles = import.meta.glob('../posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return { data: {}, content: raw };
  }

  const frontmatterBlock = match[1];
  const content = match[2];
  const data = {};

  frontmatterBlock.split(/\r?\n/).forEach((line) => {
    const colonIndex = line.indexOf(':');
    if (colonIndex > -1) {
      const key = line.slice(0, colonIndex).trim();
      const value = line.slice(colonIndex + 1).trim();
      data[key] = value;
    }
  });

  return { data, content };
}

export function getAllPosts() {
  return Object.entries(postFiles)
    .map(([path, rawContent]) => {
      const slug = path.split('/').pop().replace(/\.md$/, '');
      const { data, content } = parseFrontmatter(rawContent);

      return {
        id: slug,
        title: data.title || slug,
        date: data.date || '',
        summary: data.summary || '',
        content,
      };
    })
    // Sắp xếp bài mới nhất lên đầu dựa theo ngày
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}