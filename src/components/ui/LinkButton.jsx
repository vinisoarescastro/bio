import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const COLOR_STYLES = {
  blue: 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400',
  green: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400',
  yellow: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400',
}

const FALLBACK_ICON_STYLE =
  'bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-slate-300'

/**
 * Card de link minimalista — usado para o CTA principal e para os botões
 * de contato, garantindo visual idêntico entre todos eles.
 */
export default function LinkButton({
  href,
  external = false,
  icon: Icon,
  title,
  description,
  delay = 0,
  color,
}) {
  const iconStyle = COLOR_STYLES[color] ?? FALLBACK_ICON_STYLE

  return (
    <motion.a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
      whileTap={{ scale: 0.985 }}
      className="group flex w-full items-center gap-3.5 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-left transition-all duration-200 ease-out hover:border-slate-300 hover:shadow-[0_2px_10px_-4px_rgba(15,23,42,0.1)] dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-white/20 dark:hover:bg-white/[0.04]"
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-105 ${iconStyle}`}
      >
        <Icon size={17} />
      </span>

      <div className="flex min-w-0 flex-1 flex-col items-start">
        <span className="text-sm font-medium text-slate-900 dark:text-white">
          {title}
        </span>
        {description && (
          <span className="w-full break-words text-xs leading-snug text-slate-500 dark:text-slate-400 sm:text-sm">
            {description}
          </span>
        )}
      </div>

      <ArrowUpRight
        size={16}
        className="shrink-0 text-slate-300 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-500 dark:text-white/15 dark:group-hover:text-white/40"
      />
    </motion.a>
  )
}
