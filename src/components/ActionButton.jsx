import { Database } from 'lucide-react'
import LinkButton from './ui/LinkButton'

/**
 * Botão de destaque principal (CTA) — link externo para o Núcleo de Dados.
 */
export default function ActionButton({ title, description, url, color }) {
  return (
    <LinkButton href={url} external icon={Database} title={title} description={description} color={color} />
  )
}
