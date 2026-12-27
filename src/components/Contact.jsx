import Icon from './Icon.jsx'
import SectionHeading from './SectionHeading.jsx'
import { EMAIL } from '../data/links.js'

export default function Contact() {
  return (
    <section id="contato" className="bordered">
      <div className="container">
        <div className="contact rv">
          <SectionHeading
            className="contact-text"
            label="// contato profissional"
            title="Parcerias, publicidade e projetos."
          >
            <p>Para assuntos comerciais, fale comigo por e-mail.</p>
          </SectionHeading>
          <div className="contact-action">
            <a href={`mailto:${EMAIL}`} className="btn btn-primary">
              <Icon name="mail" size={20} strokeWidth={2.2} />
              Enviar e-mail
            </a>
            <span className="contact-email">{EMAIL}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
