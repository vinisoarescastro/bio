/**
 * Rodapé simples com ano dinâmico e nome do titular do site.
 */
export default function Footer({ name }) {
  const year = new Date().getFullYear()

  return (
    <footer className="pb-10 pt-0 text-center text-xs text-slate-400 dark:text-slate-600">
      © {year} {name}. Todos os direitos reservados.
    </footer>
  )
}
