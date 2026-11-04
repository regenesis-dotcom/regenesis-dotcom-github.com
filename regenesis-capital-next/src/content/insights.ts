// Placeholder content — sample entries that exercise the insight templates.

export type Insight = {
  slug: string
  category: "Perspective" | "Outlook" | "Note"
  title: string
  date: string
  readingTime: string
  excerpt: string
  body: string[]
}

const body = [
  "This paragraph stands in for the opening of an article. It sets out the question the piece answers and why it matters to the firm's investors now.",
  "The second paragraph carries the argument: the evidence, the mechanism, and what it implies for how capital should be positioned across the structure.",
  "The closing paragraph states the conclusion plainly and what the firm is doing about it. Replace all three with the real text.",
]

export const insights: Insight[] = [
  {
    slug: "longevity-as-an-asset-class",
    category: "Perspective",
    title: "Longevity as an asset class",
    date: "October 2026",
    readingTime: "8 min",
    excerpt: "Sample perspective. Why extending healthy lifespan is becoming an investable category of its own.",
    body,
  },
  {
    slug: "outlook-2027",
    category: "Outlook",
    title: "2027 outlook: capital formation in a higher-rate regime",
    date: "September 2026",
    readingTime: "12 min",
    excerpt: "Sample outlook. How the cost of capital reshapes where risk is best held in a company's structure.",
    body,
  },
  {
    slug: "seniority-and-patience",
    category: "Note",
    title: "Seniority and patience",
    date: "August 2026",
    readingTime: "5 min",
    excerpt: "Sample note. Matching the duration of capital to the claim it holds.",
    body,
  },
]

export function getInsight(slug: string) {
  return insights.find((i) => i.slug === slug)
}
