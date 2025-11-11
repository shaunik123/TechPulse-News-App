"use client"

import { useEffect, useState } from "react"
import { NewsCard } from "./news-card"
import { ArticleModal } from "./article-modal"

interface NewsArticle {
  id: string
  title: string
  description: string
  urlToImage: string
  source: { name: string }
  publishedAt: string
  url: string
  content?: string
}

interface NewsFeedProps {
  category: string
  refreshTrigger?: number
}

const QUERY_MAP: Record<string, string> = {
  ai: "artificial intelligence OR machine learning",
  cybersecurity: "cybersecurity OR hacking OR breach",
  datascience: "data science OR analytics OR big data",
  cloud: "cloud computing OR AWS OR Azure OR Kubernetes",
  techpolicy: "tech regulation OR government policy",
  general: "technology OR software OR innovation",
}

const REFRESH_INTERVAL = 30000 // 30 seconds

export function NewsFeed({ category, refreshTrigger }: NewsFeedProps) {
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState<Set<string>>(new Set())
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null)

  // Load saved articles from localStorage
  useEffect(() => {
    const savedArticles = localStorage.getItem("savedArticles")
    if (savedArticles) {
      const parsed = JSON.parse(savedArticles)
      setSaved(new Set(parsed.map((a: NewsArticle) => a.url)))
    }
  }, [])

  const fetchNews = async (isPolling = false) => {
    try {
      if (!isPolling) setLoading(true)
      setError(null)

      const query = QUERY_MAP[category] || "technology"
      const response = await fetch(`/api/news?q=${encodeURIComponent(query)}`)

      if (!response.ok) throw new Error("Failed to fetch news")

      const data = await response.json()

      if (data.error || !data.articles) {
        throw new Error(data.error || "No articles found")
      }

      // Transform and deduplicate
      const uniqueArticles = Array.from(
        new Map(
          data.articles.map((article: any) => [
            article.url,
            {
              id: article.url,
              title: article.title,
              description: article.description,
              urlToImage: article.urlToImage,
              source: article.source,
              publishedAt: article.publishedAt,
              url: article.url,
              content: article.content,
            } as NewsArticle,
          ]),
        ).values(),
      )

      setArticles((prevArticles) => {
        if (isPolling && prevArticles.length > 0) {
          // During polling, add new articles at the top and remove duplicates
          const newArticles = uniqueArticles.filter((article) => !prevArticles.some((prev) => prev.url === article.url))
          return [...newArticles, ...prevArticles].slice(0, 30) // Keep max 30 articles in feed
        }
        return uniqueArticles
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load news")
      // Fallback mock data only on initial load
      if (!isPolling) {
        setArticles(generateMockArticles())
      }
    } finally {
      setLoading(false)
    }
  }

  // Initial fetch on mount and category change
  useEffect(() => {
    fetchNews(false)
  }, [category])

  useEffect(() => {
    const interval = setInterval(() => {
      fetchNews(true)
    }, REFRESH_INTERVAL)

    return () => clearInterval(interval)
  }, [category])

  useEffect(() => {
    if (refreshTrigger !== undefined) {
      fetchNews(false)
    }
  }, [refreshTrigger])

  const handleSave = (article: NewsArticle) => {
    const newSaved = new Set(saved)
    if (newSaved.has(article.url)) {
      newSaved.delete(article.url)
    } else {
      newSaved.add(article.url)
    }
    setSaved(newSaved)

    const savedArticles = JSON.parse(localStorage.getItem("savedArticles") || "[]")
    if (newSaved.has(article.url)) {
      savedArticles.push(article)
    } else {
      const index = savedArticles.findIndex((a: NewsArticle) => a.url === article.url)
      if (index > -1) savedArticles.splice(index, 1)
    }
    localStorage.setItem("savedArticles", JSON.stringify(savedArticles))
  }

  return (
    <>
      <div className="space-y-6">
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="glass-card h-96 animate-pulse" />
            ))}
          </div>
        )}

        {error && (
          <div className="p-4 bg-destructive/10 border border-destructive rounded-lg text-destructive">{error}</div>
        )}

        {!loading && articles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <NewsCard
                key={article.id}
                article={article}
                onSave={handleSave}
                isSaved={saved.has(article.url)}
                onReadMore={setSelectedArticle}
              />
            ))}
          </div>
        )}

        {!loading && articles.length === 0 && !error && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No articles found</p>
          </div>
        )}
      </div>

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onSave={handleSave}
        isSaved={selectedArticle ? saved.has(selectedArticle.url) : false}
      />
    </>
  )
}

// Mock data generator for fallback
function generateMockArticles(): NewsArticle[] {
  const titles = [
    "AI Revolutionizes Healthcare Diagnostics",
    "New Cybersecurity Threat Targets Financial Institutions",
    "Data Science Trends to Watch in 2025",
    "Cloud Infrastructure Optimization Guide",
    "Tech Policy Updates from Government",
    "Breakthrough in Quantum Computing",
  ]

  return titles.map((title, i) => ({
    id: String(i),
    title,
    description: "Latest developments in the tech industry...",
    urlToImage: `/placeholder.svg?height=300&width=400&query=${encodeURIComponent(title)}`,
    source: { name: "TechNews Today" },
    publishedAt: new Date(Date.now() - i * 3600000).toISOString(),
    url: "#",
    content: "Full article content would appear here...",
  }))
}
