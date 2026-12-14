import { AnimatePresence, motion } from 'framer-motion'
import { AUTH_LINKS, CALCULATOR_LINK, NAV_LINKS } from '../../data/navigation'
import { Button } from '../ui/Button'

type MobileMenuProps = {
  open: boolean
  onClose: () => void
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-40 overflow-y-auto bg-canvas pt-16 xl:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <nav className="flex flex-col px-6 pb-10 pt-2" aria-label="Mobile">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="flex items-center justify-between border-b border-border px-1 py-3.5 text-[15px] font-medium text-muted transition-colors hover:text-fg"
                  >
                    <span>{link.label}</span>
                    {link.hasMenu ? (
                      <ChevronDown className="size-4 text-dim" />
                    ) : null}
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <Button
                  href={CALCULATOR_LINK.href}
                  variant="calculator"
                  className="h-10 w-full px-4 text-[14px]"
                  onClick={onClose}
                >
                  {CALCULATOR_LINK.label}
                </Button>
              </li>
            </ul>

            <div className="mt-6 flex flex-col gap-3 border-t border-border pt-6">
              <Button
                href={AUTH_LINKS.bookDemo.href}
                variant="primary"
                className="h-11 w-full text-[14px]"
                onClick={onClose}
              >
                {AUTH_LINKS.bookDemo.label}
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  href={AUTH_LINKS.signIn.href}
                  variant="outline"
                  className="h-11 text-[14px]"
                  onClick={onClose}
                >
                  {AUTH_LINKS.signIn.label}
                </Button>
                <Button
                  href={AUTH_LINKS.signUp.href}
                  variant="outline"
                  className="h-11 text-[14px]"
                  onClick={onClose}
                >
                  {AUTH_LINKS.signUp.label}
                </Button>
              </div>
            </div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

function ChevronDown({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
