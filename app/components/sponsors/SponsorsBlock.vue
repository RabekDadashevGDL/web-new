<script setup>
import { ref, computed, onMounted } from "vue"
import { useRoute } from "vue-router"
import SponsorsCard from "./SponsorsCard.vue"

const cards = computed(() => props.block?.SponsorsCard ?? [])

const props = defineProps({
  block: { type: Object, required: true }
})

const route = useRoute()

const baseUrl = import.meta.env.VITE_STRAPI_API_URL

const loading = ref(false)
const error = ref(null)

const jsonBlock = ref(null)

async function fetchPageBlocks() {
  loading.value = true
  error.value = null
  jsonBlock.value = null

  const slug = computed(() => route.path.replace(/^\/+|\/+$/g, ""))
  try {
    const url =
      `${baseUrl}/api/pages?` +
        `filters[slug][$eq]=${encodeURIComponent(slug.value)}` +
        `&populate[blocks][on][sponsors-page.sponsors-block][populate][SponsorCards][populate]=*` +
        `&pagination[pageSize]=1`

    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)

    const json = await res.json()
    const page = json?.data?.[0]
    const blocks = page?.blocks ?? []

    jsonBlock.value = blocks[0].SponsorCards
  } catch (e) {
    error.value = e?.message ?? String(e)
  } finally {
    loading.value = false
  }
}

onMounted(fetchPageBlocks)
</script>


<template>
  <div class="contacts--container" :class="['section', `section--mt-${block.spacingTop}`]">
    <div class="contacts--subtitle" v-if="cards.length">{{ block.JobTitle }}</div>

    <div class="contacts--cards">
      <SponsorsCard
        v-for="n in jsonBlock"
        :key="n.id"
        :src="baseUrl + n.SposorImage.url"
        :text="n.Text"
        :buttonHref="n.Button_Link"
        :buttonText="n.Button_Text"
      />
    </div>
  </div>
</template>

<style scoped>
.contacts--subtitle {
    color: var(--Color-orange, #FA6A41);
    font-size: 26px;
    line-height: 140%; 
}
.contacts--cards {
    margin-top: 50px;
    gap: 25px;
    display: flex;
    flex-wrap: wrap;
}
@media screen and (max-width: 1439px) {
    .contacts--cards {margin-top: 30px;}
}
@media screen and (max-width: 767px) {
    .contacts--subtitle {font-size: 22px;}
}
</style>