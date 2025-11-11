"use client"

import Link from "next/link"
import { Bookmark, Pause as Pulse, RefreshCw } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"
import { useState } from "react"

interface NavbarProps {
  onRefresh?: () => void
}

export function Navbar({ onRefresh }: NavbarProps) {
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = async () => {
    setIsRefreshing(true)
    if (onRefresh) onRefresh()
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  return (
    <nav className="sticky top-0 z-40 glass-card border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Pulse className="w-6 h-6 text-primary" />
            <h1 className="text-2xl font-bold text-primary">TechPulse</h1>
          </Link>
          <div className="flex items-center gap-4">
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="p-2 hover:bg-secondary rounded-lg transition-colors disabled:opacity-50"
              aria-label="Refresh news"
              title="Refresh news"
            >
              <RefreshCw className={`w-5 h-5 ${isRefreshing ? "animate-spin" : ""}`} />
            </button>
            <Link
              href="/bookmarks"
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-secondary transition-colors"
            >
              <Bookmark className="w-5 h-5" />
              <span className="text-sm font-medium hidden sm:inline">Bookmarks</span>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  )
}
