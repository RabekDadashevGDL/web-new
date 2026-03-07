<script setup>
import ContactForm from '~/ui/ContactForm.vue';

const { block } = defineProps({ block: { type: Object, required: true } })
</script>

<template>
    <div class="formcontent__container" :class="['section', `section--mt-${block.spacingTop}`]">
        <div id="reach-us" class="reach-us"></div>
        <div class="formcontent__content">
            <div class="formcontent__title" v-if="block.FormTitle">{{ block.FormTitle }}</div>
            <div class="formcontent__text" v-if="block.FormText">{{ block.FormText }}</div>
        </div>
        <div class="contacts--form">
            <ContactForm 
                :FormFirstInput_placeholder="block.FormFirstInput_placeholder" 
                :FormSecondInput_placeholder="block.FormSecondInput_placeholder"
                :FormThirdInput_placeholder="block.FormThirdInput_placeholder"
                :FormFourthInput_placeholder="block.FormFourthInput_placeholder"
                :FormTerms="block.FormTerms"
                :FormButton="block.FormButton"
            />
        </div>
    </div>
</template>

<style scoped>
.formcontent__container {
    width: 1160px;
    display: flex;
    justify-content: space-between;
    position: relative;
}
.reach-us {
    position: absolute;
    top: -200px;
}
.formcontent__content {
    width: 427px;
}
.formcontent__title {
    color: #613714;
    font-size: 42px;
    font-weight: 500;
    line-height: 130%; 
}
.formcontent__text {
    margin-top: 44px;
    color: #7F5C3D;
    font-family: "Montserrat", sans-serif;
    font-size: 18px;
    line-height: 140%; 
}
.contacts--form {
    width: 593px;
}
@media screen and (max-width: 1439px) {
    .formcontent__container {
        width: 100%;
        align-items: center;
        flex-direction: column;
        gap: 60px;
    }
    .formcontent__content {width: 100%;}
    .formcontent__title {font-size: 36px;}
    .formcontent__text {margin-top: 40px;}
    .contacts--form {
        width: 100%;
        max-width: 690px;
    }
}
@media screen and (max-width: 767px) {
    .formcontent__title {font-size: 28px;}
}
</style>