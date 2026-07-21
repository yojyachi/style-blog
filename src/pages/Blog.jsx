import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import posts from '../data/posts'
import BlogCard from '../components/BlogCard'

const categories = ['All', ...new Set(posts.map((post) => post.category))]

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'All') return posts
    return posts.filter((post) => post.category === activeCategory)
  }, [activeCategory])

  return (
    <main className="container section-space">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Archive</p>
          <h1>Journal entries</h1>
        </div>
      </div>

      <div className="filter-bar">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={activeCategory === category ? 'filter-chip active' : 'filter-chip'}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {filteredPosts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>

      <div className="pagination">
        <Link to="/" className="text-link">
          Back to home
        </Link>
      </div>
    </main>
  )
}

export default Blog
