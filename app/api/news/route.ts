export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q") || "technology"

    const response = await fetch(
      `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&sortBy=publishedAt&language=en&pageSize=30&apiKey=08946e32c01f43999f304a60d2e8a8c6`,
      {
        headers: {
          "User-Agent": "TechPulse-NewsApp/1.0",
        },
      },
    )

    if (!response.ok) {
      return Response.json({ error: "Failed to fetch news", articles: [] }, { status: response.status })
    }

    const data = await response.json()

    const articlesWithImages = data.articles.filter(
      (article: any) => article.urlToImage && article.title && article.description,
    )

    return Response.json({
      ...data,
      articles: articlesWithImages,
    })
  } catch (error) {
    console.error("[v0] News API error:", error)
    return Response.json({ error: "Failed to fetch news", articles: [] }, { status: 500 })
  }
}
