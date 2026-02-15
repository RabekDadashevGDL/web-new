<script setup>
const props = defineProps({
  block: { type: Object, required: true }
})

console.log(props.block)
</script>

<template>
  <RouterLink v-if="props.block" :to="props.block.Link" class="orange--button" :class="['section', `section--mt-${block.spacingTop}`]">
    {{ props.block.Text }}
  </RouterLink>
</template>

<style scoped>
.orange--button {
  margin-left: auto;
  margin-right: auto;
  width: fit-content;
  padding: 0 30px;
  min-width: 222px;
  height: 50px;
  border-radius: 100px;
  border: 1.5px solid var(--Color-orange, #FA6A41);
  display: flex;
  justify-content: center;
  align-items: center;
  color: var(--Color-orange, #FA6A41);
  font-family: "Montserrat", sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 125%;
  gap: 8px;
  transition: all 0.2s ease;
}
.orange--button:hover {
  background-color: var(--Color-orange, #FA6A41);
  color: #FFFFFF;
}
.orange--button:active {
  background-color: var(--Color-orange, #D85D3A);
  color: #FFFFFF;
}
</style>
