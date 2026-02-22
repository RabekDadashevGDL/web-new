<script setup>
import { inject, computed } from 'vue'
import NewsCard from './NewsCard.vue'

const props = defineProps({
  isHome: { type: Boolean, default: false },
})

const allPages = inject('allPages', computed(() => []))
const apiBase = inject('apiBase', '')

const getSlug = (p) => p?.slug ?? p?.attributes?.slug
const getBlocks = (p) => p?.blocks ?? p?.attributes?.blocks ?? []

function getTitle(p) {
  const blocks = getBlocks(p)
  const b = blocks.find(x => x.__component === 'shared.title')
  return b?.Title || p.title
}

function getDate(p) {
  const blocks = getBlocks(p)
  const b = blocks.find(x => x.__component === 'news-page.news-date')
  return b?.DateNum || ''
}

function getText(p) {
  const blocks = getBlocks(p)
  const b = blocks.find(x => x.__component === 'shared.solo-text')
  return b?.Text || ''
}

function getImage(p) {
  const blocks = getBlocks(p)
  const b = blocks.find(x => x.__component === 'shared.solo-image')
  const url = b?.SingleImage?.url
  return url ? apiBase + url : ''
}

const newsList = computed(() => {
  const list = (allPages.value || [])
    .filter(p => (getSlug(p) || '').startsWith('all-news/'))
    .sort((a, b) => (b.id ?? 0) - (a.id ?? 0))

  return props.isHome ? list.slice(0, 6) : list
})
</script>

<template>
  <div class="allnews--container" :class="['section', `section--mt-${block?.spacingTop}`]">
    <NewsCard
      v-for="n in newsList"
      :key="n.documentId || n.id"
      :href="getSlug(n)"
      :src="getImage(n)"
      :date="getDate(n)"
      :title="getTitle(n)"
      :text="getText(n)"
    />
  </div>
</template>

<style scoped>
    .allnews--container {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 25px;
        margin-top: 40px;
    }
    @media screen and (max-width: 767px) {
        .allnews--container {
            gap: 20px;
            margin-top: 35px;
        }
    }
</style>
