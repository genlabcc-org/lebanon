import { POSTS } from '../../data/content'
import Button from '../ui/Button'
import LinkArrow from '../ui/LinkArrow'
import Reveal from '../ui/Reveal'
import RevealText from '../ui/RevealText'
import './Blog.css'

function Meta({ author, avatar, date }) {
  return (
    <div className="post__meta">
      <img src={avatar} alt="" loading="lazy" />
      <span>{author}</span>
      <span aria-hidden="true">•</span>
      <span>{date}</span>
    </div>
  )
}

function FeaturedPost({ post }) {
  return (
    <Reveal as="article" className="post post--featured">
      <div className="post__image">
        <img src={post.image} alt="" loading="lazy" />
      </div>
      <div className="post__body">
        <span className="chip chip--warm">{post.category}</span>
        <h3 className="text-h3">{post.title}</h3>
        <p>{post.text}</p>
        <div className="post__foot">
          <Meta {...post} />
          <Button href="#blog" variant="dark" aria-label={`Read more: ${post.title}`}>
            Read More
          </Button>
        </div>
      </div>
    </Reveal>
  )
}

function PostRow({ post, delay }) {
  return (
    <Reveal as="article" delay={delay} className="post post--row">
      <div className="post__image">
        <img src={post.image} alt="" loading="lazy" />
      </div>
      <div className="post__body">
        <span className="chip chip--light">{post.category}</span>
        <h3 className="text-h4">{post.title}</h3>
        <p className="text-small">{post.text}</p>
        <div className="post__foot">
          <Meta {...post} />
          <LinkArrow href="#blog" aria-label={`Read more: ${post.title}`}>
            Read More
          </LinkArrow>
        </div>
      </div>
    </Reveal>
  )
}

export default function Blog() {
  const [featured, ...rest] = POSTS

  return (
    <section className="blog" id="blog">
      <div className="blog__head">
        <div>
          <span className="tag">Blog</span>
          <RevealText className="text-h1">Notes from the building site</RevealText>
          <Reveal as="p">
            Practical advice and stories from our projects, to help you plan your own home
            with a clear head.
          </Reveal>
        </div>
        <Button href="#blog" variant="dark" arrow>
          View All Blogs
        </Button>
      </div>

      <div className="blog__grid">
        <FeaturedPost post={featured} />
        <div className="blog__list swipe-row">
          {rest.map((post, i) => (
            <PostRow key={post.title} post={post} delay={i * 0.12} />
          ))}
        </div>
      </div>
    </section>
  )
}
