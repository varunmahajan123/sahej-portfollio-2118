import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CONTACT_FORM_URL } from '../lib/constants'

/* Mobile-only floating action bar: primary contact CTA.
   Appears past the hero, hands off when the contact section arrives. */
export default function StickyCTA() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const contact = document.getElementById('contact')
    let pastHero = false
    let contactVisible = false

    const update = () => setShow(pastHero && !contactVisible)

    const onScroll = () => {
      pastHero = window.scrollY > window.innerHeight * 0.7
      update()
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    const io = new IntersectionObserver(
      ([entry]) => {
        contactVisible = entry.isIntersecting
        update()
      },
      { threshold: 0.15 },
    )
    if (contact) io.observe(contact)

    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 sm:hidden"
        >
          <div className="flex w-full max-w-sm items-center justify-center rounded-full border border-wisteria/25 bg-plum-950/80 p-1.5 shadow-[0_16px_40px_-8px_rgba(30,10,60,0.85)] backdrop-blur-md">
            <a
              href={CONTACT_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-gradient inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full px-5 font-sans text-[0.9rem] font-semibold"
            >
              Let&rsquo;s work together
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
