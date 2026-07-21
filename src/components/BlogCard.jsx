import { Link } from 'react-router-dom'

const BlogCard = ({ post }) => {
  return (
    <article className="card">
      <div className="media-shell">
        <img src={post.image} alt={post.title} className="card-image" loading="lazy" />
      </div>
      <div className="card-content">
        <p className="eyebrow">{post.category}</p>
        <h3>{post.title}</h3>
        <p className="card-excerpt">{post.excerpt}</p>
        <div className="card-meta">
          <span>{post.readTime}</span>
          <span>{post.date}</span>
        </div>
        <Link to={`/blog/${post.id}`} className="text-link">
          Read article
        </Link>
      </div>
    </article>
  )
}

export default BlogCard
