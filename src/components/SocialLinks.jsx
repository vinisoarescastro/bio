import { motion } from 'framer-motion'
import { LinkedinIcon, GithubIcon, InstagramIcon, XIcon } from './ui/icons/BrandIcons'

const ICONS = {
  linkedin: LinkedinIcon,
  github: GithubIcon,
  instagram: InstagramIcon,
  twitter: XIcon,
}

/**
 * Ícones de redes sociais, pequenos e lado a lado, alimentados por
 * config/site.js -> socialLinks. Pensado para uso discreto no rodapé.
 */
export default function SocialLinks({ links }) {
  return (
    <div className="flex items-center justify-center gap-1.5">
      {links.map(({ name, href, icon }, index) => {
        const Icon = ICONS[icon]
        if (!Icon) return null

        return (
          <motion.a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.3, delay: index * 0.05, ease: 'easeOut' }}
            whileTap={{ scale: 0.94 }}
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-white/5 dark:hover:text-white"
          >
            <Icon size={16} />
          </motion.a>
        )
      })}
    </div>
  )
}
