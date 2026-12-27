import SectionHeading from './SectionHeading.jsx'

export default function About() {
  return (
    <div className="band">
      <section id="sobre" className="container about">
        <SectionHeading className="about-heading" label="// sobre" title="Nem todo erro 500 é um problema." />
        <div className="about-text rv">
          <p>
            Sou o João, e o 500 Lab é o meu laboratório aberto. Aqui eu testo sistemas, apps e
            ferramentas no meu próprio computador, mostro o processo sem cortes mágicos e conto o
            que deu certo e o que deu errado.
          </p>
          <p>E nas lives a gente constrói coisas juntos, com o chat dando as ideias.</p>
        </div>
      </section>
    </div>
  )
}
