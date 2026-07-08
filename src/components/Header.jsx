import { motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'

/**
 * Cabeçalho fixo com alternância de tema claro/escuro.
 */
export default function Header({ theme, onToggleTheme }) {
  const isDark = theme === 'dark'

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex justify-end px-5 py-5 sm:px-8">
      <motion.button
        type="button"
        onClick={onToggleTheme}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-500 shadow-sm backdrop-blur-xl transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:border-white/20 dark:hover:text-white"
      >
        {isDark ? <Sun size={16} /> : <Moon size={16} />}
      </motion.button>
    </header>
  )
}
