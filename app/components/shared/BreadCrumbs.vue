<script setup>
import { computed } from 'vue'

const { block } = defineProps({ block: { type: Object, required: true } })

const LINK_RULES = {
  Startseite: '/',
  Jugendförderung: '/young-page',
  Bildung: '/education-page',
  Angebote: '/offers',
  'Über uns': '/about',
  Karriere: '/current-job',
}

function hrefByText(text) {
  return LINK_RULES[text] || null
}

function toRootPath(href) {
  if (!href) return null

  if (/^(https?:)?\/\//.test(href) || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return href
  }
  return href.startsWith('/') ? href : `/${href}`
}

const items = computed(() => {
  const crumbs = block?.BreadCrumbs || []
  return crumbs.map((c, idx) => ({
    text: c.text,
    href: toRootPath(c.link || hrefByText(c.text)),
    isLast: idx === crumbs.length - 1
  }))
})
</script>

<template>
  <div class="crumbs--container" v-if="items.length">
    <template v-for="(item, index) in items" :key="item.text + '-' + index">
      <NuxtLink v-if="item.href && !item.isLast" :to="item.href">
        {{ item.text }}
      </NuxtLink>

      <span v-else :style="{ color: item.isLast ? 'var(--Color-orange, #FA6A41)' : '' }">
        {{ item.text }}
      </span>

      <svg
        v-if="!item.isLast"
        xmlns="http://www.w3.org/2000/svg"
        width="14" height="14" viewBox="0 0 14 14" fill="none"
      >
        <path d="M8.88191 7.78037L4.63891 11.893C4.56811 11.9617 4.47405 12 4.37624 12C4.27843 12 4.18437 11.9617 4.11357 11.893L4.10901 11.8884C4.07457 11.8551 4.04714 11.815 4.0284 11.7706C4.00966 11.7262 4 11.6784 4 11.6301C4 11.5818 4.00966 11.534 4.0284 11.4895C4.04714 11.4451 4.07457 11.4051 4.10901 11.3718L8.10458 7.49923L4.10901 3.62821C4.07457 3.59492 4.04714 3.55486 4.0284 3.51045C4.00966 3.46605 4 3.41823 4 3.36991C4 3.32158 4.00966 3.27376 4.0284 3.22936C4.04714 3.18495 4.07457 3.14489 4.10901 3.1116L4.11357 3.10696C4.18437 3.0383 4.27843 3 4.37624 3C4.47405 3 4.56811 3.0383 4.63891 3.10696L8.88191 7.21963C8.91923 7.25579 8.94894 7.29929 8.96924 7.34749C8.98953 7.39568 9 7.44757 9 7.5C9 7.55243 8.98953 7.60432 8.96924 7.65251C8.94894 7.70071 8.91923 7.74421 8.88191 7.78037Z" fill="#613714" fill-opacity="0.4"/>
      </svg>
    </template>
  </div>
</template>

<style scoped>
.crumbs--container {
    margin: 25px auto 0;
    display: flex;
    align-items: center;
    gap: 4px;
    color: rgba(97, 55, 20, 0.40);
    font-family: "Montserrat", sans-serif;
    font-size: 12px;
    font-weight: 500;
    line-height: 140%; /* 16.8px */
    flex-wrap: wrap;
}
@media screen and (max-width: 767px) {
    .crumbs--container {
        margin-top: 20px;
    }
}
</style>