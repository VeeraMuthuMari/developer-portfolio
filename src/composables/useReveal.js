import { onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useReveal(rootRef) {
  let context

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const root = rootRef.value
    if (!root) return

    context = gsap.context(() => {
      gsap.utils.toArray(root.querySelectorAll('[data-reveal]') || []).forEach((element) => {
        gsap.fromTo(element,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true }
          }
        )
      })
    }, root)
  })

  onUnmounted(() => context?.revert())
}
