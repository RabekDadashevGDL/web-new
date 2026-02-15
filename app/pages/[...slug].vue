<script setup>
import PageBlocks from '~/components/page/PageBlocks.vue'

const route = useRoute()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const HOME_SLUG = 'main'

const urlSlug = computed(() => route.path.replace(/^\/+|\/+$/g, ''))
const wanted = computed(() => (urlSlug.value === '' ? HOME_SLUG : urlSlug.value))

const { data: pages, pending, error } = await useAsyncData('all-pages', async () => {
  const res = await $fetch(`${apiBase}/api/pages`, {
    query: {
      'populate[blocks][populate]': '*',
      'pagination[pageSize]': 100
    }
  })
  return res?.data ?? []
})

// ✅ прокидываем вниз
provide('allPages', computed(() => pages.value ?? []))
provide('apiBase', apiBase)

const getSlug = (p) => p?.slug ?? p?.attributes?.slug
const getBlocks = (p) => p?.blocks ?? p?.attributes?.blocks ?? []

const currentPage = computed(() => {
  const list = pages.value ?? []
  return list.find(p => getSlug(p) === wanted.value) || null
})

const blocks = computed(() => (currentPage.value ? getBlocks(currentPage.value) : []))

watchEffect(() => {
  if (pending.value) return
  console.log('STRAPI URL:', apiBase)
  console.log('WANTED:', wanted.value)
  console.log('PAGES SLUGS:', (pages.value ?? []).map(getSlug))
  console.log('ERROR:', error.value)
})

watchEffect(() => {
  if (!pending.value && !error.value && !currentPage.value) {
    throw createError({
      statusCode: 404,
      statusMessage: `Page not found: ${wanted.value}`
    })
  }
})
</script>

<template>
  <template v-if="currentPage">
    <PageBlocks :blocks="blocks" />
  </template>
</template>