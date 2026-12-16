
export default function Footer() {
  return (
    <footer className="text-center py-8 border-t border-current/10">
      <p className="muted-text text-sm">
        © {new Date().getFullYear()} Aiswarya M. All rights reserved.
      </p>
      <p className="accent-color text-xs mt-2">
        Designed with creativity & built with React.
      </p>
    </footer>
  )
}
