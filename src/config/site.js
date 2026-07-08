// ---------------------------------------------------------------------------
// Todas as informações editáveis do site vivem neste arquivo.
// Altere os valores abaixo para atualizar o conteúdo da página sem tocar
// nos componentes.
// ---------------------------------------------------------------------------

import profilePhoto from '../assets/foto-perfil.png'

export const profile = {
  name: 'Vinicius Soares',
  role: 'Data Engineer & Analytics',
  description:
    'Transformando dados em decisões estratégicas através de Engenharia de Dados, Analytics e Inteligência Territorial.',
  // Para trocar a foto, substitua o arquivo em src/assets ou aponte o import
  // acima para outro arquivo. Deixe null para usar o avatar placeholder.
  photoUrl: profilePhoto,
}

export const mainAction = {
  title: 'Conheça o Núcleo de Dados',
  description:
    'Soluções inteligentes para campanhas, mandatos e inteligência territorial.',
  url: 'https://nucleodedados.com/',
  // Cor do ícone do card: 'blue' | 'green' | 'yellow'
  color: 'blue',
}

export const contact = {
  whatsapp: {
    // Apenas números, com código do país (ex: 55 11 91234-5678 -> 5511912345678)
    number: '5562997005796',
    message: 'Olá! Vim através da sua página e gostaria de falar com você.',
    title: 'Fale comigo pelo WhatsApp',
    // Cor do ícone do card: 'blue' | 'green' | 'yellow'
    color: 'green',
  },
  email: {
    address: 'contato@nucleodedados.com',
    title: 'Enviar um e-mail',
    // Cor do ícone do card: 'blue' | 'green' | 'yellow'
    color: 'yellow',
  },
}

export const socialLinks = [
  { name: 'LinkedIn', href: 'https://linkedin.com/in/vinisoarescastro', icon: 'linkedin' },
  { name: 'GitHub', href: 'https://github.com/vinisoarescastro', icon: 'github' },
  { name: 'Instagram', href: 'https://instagram.com/vinisoarescastro', icon: 'instagram' },
]

export const getWhatsappUrl = () => {
  const encodedMessage = encodeURIComponent(contact.whatsapp.message)
  return `https://wa.me/${contact.whatsapp.number}?text=${encodedMessage}`
}

export const getEmailUrl = () => `mailto:${contact.email.address}`
