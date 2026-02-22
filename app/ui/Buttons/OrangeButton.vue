<script setup>
const props = defineProps({
  block: { type: Object, required: true }
})
</script>

<template>
  <RouterLink v-if="props.block" :to="props.block.Link" class="orange--button" :class="['section', `section--mt-${block.spacingTop}`]">
    {{ props.block.Text }}
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M4.93388 2L11.9219 9L4.93388 16" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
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
