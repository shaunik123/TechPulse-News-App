"use client"

import { X, Share2, Heart, ExternalLink } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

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

interface ArticleModalProps {
  article: NewsArticle | null
  onClose: () => void
  onSave: (article: NewsArticle) => void
  isSaved: boolean
}

export function ArticleModal({ article, onClose, onSave, isSaved }: ArticleModalProps) {
  if (!article) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center">
      <div className="w-full max-w-2xl max-h-[90vh] bg-card rounded-t-lg sm:rounded-lg overflow-y-auto glass-card border">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="sticky top-0 right-0 p-2 bg-secondary hover:bg-muted transition-colors rounded-bl-lg z-10"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image */}
        <div className="relative w-full h-64 sm:h-80 bg-muted overflow-hidden">
          {article.urlToImage && (
            <img
              src={article.urlToImage || "/placeholder.svg"}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold">{article.title}</h1>
            <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
              <span className="font-medium text-primary">{article.source.name}</span>
              <span>{formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true })}</span>
            </div>
          </div>

          <div className="prose prose-invert max-w-none">
            <p className="text-foreground/90 whitespace-pre-wrap">{article.description || article.content}</p>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-4 border-t border-border/50">
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity font-medium"
            >
              <ExternalLink className="w-4 h-4" />
              Visit Original
            </a>
            <button
              onClick={() => onSave(article)}
              className={`px-4 py-3 rounded-md transition-colors ${
                isSaved
                  ? "bg-destructive text-destructive-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-muted"
              }`}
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
              className="px-4 py-3 bg-secondary text-secondary-foreground hover:bg-muted rounded-md transition-colors"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
