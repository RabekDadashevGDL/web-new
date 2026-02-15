<script setup>
const { block } = defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <div class="news--date" :class="['section', `section--mt-${block.spacingTop}`]">{{ block.DateNum }}</div>
</template>

<style>
.news--date {
    color: var(--Color-orange, #FA6A41);
    font-family: "Montserrat", sans-serif;
        line-height: 140%; /* 22.4px */
}
@media screen and (max-width: 767px) {
    .news--date {
        font-size: 14px;
    }
}
</style>