<script setup>
import EmployeesCard from "./EmployeesCard.vue"

const props = defineProps({
  block: { type: Object, required: true }
})

const baseUrl = import.meta.env.VITE_API_URL

const cards = computed(() => props.block?.EmployeeCard ?? [])
console.log(cards.value)
</script>

<template>
  <div class="contacts--container" :class="['section', `section--mt-${block.spacingTop}`]">
    <div class="contacts--subtitle" v-if="cards.length">Sekretariate</div>

    <div class="contacts--cards">
      <EmployeesCard
        v-for="n in cards"
        :key="n.id"
        :src="baseUrl + n.Image"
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