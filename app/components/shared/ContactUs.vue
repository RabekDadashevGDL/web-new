<script setup>
const { block } = defineProps({ block: { type: Object, required: true } })
</script>

<template>
    <div class="contact__container" :class="['section', `section--mt-${block.spacingTop}`]">
        <div class="contact__title">{{ block.Title }}</div>
        <div class="contact__info">
            <div class="info__container" v-if="block.Email">
                <div class="info__title">Email:</div>
                <div class="info__text">{{ block.Email }}</div>
            </div>
            <div class="info__container"  v-if="block.Phone">
                <div class="info__title">Telefon:</div>
                <div class="info__text">{{ block.Phone }}</div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.contact__container {
    width: 100%;
    padding: 40px;
    border-radius: 30px;
    border: 1.5px solid rgba(250, 106, 65, 0.50);
    display: flex;
    align-items: center;
}
.contact__title {
    color: #613714;
    font-size: 22px;
    font-weight: 500;
    line-height: 140%; 
}
.contact__info {
    margin-left: 165px;
    display: flex;
    gap: 97px;
}
.info__container {
    gap: 18px;
    display: flex;
    flex-direction: column;
}
.info__title {
    color: #FA6A41;
    font-family: "Montserrat", sans-serif;
    font-size: 18px;
    font-weight: 600;
    line-height: 140%; 
}
.info__text {
    color: #7F5C3D;
    font-family: "Montserrat", sans-serif;
    font-size: 18px;
    line-height: 140%; 
}
 @media screen and (max-width: 1439px) {
    .contact__container {
        padding: 30px;
    }
    .contact__info {
        margin-left: auto;
        flex-direction: column;
        gap: 30px;
    }
}
@media screen and (max-width: 767px) {
    .contact__container {
        flex-direction: column;
        align-items: flex-start;
        gap: 35px;
    }
    .info__container {
        word-break: break-word;
    }
    .contact__info {
        margin-left: unset;
        flex-direction: column;
        gap: 30px;
    }
}
</style>