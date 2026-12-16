import { Moon, Sun, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar({ theme, setTheme }) {
  const [open, setOpen] = useState(false)

  const links = [
  ['Home', '/#home'],
  ['About', '/#about'],
  ['Skills', '/#skills'],
  ['Projects', '/#projects'],
  ['Certificates', '/#certificates'],
  ['Contact', '/#contact'],
  ['Achievements', '/#achievements']
]

  return (
    <nav className="fixed top-0 left-0 w-full z-50
      backdrop-blur-xl border-b border-current/10
      bg-[var(--nav-bg)]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex
        justify-between items-center">
        <Link to="/" className="text-2xl font-black gradient-text">
          A.M
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map(([name, url]) => (
            <a key={name} href={url}
              className="nav-link text-sm font-medium">
              {name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-full border border-current/20"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden flex flex-col gap-5 p-6
          border-t border-current/10">
          {links.map(([name, url]) => (
            <a key={name} href={url} onClick={() => setOpen(false)}>
              {name}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
