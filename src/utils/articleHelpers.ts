export interface ArticleData {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

const getArticleKey = (username: string) => `articles_${username}`;

export function getSavedArticles(username: string): ArticleData[] {
  const rawValue = localStorage.getItem(getArticleKey(username));
  if (!rawValue) {
    return [];
  }

  try {
    const parsed = JSON.parse(rawValue);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
    console.log('problem with the articel array');
    
  }

  return [];
}

export function saveArticles(username: string, articles: ArticleData[]) {
  localStorage.setItem(getArticleKey(username), JSON.stringify(articles));
}
