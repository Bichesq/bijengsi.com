'use client'

import { LuPencil, LuPenLine } from 'react-icons/lu'

interface BlogPost {
  title: string
  excerpt: string
  date: string
  tags: string[]
  url?: string
}

const POSTS: BlogPost[] = [
  {
    title: 'Building a Multi-Portal LMS with Next.js and Payload CMS',
    excerpt:
      'How I architected the Cloud Heroes Africa learning ecosystem to support five distinct user types — students, volunteers, admins, donors, and instructors — from a single codebase.',
    date: '2026-06-10',
    tags: ['Next.js', 'EdTech', 'Payload CMS'],
  },
  {
    title: "LLM Engineering in Practice: What the Courses Don't Tell You",
    excerpt:
      'Practical lessons from integrating large language models into real production apps — prompt design, latency traps, cost management, and when to reach for an agent vs. a simple API call.',
    date: '2026-05-18',
    tags: ['LLM', 'AI', 'Engineering'],
  },
  {
    title: 'Why I Chose TypeScript Strict Mode from Day One',
    excerpt:
      "Strict TypeScript feels painful at first, but it catches bugs before they reach the browser. Here's how I enforce it across all my projects and the rules I never skip.",
    date: '2026-04-02',
    tags: ['TypeScript', 'Best Practices'],
  },
]

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return {
    month: d.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
    day:   String(d.getDate()),
    year:  String(d.getFullYear()),
  }
}

export default function BlogContent() {
  return (
    <>
      <div className="win-section-header">
        <LuPencil size={16} className="win-section-icon" />
        <span className="win-section-title">Writing</span>
      </div>

      {POSTS.length === 0 ? (
        <div className="blog-coming-soon">
          <div className="blog-coming-soon-icon">
            <LuPenLine size={36} strokeWidth={1} style={{ opacity: 0.4 }} />
          </div>
          <div className="blog-coming-soon-text">Coming soon</div>
          <div className="blog-coming-soon-sub">Articles on EdTech, TypeScript &amp; LLM engineering</div>
        </div>
      ) : (
        POSTS.map((post) => {
          const { month, day, year } = formatDate(post.date)
          return (
            <div
              key={post.title}
              className="blog-post"
              onClick={() => post.url && window.open(post.url, '_blank')}
              style={{ cursor: post.url ? 'pointer' : 'default' }}
            >
              <div className="blog-date-col">
                <div className="blog-date-month">{month}</div>
                <div className="blog-date-day">{day}</div>
                <div className="blog-date-year">{year}</div>
              </div>
              <div className="blog-divider" />
              <div className="blog-content">
                <div className="blog-title">{post.title}</div>
                <div className="blog-excerpt">{post.excerpt}</div>
                <div className="blog-tags">
                  {post.tags.map((tag) => (
                    <span key={tag} className="blog-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          )
        })
      )}
    </>
  )
}
