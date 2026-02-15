export const useScrollLock = () => {
  const nuxtApp = useNuxtApp()
  return nuxtApp.$scrollLock
}
