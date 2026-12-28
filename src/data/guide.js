import cover from '../assets/img/guia-linux.jpg'

// O PDF não fica no site: quem entrega é a plataforma de venda, depois do pagamento.
export const guide = {
  // Link de pagamento da plataforma. Vazio, o botão mostra "Em breve".
  checkoutUrl: 'https://go.hotmart.com/U109244379C',
  // Exemplo: 'R$ 9,90'. Vazio, o preço não aparece. Use o mesmo valor da plataforma.
  price: '',
  image: cover,
  alt: 'Topo da primeira página do guia Comandos básicos do Linux para iniciantes',
  title: 'Comandos básicos do Linux para iniciantes',
  text: 'Uma cola para deixar aberta enquanto você aprende a usar o terminal, com cada comando explicado em uma linha.',
  items: [
    'Navegação, arquivos, pastas e busca',
    'Sistema, permissões, rede e atalhos do terminal',
    'Instalação de programas no Ubuntu e no Debian',
    'Os comandos que pedem cuidado antes do Enter',
  ],
  format: 'PDF · 2 páginas A4 · em português',
}
