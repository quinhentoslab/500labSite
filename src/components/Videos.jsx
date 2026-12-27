import ExternalLink from './ExternalLink.jsx'
import Icon from './Icon.jsx'
import SectionHeading from './SectionHeading.jsx'
import { YOUTUBE_VIDEOS } from '../data/links.js'
import { featuredVideo, videos } from '../data/videos.js'

function FeaturedVideo({ url, image, alt, position, tag, title, text }) {
  return (
    <ExternalLink href={url} className="feat rv">
      <div className="feat-media">
        <div className="zoom">
          <img src={image} alt={alt} style={{ objectPosition: position }} />
        </div>
        <span className="play"><Icon name="play" size={30} /></span>
      </div>
      <div className="feat-text">
        <span className="tag">{tag}</span>
        <span className="feat-title">{title}</span>
        <span className="feat-desc">{text}</span>
        <span className="btn btn-primary">Assistir agora</span>
      </div>
    </ExternalLink>
  )
}

function VideoCard({ url, image, alt, position, tag, title }) {
  return (
    <ExternalLink href={url} className="vcard rv">
      <div className="zoom">
        <img loading="lazy" src={image} alt={alt} style={{ objectPosition: position }} />
      </div>
      <span className="tag">{tag}</span>
      <span className="vt">{title}</span>
    </ExternalLink>
  )
}

export default function Videos() {
  return (
    <section id="videos" className="container">
      <SectionHeading label="// último vídeo" title="Acabou de sair do laboratório" />
      <FeaturedVideo {...featuredVideo} />
      <div className="more-videos">
        <SectionHeading small label="// mais vídeos" title="Continue no laboratório" />
        <ExternalLink href={YOUTUBE_VIDEOS} className="btn btn-o">Ver todos no YouTube</ExternalLink>
      </div>
      <div className="grid grid-videos">
        {videos.map((video) => <VideoCard key={video.title} {...video} />)}
      </div>
    </section>
  )
}
