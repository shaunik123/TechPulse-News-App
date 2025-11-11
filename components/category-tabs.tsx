"use client"

import { useState } from "react"

interface Category {
  id: string
  label: string
  icon: string
  domain: string
}

const CATEGORIES: Category[] = [
  { id: "ai", label: "AI", icon: "🧠", domain: "artificial intelligence OR machine learning" },
  { id: "cybersecurity", label: "Cybersecurity", icon: "🔒", domain: "cybersecurity OR hacking OR breach" },
  { id: "datascience", label: "Data Science", icon: "📊", domain: "data science OR analytics OR big data" },
  { id: "cloud", label: "Cloud & DevOps", icon: "☁️", domain: "cloud computing OR AWS OR Azure OR Kubernetes" },
  { id: "techpolicy", label: "Tech Policy", icon: "📰", domain: "tech regulation OR government policy" },
  { id: "general", label: "General Tech", icon: "💻", domain: "technology OR software OR innovation" },
]

export function CategoryTabs({ onCategoryChange }: { onCategoryChange: (category: string) => void }) {
  const [active, setActive] = useState("ai")

  const handleCategoryClick = (categoryId: string) => {
    setActive(categoryId)
    onCategoryChange(categoryId)
  }

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 px-4 sm:px-0 scrollbar-hide">
      {CATEGORIES.map((category) => (
        <button
          key={category.id}
          onClick={() => handleCategoryClick(category.id)}
          className={`whitespace-nowrap px-4 py-2 rounded-lg font-medium transition-all ${
            active === category.id
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground hover:bg-muted"
          }`}
          title={category.domain}
        >
          <span className="mr-2">{category.icon}</span>
          {category.label}
        </button>
      ))}
    </div>
  )
}
