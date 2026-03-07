<script setup>
import PageBlocks from '~/components/page/PageBlocks.vue'
import localPages from '~/data/data.json'

const route = useRoute()

const HOME_SLUG = 'main'

const urlSlug = computed(() => route.path.replace(/^\/+|\/+$/g, ''))
const wanted = computed(() => (urlSlug.value === '' ? HOME_SLUG : urlSlug.value))
const isPreview = computed(() => route.query.preview === 'true')

const getSlug = (p) => p?.slug ?? p?.attributes?.slug
const getBlocks = (p) => p?.blocks ?? p?.attributes?.blocks ?? []

const asyncKey = computed(() => `all-pages-${isPreview.value ? 'draft' : 'local'}`)

const { data: pages, pending, error } = await useAsyncData(asyncKey.value, async () => {
  if (!isPreview.value) {
    return Array.isArray(localPages) ? localPages : (localPages?.data ?? [])
  }

  const url = useStrapiUrl('/api/pages', {
    'populate[blocks][populate]': '*',
    'pagination[pageSize]': 100,
  })

  const res = await $fetch(url)
  return res?.data ?? []
}, {
  watch: [isPreview],
})

provide('allPages', computed(() => pages.value ?? []))

const config = useRuntimeConfig()
provide('apiBase', config.public.apiBase)

const currentPage = computed(() => {
  const list = pages.value ?? []
  return list.find(p => getSlug(p) === wanted.value) || null
})

const blocks = computed(() => (currentPage.value ? getBlocks(currentPage.value) : []))

if (!pending.value && !error.value && !currentPage.value) {
  await navigateTo('/error')
}
</script>

<template>
  <PageBlocks v-if="currentPage" :blocks="blocks" />
</template>
