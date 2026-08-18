import MagneticButton from './MagneticButton'
import { CONTACT_FORM_URL, EMAIL } from '../lib/constants'
import { WordReveal, FadeUp, Rule } from '../lib/anim'

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-wisteria/10">
      {/* Closing glow mirrors the hero, bookending the page */}
      <div
        aria-hidden="true"
        className="glow absolute -bottom-40 left-1/2 h-[30rem] w-[42rem] -translate-x-1/2 rounded-full"
      />

      <div className="relative mx-auto max-w-page px-5 py-24 sm:px-8 sm:py-36">
        <div className="max-w-3xl">
          <p className="eyebrow mb-6">Contact</p>
          <WordReveal
            as="h2"
            className="font-display text-4xl font-medium leading-[1.08] tracking-headline sm:text-6xl"
          >
            Have a project in mind? <em className="italic text-lilac">Tell me about it.</em>
          </WordReveal>
          <FadeUp
            as="p"
            className="mt-6 max-w-md text-base leading-relaxed text-parchment-dim sm:text-lg"
          >
            Share a few details in the form and I'll get back to you within a day.
          </FadeUp>

          <FadeUp className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton href={CONTACT_FORM_URL} data-cursor="Go" className="px-9 py-4 text-base">
              Let&rsquo;s work together
            </MagneticButton>
          </FadeUp>

          <Rule className="mt-14 w-2/3" />
          <div className="mt-6 flex flex-col gap-2 text-sm text-parchment-faint sm:flex-row sm:gap-8">
            <a href={`mailto:${EMAIL}`} className="min-h-[44px] py-2 transition-colors hover:text-lilac">
              {EMAIL}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
