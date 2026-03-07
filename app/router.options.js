export default {
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition

    if (to.hash) {
      return new Promise((resolve) => {
        const id = to.hash
        let tries = 0
        const maxTries = 60 

        const check = () => {
          const el = document.querySelector(id)
          if (el) {
            resolve({ el: id, behavior: 'smooth' })
            return
          }
          tries++
          if (tries >= maxTries) {
            resolve({ top: 0 })
            return
          }
          requestAnimationFrame(check)
        }

        requestAnimationFrame(check)
      })
    }

    return { top: 0 }
  }
}