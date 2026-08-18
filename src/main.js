import './style.css'

/* ── Nabo — shared header, footer, interactions ── */

const NAV_ITEMS = [
  { key: 'home', label: 'The shop', href: 'index.html' },
  { key: 'books', label: 'Shelves', href: 'books.html' },
  { key: 'events', label: "What's on", href: 'events.html' },
  { key: 'contact', label: 'Contact', href: 'contact.html' },
]

export function renderHeader(activeKey) {
  const host = document.getElementById('site-header')
  if (!host) return
  const list = NAV_ITEMS
    .map(
      (item) =>
        `<li><a href="/nabo/${item.href}" class="${item.key === activeKey ? 'active' : ''}" ${item.key === activeKey ? 'aria-current="page"' : ''}>${item.label}</a></li>`
    )
    .join('')

  host.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="/nabo/index.html" aria-label="Nabo — home">
        <span class="brand-mark">N</span>
        <span class="brand-name">Nabo<sup>Nørrebro</sup></span>
      </a>
      <nav class="nav" aria-label="Main navigation">
        <ul class="nav-list" id="navList">
          ${list}
          <li class="nav-cta"><a class="btn btn-moss" href="/nabo/books.html">The shelves</a></li>
        </ul>
        <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="navList" aria-label="Toggle menu">
          <span class="bar"></span><span class="bar"></span><span class="bar"></span>
        </button>
      </nav>
    </div>
  `

  const btn = host.querySelector('#menuBtn')
  const listEl = host.querySelector('#navList')
  const body = document.body

  const close = () => {
    listEl.classList.remove('open')
    btn.classList.remove('open')
    btn.setAttribute('aria-expanded', 'false')
    body.style.overflow = ''
  }

  btn.addEventListener('click', () => {
    const open = listEl.classList.toggle('open')
    btn.classList.toggle('open', open)
    btn.setAttribute('aria-expanded', String(open))
    body.style.overflow = open ? 'hidden' : ''
  })

  listEl.querySelectorAll('a').forEach((a) => a.addEventListener('click', close))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && listEl.classList.contains('open')) close()
  })

  const onScroll = () => host.classList.toggle('scrolled', window.scrollY > 30)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
}

export function renderFooter() {
  const host = document.getElementById('site-footer')
  if (!host) return
  host.innerHTML = `
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="brand" href="/nabo/index.html" aria-label="Nabo — home">
            <span class="brand-mark">N</span>
            <span class="brand-name">Nabo<sup>Nørrebro</sup></span>
          </a>
          <p class="footer-tag">The bookshop on Blågårdsgade with the reading room in the back and the kettle on.</p>
        </div>
        <div class="footer-cols">
          <div class="footer-col">
            <h4>The shop</h4>
            <ul>
              <li><a href="/nabo/index.html">Home</a></li>
              <li><a href="/nabo/books.html">The shelves</a></li>
              <li><a href="/nabo/events.html">What's on</a></li>
              <li><a href="/nabo/contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Find us</h4>
            <ul>
              <li><a href="/nabo/contact.html">Blågårdsgade 12, København N</a></li>
              <li><a href="mailto:hej@nabobooks.dk">hej@nabobooks.dk</a></li>
              <li><a href="tel:+4533124470">+45 33 12 44 70</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Hours</h4>
            <ul>
              <li><span style="color:var(--ink-soft)">Mon–Fri 10–19 · Sat 10–17 · Sun 11–16</span></li>
              <li><span style="color:var(--ink-soft)">Reading room open while the shop is</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Nabo. Books, coffee, and good arguments.</span>
        <span class="bookmark">Read something wonderful this week</span>
      </div>
    </div>
  `
}

export function initReveal() {
  const els = document.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          io.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 }
  )
  els.forEach((el) => io.observe(el))
}

export function initForm() {
  const form = document.getElementById('contactForm')
  if (!form) return
  const status = form.querySelector('.form-status')
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = form.querySelector('#name').value.trim()
    const email = form.querySelector('#email').value.trim()
    const message = form.querySelector('#message').value.trim()
    if (!name || !email || !message) {
      status.textContent = 'Please fill in every field — the counter reads everything.'
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'That email doesn\u2019t look quite right — check it once more.'
      return
    }
    status.textContent = `Tak, ${name}. Your letter is on the counter — expect an answer within a day.`
    form.reset()
  })
}

export function initNewsletter() {
  const form = document.getElementById('newsletterForm')
  if (!form) return
  const status = form.querySelector('.form-status')
  const input = form.querySelector('#nl-email')
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const email = input.value.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'That email doesn\u2019t look quite right — try once more.'
      return
    }
    status.textContent = 'Welcome to the Bookmark. The first letter arrives with the new moon.'
    form.reset()
  })
}

export function initCta() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'))
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    })
  })
}
