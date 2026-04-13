import { useEffect, useState } from "react";
import { useUser } from "../context/UserContext";
import { getSavedArticles, saveArticles } from "../utils/articleHelpers";

interface ArticleData {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

export function Article() {
  const { currentUser, isLoggedIn } = useUser();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [articles, setArticles] = useState<ArticleData[]>([]);

  useEffect(() => {
    if (currentUser) {
      setArticles(getSavedArticles(currentUser.username));
    }
  }, [currentUser]);

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    if (!currentUser || !title.trim() || !content.trim()) {
      return;
    }

    const newArticle: ArticleData = {
      id: `${Date.now()}`,
      title: title.trim(),
      content: content.trim(),
      createdAt: new Date().toISOString(),
    };

    const nextArticles = [newArticle, ...articles];
    setArticles(nextArticles);
    saveArticles(currentUser.username, nextArticles);
    setTitle("");
    setContent("");
  };

  if (!isLoggedIn) {
    return (
      <main className="article-page">
        <div className="article-page__empty">
          <h1>Please log in to write and view articles.</h1>
        </div>
      </main>
    );
  }

  return (
    <main className="article-page">
      <section className="article-page__form-card">
        <h1>Write a New Article</h1>
        <form onSubmit={handleSave} className="article-form">
          <label className="form-field">
            <span className="form-field__label">Title</span>
            <input
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Enter article title"
              required
            />
          </label>

          <label className="form-field">
            <span className="form-field__label">Content</span>
            <textarea
              value={content}
              onChange={(event) => setContent(event.target.value)}
              placeholder="Write your article here..."
              rows={8}
              required
            />
          </label>

          <button
            className="article-form__submit"
            type="submit"
            disabled={!title.trim() || !content.trim()}
          >
            Save Article
          </button>
        </form>
      </section>

      <section className="article-page__list">
        <h2>Saved Articles</h2>
        {articles.length === 0 ? (
          <p>No articles saved yet. Start by writing one above.</p>
        ) : (
          <div className="article-list">
            {articles.map((article) => (
              <article key={article.id} className="article-card">
                <h3>{article.title}</h3>
                <p className="article-card__meta">
                  Published on {new Date(article.createdAt).toLocaleString()}
                </p>
                <p>{article.content}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
