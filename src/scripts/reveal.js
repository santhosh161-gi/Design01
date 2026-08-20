/** Fade-and-rise reveal for elements entering the viewport. */
export function initReveal (selector = '.reveal') {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('in')
        io.unobserve(en.target)
      }
    })
  }, { threshold: 0.12 })

  document.querySelectorAll(selector).forEach((el) => io.observe(el))
}
