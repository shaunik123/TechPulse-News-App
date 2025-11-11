"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import { NewsCard } from "@/components/news-card"
import { ArticleModal } from "@/components/article-modal"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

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

export default function BookmarksPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [saved, setSaved] = useState<Set<string>>(new Set())
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null)

  useEffect(() => {
    const savedArticles = localStorage.getItem("savedArticles")
    if (savedArticles) {
      const parsed = JSON.parse(savedArticles) as NewsArticle[]
      setArticles(parsed)
      setSaved(new Set(parsed.map((a) => a.url)))
    }
  }, [])

  const handleSave = (article: NewsArticle) => {
    const newSaved = new Set(saved)
    if (newSaved.has(article.url)) {
      newSaved.delete(article.url)
      setArticles((prev) => prev.filter((a) => a.url !== article.url))
    } else {
      newSaved.add(article.url)
      setArticles((prev) => [...prev, article])
    }
    setSaved(newSaved)

    const savedArticles = JSON.parse(localStorage.getItem("savedArticles") || "[]")
    if (newSaved.has(article.url)) {
      const exists = savedArticles.find((a: NewsArticle) => a.url === article.url)
      if (!exists) savedArticles.push(article)
    } else {
      const index = savedArticles.findIndex((a: NewsArticle) => a.url === article.url)
      if (index > -1) savedArticles.splice(index, 1)
    }
    localStorage.setItem("savedArticles", JSON.stringify(savedArticles))
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity w-fit">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Feed</span>
            </Link>
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl font-bold">Saved Articles</h1>
              <p className="text-muted-foreground">
                {articles.length} article{articles.length !== 1 ? "s" : ""} saved
              </p>
            </div>
          </div>

          {/* Articles Grid */}
          {articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <NewsCard
                  key={article.url}
                  article={article}
                  onSave={handleSave}
                  isSaved={saved.has(article.url)}
                  onReadMore={setSelectedArticle}
                />
              ))}
            </div>
          ) : (
            <div className="glass-card p-12 text-center">
              <p className="text-muted-foreground text-lg">No saved articles yet</p>
              <p className="text-sm text-muted-foreground mt-2">Save articles from the feed to view them here</p>
            </div>
          )}
        </div>
      </main>

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onSave={handleSave}
        isSaved={selectedArticle ? saved.has(selectedArticle.url) : false}
      />
    </div>
  )
}
