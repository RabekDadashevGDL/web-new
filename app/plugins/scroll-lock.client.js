export default defineNuxtPlugin(() => {
  let locked = false
  let scrollY = 0

  const lock = () => {
    if (locked) return
    locked = true

    scrollY = window.scrollY || 0

    document.body.style.width = '100%'
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
  }

  const unlock = () => {
    if (!locked) return
    locked = false

    document.body.style.width = ''
    document.body.style.overflow = ''
    document.documentElement.style.overflow = ''

    window.scrollTo(0, scrollY)
  }

  const toggle = (value) => {
    if (value === undefined) return locked ? unlock() : lock()
    return value ? lock() : unlock()
  }

  return {
    provide: {
      scrollLock: { lock, unlock, toggle, isLocked: () => locked },
    },
  }
})
