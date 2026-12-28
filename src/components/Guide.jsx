import ExternalLink from './ExternalLink.jsx'
import Icon from './Icon.jsx'
import SectionHeading from './SectionHeading.jsx'
import { guide } from '../data/guide.js'

export default function Guide() {
  const { checkoutUrl, price, image, alt, title, text, items, format } = guide

  return (
    <section id="guia" className="bordered">
      <div className="container">
        <div className="guide rv">
          <img loading="lazy" src={image} alt={alt} className="guide-cover" />
          <div className="guide-text">
            <SectionHeading className="" small label="Guia em PDF" title={title}>
              <p className="setup-intro">{text}</p>
            </SectionHeading>
            <ul className="guide-items">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <span className="tag muted">{format}</span>
            <div className="guide-buy">
              {price && <span className="guide-price">{price}</span>}
              {checkoutUrl ? (
                <ExternalLink href={checkoutUrl} className="btn btn-primary">
                  Comprar o guia
                  <Icon name="external" strokeWidth={2.4} />
                </ExternalLink>
              ) : (
                <span className="btn btn-disabled">Em breve</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
