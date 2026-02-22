<script setup>
const { block } = defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <h2 class="title" :class="['section', `section--mt-${block.spacingTop}`]">
    {{ block.Title }}
    <span v-if="block.BrownText">{{ block.BrownText }}</span>
  </h2>
</template>

<style>
.title {
    color: #613714;
    font-size: 42px;
    font-weight: 500;
    line-height: 140%;
}

.title span {
    color: rgba(127, 92, 61, 0.70);
}
@media screen and (max-width: 1439px) {
    .title {
        font-size: 36px;
    }
}
@media screen and (max-width: 767px) {
    .title {
        font-size: 28px;
    }
}
</style>