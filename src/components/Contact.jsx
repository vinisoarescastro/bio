import { Mail } from 'lucide-react'
import { WhatsappIcon } from './ui/icons/BrandIcons'
import { contact, getWhatsappUrl, getEmailUrl } from '../config/site'
import LinkButton from './ui/LinkButton'

const buttons = [
  {
    key: 'whatsapp',
    icon: WhatsappIcon,
    getHref: getWhatsappUrl,
    external: true,
    title: contact.whatsapp.title,
    description: contact.whatsapp.description,
    color: contact.whatsapp.color,
  },
  {
    key: 'email',
    icon: Mail,
    getHref: getEmailUrl,
    external: false,
    title: contact.email.title,
    description: contact.email.description,
    color: contact.email.color,
  },
]

/**
 * Botões de contato: WhatsApp e e-mail, com dados vindos de config/site.js.
 */
export default function Contact() {
  return (
    <>
      {buttons.map(({ key, title, description, icon, getHref, external, color }, index) => (
        <LinkButton
          key={key}
          href={getHref()}
          external={external}
          icon={icon}
          title={title}
          description={description}
          color={color}
          delay={index * 0.08}
        />
      ))}
    </>
  )
}
