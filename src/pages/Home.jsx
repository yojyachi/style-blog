import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import posts from '../data/posts'
import FeaturedPost from '../components/FeaturedPost'
import BlogCard from '../components/BlogCard'
import Newsletter from '../components/Newsletter'
import Loader from '../components/Loader'

const Home = () => {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 320)
    return () => window.clearTimeout(timer)
  }, [])

  const filteredPosts = useMemo(() => {
    const search = query.trim().toLowerCase()
    if (!search) return posts
    return posts.filter((post) =>
      [post.title, post.category, post.excerpt, post.author].join(' ').toLowerCase().includes(search),
    )
  }, [query])

  const featuredPost = posts.find((post) => post.featured) ?? posts[0]
  const latestPosts = posts.slice(0, 4)
  const trendingPosts = posts.filter((post) => post.trending).slice(0, 3)

  return (
    <main>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Fictional streetwear journal</p>
            <h1>Quiet lines. Loud attitude.</h1>
            <p className="hero-text">
              AUREL is an original fashion label exploring the collision of skate culture, Japanese streetwear, and modern minimalism.
            </p>
            <div className="hero-actions">
              <Link to="/blog" className="button-primary">
                Explore the archive
              </Link>
              <Link to="/about" className="button-secondary">
                Meet the brand
              </Link>
            </div>
          </div>

          <div className="hero-panel">
            <p className="eyebrow">Now reading</p>
            <h3>{featuredPost.title}</h3>
            <p>{featuredPost.excerpt}</p>
          </div>
        </div>
      </section>

      <section className="container section-space">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Editorial feature</p>
            <h2>Featured story</h2>
          </div>
          <Link to="/blog" className="text-link">
            View all posts
          </Link>
        </div>
        <FeaturedPost post={featuredPost} />
      </section>

      <section className="container section-space">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Discover</p>
            <h2>Search the archive</h2>
          </div>
        </div>
        <input
          className="search-input"
          type="search"
          placeholder="Search posts by title, category, or author"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="card-grid">
          {filteredPosts.slice(0, 6).map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section className="container section-space">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Latest</p>
            <h2>Fresh from the journal</h2>
          </div>
        </div>
        <div className="card-grid">
          {latestPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section className="container section-space">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Trending</p>
            <h2>Current favorites</h2>
          </div>
        </div>
        {loading ? <Loader /> : (
            <div className="trending-list">
            {trendingPosts.map((post) => (
              <div className="trending-item" key={post.id}>
                <p className="eyebrow">{post.category}</p>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <Newsletter />
    </main>
  )
}

export default Home
