import Icon from './Icon.jsx'
import SectionHeading from './SectionHeading.jsx'
import { topics } from '../data/topics.js'

export default function Topics() {
  return (
    <section id="temas" className="band">
      <div className="container container-sm">
        <SectionHeading label="O que rola no canal" title="Um pouco de tudo que roda em um computador" />
        <div className="grid">
          {topics.map(({ icon, title, text }) => (
            <div key={title} className="card topic rv">
              <span className="topic-icon"><Icon name={icon} size={24} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
