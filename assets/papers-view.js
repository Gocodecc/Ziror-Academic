// Renders papers.html from window.papersData (see /papers.js). No dependencies.
(() => {
  const data = window.papersData || {}
  const root = document.getElementById('paper-groups')
  if (!root) return
  const groups = (data.groups || []).filter(g => g && (g.label || '').trim())
  const jump = document.getElementById('paper-jump')
  const intro = document.getElementById('paper-intro')
  if (intro && data.intro) intro.textContent = data.intro

  const tag = (name, cls, text) => {
    const n = document.createElement(name)
    if (cls) n.className = cls
    if (text != null) n.textContent = text
    return n
  }
  const clean = v => (typeof v === 'string' ? v.trim() : v || '')

  groups.forEach((g, gi) => {
    const id = clean(g.id) || 'group-' + (gi + 1)
    const due = /review|revision|submitted/i.test(g.label)
    const items = (g.items || []).filter(it => it && clean(it.title))

    const sec = tag('section', 'pgroup')
    sec.id = id

    const head = tag('header')
    head.append(tag('small', null, String(gi + 1).padStart(2, '0') + ' / ' + g.label))
    head.append(tag('h2', null, g.label))
    if (clean(g.blurb)) head.append(tag('p', null, g.blurb))
    head.append(tag('span', 'count', items.length + (items.length > 1 ? ' entries' : items.length === 0 ? ' entries' : ' entry')))
    sec.append(head)

    const list = tag('div', 'plist')

    if (!items.length) {
      const line = due
        ? 'No manuscripts under review at the moment.'
        : 'Nothing listed in this section yet.'
      list.append(tag('p', 'pempty', line))
    }

    items.forEach(it => {
      const art = tag('article', 'paper' + (it.sample ? ' sample' : ''))
      if (clean(it.id)) art.id = clean(it.id)

      const meta = tag('div', 'pmeta')
      if (groups.length > 1) meta.append(tag('span', due ? 'pill due' : 'pill', g.label))
      if (clean(it.year)) meta.append(tag('span', 'pdate', clean(it.year)))
      if (it.sample) meta.append(tag('span', 'sample-tag', 'Sample entry'))
      art.append(meta)

      art.append(tag('h3', null, clean(it.title)))
      if (clean(it.authors)) art.append(tag('p', 'pauthors', it.authors))
      if (clean(it.venue)) art.append(tag('p', 'pvenue', it.venue))
      if (clean(it.abstract)) art.append(tag('p', 'pabs', it.abstract))

      const tags = (it.tags || []).filter(t => clean(t))
      if (tags.length) {
        const row = tag('div', 'ptags')
        tags.forEach(t => row.append(tag('span', null, t)))
        art.append(row)
      }

      const links = (it.links || []).filter(l => l && l[1] && l[0])
      if (links.length) {
        const row = tag('div', 'plinks')
        links.forEach(([label, href]) => {
          const a = tag('a', null, label + ' ↗')
          a.href = href
          if (/^https?:/i.test(href)) { a.target = '_blank'; a.rel = 'noopener' }
          row.append(a)
        })
        art.append(row)
      }
      list.append(art)
    })

    sec.append(list)
    root.append(sec)
  })

  if (!groups.length) {
    root.append(tag('p', 'pempty', 'No papers listed yet.'))
    if (jump) jump.remove()
    return
  }

  if (jump) {
    if (groups.length < 2) { jump.remove() }
    else {
      groups.forEach((g, gi) => {
        const a = tag('a', null, g.label)
        a.href = '#' + (clean(g.id) || 'group-' + (gi + 1))
        jump.append(a)
      })
      const secs = Array.from(root.querySelectorAll('.pgroup'))
      const spy = () => {
        const line = innerHeight * 0.3
        let current = null
        secs.forEach(s => { if (s.getBoundingClientRect().top < line) current = s.id })
        Array.from(jump.children).forEach(a => {
          if (a.getAttribute('href') === '#' + current) a.setAttribute('aria-current', 'location')
          else a.removeAttribute('aria-current')
        })
      }
      addEventListener('scroll', spy, { passive: true })
      addEventListener('resize', spy)
      spy()
    }
  }
})()
