<script setup>
import OrangeButton from '@/ui/Buttons/OrangeButton.vue';

const props = defineProps({
  src: {type: String, default: ''},
  text: {type: String, default: ''},
  buttonHref: {type: String, default: ''},
  buttonText: {type: String, default: ''}
})
</script>

<template>
    <div class="sponsor--container">
        <img class="sponsor--img" :src="props.src" alt="sponsor-img">
        <div class="sponsor--text">{{ props.text }}</div>
        <div class="sponsor--button">
            <OrangeButton :block="{Link: props.buttonHref, Text: props.buttonText}"/>
        </div>
    </div>
</template>

<style scoped>
    .sponsor--container {
        width: 370px;
        min-height: 355px;
        padding: 30px;
        display: flex;
        flex-direction: column;
        border-radius: 40px;
        background: #FFF;
        box-shadow: 1px 1px 10px 0 rgba(0, 0, 0, 0.05);
    }
    .sponsor--img {
        width: 100%;
        height: 110px;
        object-fit: contain;
    }
    .sponsor--text {
        margin-top: 20px;
        color: #7F5C3D;
        font-family: "Montserrat", sans-serif;
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 140%; /* 22.4px */
    }
    .sponsor--button {
        margin-top: auto;
        width: fit-content;
    }
    @media screen and (max-width: 1439px) {
        .sponsor--container {
            width: 333px;
        }
    }
    @media screen and (max-width: 767px) {
        .crumbs--container {
            margin-top: 20px;
            padding: 0 16px;
        }
    }
</style>
