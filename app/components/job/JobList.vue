<script setup>
import { ref, computed, onMounted } from "vue"
import { useRoute } from "vue-router"

const route = useRoute()

const baseUrl = import.meta.env.VITE_API_URL

const loading = ref(false)
const error = ref(null)

const jobBlock = ref(null)

const slug = computed(() => route.path.replace(/^\//, ""))

const getMediaUrl = (media) =>
  media?.url ??
  media?.data?.attributes?.url ??
  media?.data?.url ??
  ""

const toAbsUrl = (p) => {
  if (!p) return ""
  if (p.startsWith("http://") || p.startsWith("https://")) return p
  return baseUrl + p
}

const jobs = computed(() => jobBlock.value?.JobLink ?? [])

async function fetchPageBlocks() {
  loading.value = true
  error.value = null
  jobBlock.value = null

  const slug = computed(() => route.path.replace(/^\/+|\/+$/g, ""))
  try {
    const url =
      `${baseUrl}/api/pages?` +
        `filters[slug][$eq]=${encodeURIComponent(slug.value)}` +
        `&populate[blocks][on][job.job-list][populate][JobLink][populate]=*` +
        `&pagination[pageSize]=1`

    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)

    const json = await res.json()
    const page = json?.data?.[0]
    const blocks = page?.blocks ?? []

    jobBlock.value = blocks.find((b) => b.__component === "job.job-list") ?? null
  } catch (e) {
    error.value = e?.message ?? String(e)
  } finally {
    loading.value = false
  }
}

onMounted(fetchPageBlocks)
</script>

<template>
  <div class="joblist section">
    <div v-if="loading" class="state"></div>
    <div v-else class="grid">
        <div class="currentjob--container">
            <div class="currentjob--cards">
                <template v-for="job in jobs" :key="job.id">
                    <JobApplicationCard :src="baseUrl + job.JobImage.url" :text="job.JobTitle" :greytext="job.JobTitleGreyText" :href="'/current-job/' + job.Link"/>
                </template>
            </div>
        </div>
    </div>
  </div>
</template>

<style scoped>
.currentjob--container {
    width: 1160px;
    margin: 0 auto;
}
.currentjob--cards {
    gap: 25px;
    display: flex;
    flex-wrap: wrap;
    margin-top: 50px;
}
@media screen and (max-width: 1439px) {
    .currentjob--container {
        width: 100%;
        padding: 0 39px;
    }
}
@media screen and (max-width: 767px) {
    .currentjob--container {
        padding: 0 16px;
    }
    .currentjob--cards {
        justify-content: center;
    }
}
</style>