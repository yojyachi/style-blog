import { Link, useParams } from 'react-router-dom'
import posts from '../data/posts'
import BlogCard from '../components/BlogCard'

const SinglePost = () => {
  const { id } = useParams()
  const post = posts.find((entry) => entry.id === Number(id))

  if (!post) {
    return (
      <main className="container section-space not-found">
        <h1>Article not found</h1>
        <p>The article you are looking for has moved or no longer exists.</p>
        <Link to="/blog" className="button-primary">
          Return to journal
        </Link>
      </main>
    )
  }

  const relatedPosts = posts.filter((entry) => entry.id !== post.id).slice(0, 3)

  return (
    <main className="container section-space">
      <article className="article-shell">
        <div className="media-shell">
          <img src={post.image} alt={post.title} className="article-image" />
        </div>
        <div className="article-copy">
          <p className="eyebrow">{post.category}</p>
          <h1>{post.title}</h1>
          <div className="card-meta">
            <span>{post.author}</span>
            <span>{post.date}</span>
            <span>{post.readTime}</span>
          </div>
          <div className="article-content">
            {post.content.split('\n\n').map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>

      <section className="section-space">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Related</p>
            <h2>Continue reading</h2>
          </div>
        </div>
        <div className="card-grid">
          {relatedPosts.map((entry) => (
            <BlogCard key={entry.id} post={entry} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default SinglePost
