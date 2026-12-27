import ExternalLink from './ExternalLink.jsx'
import Icon from './Icon.jsx'
import SectionHeading from './SectionHeading.jsx'
import setupPhoto from '../assets/img/setup.jpg'
import { setupItems } from '../data/setup.js'

function SetupCard({ url, image, alt, tag, name, text }) {
  return (
    <div className="card product rv">
      <div className="zoom"><img loading="lazy" src={image} alt={alt} /></div>
      <span className="tag muted">{tag}</span>
      <h3>{name}</h3>
      <p>{text}</p>
      <ExternalLink href={url} rel="sponsored noopener" className="btn btn-primary">
        Ver no Mercado Livre
        <Icon name="external" strokeWidth={2.4} />
      </ExternalLink>
    </div>
  )
}

export default function Setup() {
  return (
    <section id="setup" className="band">
      <div className="container">
        <SectionHeading label="// meu setup" title="Onde os testes acontecem">
          <p className="setup-intro">
            Tudo o que eu uso no dia a dia para testar e gravar os vídeos do canal.
          </p>
        </SectionHeading>
        <img
          loading="lazy"
          src={setupPhoto}
          alt="Mesa do 500 Lab com monitor ultrawide, tela portátil, MacBook, notebook, microfone e teclado azul e amarelo"
          className="setup-photo rv"
        />
        <div className="grid">
          {setupItems.map((item) => <SetupCard key={item.url} {...item} />)}
        </div>
        <p className="disclaimer">
          Alguns links são de afiliado: se você comprar por eles, o canal recebe uma pequena
          comissão e você não paga nada a mais.
        </p>
      </div>
    </section>
  )
}
