"use client"

import { Heart, Share2, ExternalLink } from "lucide-react"
import { useState } from "react"
import { formatDistanceToNow } from "date-fns"

interface NewsArticle {
  id: string
  title: string
  description: string
  urlToImage: string
  source: { name: string }
  publishedAt: string
  url: string
}

interface NewsCardProps {
  article: NewsArticle
  onSave: (article: NewsArticle) => void
  isSaved: boolean
  onReadMore: (article: NewsArticle) => void
}

export function NewsCard({ article, onSave, isSaved, onReadMore }: NewsCardProps) {
  const [imageError, setImageError] = useState(false)

  const getFallbackImage = () => {
    const queries = ["technology", "digital innovation", "tech industry", "computer science", "software development"]
    const randomQuery = queries[Math.floor(Math.random() * queries.length)]
    return `/placeholder.svg?height=300&width=400&query=${encodeURIComponent(randomQuery)}`
  }

  const imageUrl = article.urlToImage && !imageError ? article.urlToImage : getFallbackImage()

  return (
    <div className="glass-card overflow-hidden hover:shadow-lg transition-shadow">
      {/* Image */}
      <div className="relative w-full h-48 bg-muted overflow-hidden">
        <img
          src={imageUrl || "/placeholder.svg"}
          alt={article.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          onError={() => setImageError(true)}
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <h3 className="font-bold text-lg line-clamp-2 hover:text-primary transition-colors cursor-pointer">
          {article.title}
        </h3>

        <p className="text-sm text-muted-foreground line-clamp-2">{article.description}</p>

        {/* Meta */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="space-y-1">
            <p className="font-medium text-primary">{article.source.name}</p>
            <p>{formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true })}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-3 border-t border-border/50">
          <button
            onClick={() => onReadMore(article)}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity font-medium text-sm"
          >
            <ExternalLink className="w-4 h-4" />
            Read More
          </button>
          <button
            onClick={() => onSave(article)}
            className={`p-2 rounded-md transition-colors ${
              isSaved
                ? "bg-destructive text-destructive-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-muted"
            }`}
            aria-label={isSaved ? "Remove from bookmarks" : "Save to bookmarks"}
          >
            <Heart className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
          </button>
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: article.title,
                  text: article.description,
                  url: article.url,
                })
              } else {
                navigator.clipboard.writeText(article.url)
              }
            }}
            className="p-2 rounded-md bg-secondary text-secondary-foreground hover:bg-muted transition-colors"
            aria-label="Share article"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
