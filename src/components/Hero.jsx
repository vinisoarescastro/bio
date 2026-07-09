import { motion } from 'framer-motion'
import Profile from './Profile'

/**
 * Bloco de identidade: foto, nome, cargo e descrição curta.
 */
export default function Hero({ profile }) {
  return (
    <section className="flex flex-col items-center gap-1.5 text-center">
      <Profile name={profile.name} photoUrl={profile.photoUrl} />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
        className="flex flex-col items-center gap-1.5"
      >
        <div className="flex flex-col items-center gap-0.5">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {profile.name}
          </h1>

          <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
            {profile.role}
          </span>
        </div>

        <p className="max-w-sm text-balance text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          {profile.description}
        </p>
      </motion.div>
    </section>
  )
}
