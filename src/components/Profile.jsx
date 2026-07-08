import { motion } from 'framer-motion'
import { User } from 'lucide-react'

/**
 * Foto de perfil circular com fallback elegante para avatar placeholder.
 */
export default function Profile({ name, photoUrl }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative flex h-24 w-24 items-center justify-center rounded-full sm:h-28 sm:w-28"
    >
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.18),transparent_75%)] blur-xl" />
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-white shadow-[0_8px_24px_-8px_rgba(15,23,42,0.16)] dark:border-white/10 dark:bg-slate-900">
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={`Foto de ${name}`}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-blue-600 text-white">
            <User size={48} strokeWidth={1.5} />
          </div>
        )}
      </div>
    </motion.div>
  )
}
