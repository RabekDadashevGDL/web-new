<script setup>
const baseUrl = import.meta.env.VITE_API_URL 
const { block } = defineProps({ block: { type: Object, required: true } })
console.log('block')

console.log(block)
</script>

<template>
    <div v-if="block.OnlyText" class="youngitem--content__container" :class="['section', `section--mt-${block.spacingTop}`]">
        <div class="youngitem--text__container" v-html="block.Text"></div>
    </div>

    <div v-else-if="block.Reverse" class="youngitem--content__container" :class="['section', `section--mt-${block.spacingTop}`]">
        <div class="youngitem--text__container" style="background-color: white;" v-html="block.Text"></div>
        <img :src="baseUrl + block.Image.url" alt="Team Image">
    </div>

    <div v-else class="youngitem--content__container" :class="['section', `section--mt-${block.spacingTop}`]">
        <img :src="baseUrl + block.Image.url" alt="Team Image">
        <div class="youngitem--text__container" v-html="block.Text"></div>
    </div>

</template>

<style>
.youngitem--content__container {
    display: flex;
    gap: 25px;
}
.youngitem--content__container img {
    width: 370px;
    border-radius: 40px;
    object-fit: cover;
}
.youngitem--text__container {
    display: flex;
    flex-direction: column;
    padding: 40px;
    border-radius: 50px;
    background: #FFF3EB;
}
.youngitem--text__container h3 {
    color: #613714;
    font-size: 24px;
    font-weight: 500;
    line-height: 140%; /* 33.6px */
}
.youngitem--text__container span {
    margin-top: 35px;
    color: #7F5C3D;
    font-family: "Montserrat", sans-serif;
    font-size: 16px;
    line-height: 140%; /* 22.4px */
}
@media screen and (max-width: 1439px) {
    .youngitem--content__container {
        flex-direction: column;
        align-items: center;
    }
    .youngitem--content__container img {
        width: 100% !important;
    }
}
@media screen and (max-width: 767px) {
    .youngitem--text__container {
        padding: 30px;
    }
    .youngitem--text__container h3 {
        font-size: 22px;
    }
    .youngitem--text__container span {
        margin-top: 25px;
    }
}
</style>