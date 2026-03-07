<script setup>
const { block } = defineProps({ block: { type: Object, required: true } })

const baseUrl = import.meta.env.VITE_STRAPI_API_URL 
const imgPath = block?.SingleImage?.url

const src = computed(() => (imgPath ? baseUrl + imgPath : ''))
</script>

<template>
  <img
    v-if="src"
    class="solo--image"
    :class="['section', `section--mt-${block.spacingTop}`]"
    :src="src"
    alt="Single Image"
  >
</template>

<style>
.solo--image {
    width: 100%;
    height: auto;
    border-radius: 60px;
}
</style>