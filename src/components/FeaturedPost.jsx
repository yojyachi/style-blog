import { Link } from 'react-router-dom'

const FeaturedPost = ({ post }) => {
  return (
    <section className="featured-card">
      <div className="media-shell">
        <img src={post.image} alt={post.title} loading="eager" />
      </div>
      <div className="featured-copy">
        <p className="eyebrow">Featured story</p>
        <h2>{post.title}</h2>
        <p>{post.excerpt}</p>
        <div className="card-meta">
          <span>{post.author}</span>
          <span>{post.readTime}</span>
        </div>
        <Link to={`/blog/${post.id}`} className="button-primary">
          Read feature
        </Link>
      </div>
    </section>
  )
}

export default FeaturedPost
