import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Blog.css";

type Post = {
  id: number;
  title: string;
  body: string;
};

const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/[^\p{L}\p{N}-]+/gu, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

export default function Blog() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data: Post[] = await res.json();
        setPosts(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div className="blog-loading">Загрузка…</div>;
  if (!posts.length) return <div className="blog-empty">Постов пока нет</div>;

  return (
    <section className="blog">
      <h1 className="blog__title">Блог</h1>

      <div className="blog__list">
        {posts.map((post) => {
          const slug = slugify(post.title);
          const preview =
            post.body.length > 120 ? post.body.slice(0, 120) + "…" : post.body;

          return (
            <Link
              key={post.id}
              to={`/blog/${slug}`}
              state={{ post }}
              className="blog-card"
            >
              <div className="blog-card__content">
                <h2 className="blog-card__title">{post.title}</h2>
                <p className="blog-card__excerpt">{preview}</p>
              </div>

              <div className="blog-card__cta">Читать →</div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}