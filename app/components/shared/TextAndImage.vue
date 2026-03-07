<script setup>
const { block } = defineProps({ block: { type: Object, required: true } })
const baseUrl = import.meta.env.VITE_STRAPI_API_URL 
</script>

<template>
    <div class="association--title__container" :class="['section', `section--mt-${block.spacingTop}`]">
        <div class="association--title__container--text">
            <div class="association--title__text" v-html="block.Text"></div>
        </div>
        <img class="association--title__container--img" :src="baseUrl + block.Image.url" alt="Association Image">
    </div>
</template>

<style scoped>
.association--title__container {
    width: 100%;
    display: flex;
    gap: 98px;
    margin-top: 50px;
}
.association--title__container--text {
    display: flex;
    flex-direction: column;
    gap: 40px;
}
.association--title__text {
    color: #7F5C3D;
    font-family: "Montserrat", sans-serif;
    font-size: 18px;
    line-height: 140%;
}
.association--title__container--img {
    min-width: 469px;
    object-fit: cover;
    border-radius: 50px;
}
@media screen and (max-width: 1439px) {
    .association--title__container {
        flex-direction: column;
        gap: 50px;
    }
    .association--title__container--img {
        min-width: auto;
        height: 324px;
    }
}
@media screen and (max-width: 767px) {
    .association--title__container {
        margin-top: 40px;
        gap: 35px;
    }
    .association--title__container--text {
        gap: 30px;
    }
}
</style>