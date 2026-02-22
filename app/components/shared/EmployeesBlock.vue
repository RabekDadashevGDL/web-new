<script setup>
import EmployeesCard from "./EmployeesCard.vue"
import { ref, computed, onMounted } from "vue"
import { useRoute } from "vue-router"

const cards = computed(() => props.block?.EmployeeCard ?? [])

const props = defineProps({
  block: { type: Object, required: true }
})

const route = useRoute()

const baseUrl = import.meta.env.VITE_API_URL

const loading = ref(false)
const error = ref(null)

const contactsBlock = ref(null)

const contacts = computed(() => contactsBlock.value?.JobLink ?? [])

async function fetchPageBlocks() {
  loading.value = true
  error.value = null
  contactsBlock.value = null

  const slug = computed(() => route.path.replace(/^\/+|\/+$/g, ""))
  try {
    const url =
      `${baseUrl}/api/pages?` +
        `filters[slug][$eq]=${encodeURIComponent(slug.value)}` +
        `&populate[blocks][on][shared.employees-block][populate][EmployeeCard][populate]=*` +
        `&pagination[pageSize]=1`

    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)

    const json = await res.json()
    const page = json?.data?.[0]
    const blocks = page?.blocks ?? []

    let jsonBlock = blocks.find((b) => b.__component === "shared.employees-block") ?? null
    console.log('jsonBlock')
    console.log(jsonBlock)
    contactsBlock.value = jsonBlock.EmployeeCard.find((el) => el.JobTitle === block.JobTitle)
    console.log('contactsBlock.value')
    console.log(contactsBlock.value)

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
      <EmployeesCard
        v-for="n in contactsBlock"
        :key="n.id"
        :src="baseUrl + n.Image.url"
        :name="n.Name"
        :job="n.JobTitle"
        :tele="n.Phone"
        :email="n.Email"
      />
    </div>
  </div>
</template>


<style scoped>
.contacts--subtitle {
    color: #613714;
    font-size: 22px;
    font-weight: 500;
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
</style>