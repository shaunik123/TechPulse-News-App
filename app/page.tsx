"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { CategoryTabs } from "@/components/category-tabs"
import { NewsFeed } from "@/components/news-feed"

export default function Home() {
  const [category, setCategory] = useState("ai")
  const [refreshTrigger, setRefreshTrigger] = useState<number | undefined>()

  return (
    <div className="min-h-screen bg-background">
      <Navbar onRefresh={() => setRefreshTrigger(Date.now())} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-2">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary">Your Daily Tech Pulse</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Stay updated with the latest news in AI, Cybersecurity, Data Science, Cloud, and more
            </p>
          </div>

          {/* Categories */}
          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <CategoryTabs onCategoryChange={setCategory} />
          </div>

          {/* Feed */}
          <NewsFeed category={category} refreshTrigger={refreshTrigger} />
        </div>
      </main>
    </div>
  )
}
