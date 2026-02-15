<script setup>
const { block } = defineProps({ block: { type: Object, required: true } })
</script>

<template>
    <div class="solo--text" :class="['section', `section--mt-${block.spacingTop}`]" v-html="block.Text"></div>
</template>

<style>
.solo--text {
    color: #7F5C3D;
    font-family: "Montserrat", sans-serif;
    font-size: 18px;
    line-height: 140%; /* 25.2px */
    display: flex;
    flex-direction: column;
    gap: 30px;
}
@media screen and (max-width: 767px) {
    .solo--text {
        font-size: 16px;
        gap: 20px;
    }
}
</style>