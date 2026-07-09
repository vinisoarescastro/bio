import { useTheme } from './hooks/useTheme'
import Header from './components/Header'
import Hero from './components/Hero'
import ActionButton from './components/ActionButton'
import Contact from './components/Contact'
import SocialLinks from './components/SocialLinks'
import Footer from './components/Footer'
import { profile, mainAction, socialLinks } from './config/site'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white">
      {/* Grid sutil, esmaecendo em direção ao rodapé */}
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 -z-20 h-[700px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      {/* Degradê azul discreto, esmaecendo do topo para transparente */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[linear-gradient(to_bottom,rgba(37,99,235,0.14),transparent)] dark:bg-[linear-gradient(to_bottom,rgba(59,130,246,0.18),transparent)]" />

      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="mx-auto flex w-full max-w-md flex-col items-center gap-12 px-6 pb-0 pt-20 sm:px-8">
        <Hero profile={profile} />

        <div className="flex w-full flex-col gap-2.5">
          <ActionButton
            title={mainAction.title}
            description={mainAction.description}
            url={mainAction.url}
            color={mainAction.color}
          />
          <Contact />
        </div>

        <SocialLinks links={socialLinks} />
      </main>

      <Footer name={profile.name} />
    </div>
  )
}

export default App
