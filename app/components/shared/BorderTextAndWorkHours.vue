<script setup>
const baseUrl = import.meta.env.VITE_API_URL 
const { block } = defineProps({ block: { type: Object, required: true } })
console.log('block')

console.log(block)
</script>

<template>
    <div class="youngitem--content__container" :class="['section', `section--mt-${block.spacingTop}`]">
        <div class="youngitem--text__container" v-html="block.Text"></div>
        <div class="youngitem--worktime__container" v-html="block.WorkHours"></div>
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
.youngitem--worktime__container {
    width: fit-content;
    height: fit-content;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 35px;
    padding: 60px;
    border-radius: 50px;
    background: #FFF;
}
.youngitem--worktime__container h3 {
    color: #613714;
    font-size: 24px;
    font-weight: 500;
    line-height: 140%; /* 33.6px */
}
.youngitem--worktime__container ul {
    display: flex;
    flex-direction: column;
    gap: 18px;
    color: #613714;
    font-family: "Montserrat", sans-serif;
    font-size: 16px;
    line-height: 145%; 
    text-wrap: nowrap;
    list-style: none;
    padding-left: 0;
    margin: 0; 
}
.youngitem--worktime__container span {
    color: var(--Color-orange, #FA6A41);
}

@media screen and (max-width: 767px) {
   .youngitem--worktime__container {
        max-width: 100%;
        padding: 40px;
   }
   .youngitem--worktime__container h3 {
    font-size: 20px;
   }
}
</style>