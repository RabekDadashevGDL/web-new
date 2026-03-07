<script setup>
import OrangeButton from '@/ui/Buttons/OrangeButton.vue'
const { block } = defineProps({ block: { type: Object, required: true } })
</script>

<template>
    <div class="job--title" :class="['section', `section--mt-${block.spacingTop}`]">
        <span>{{ block.Title }}</span>
        <span class="button">
            <OrangeButton :block="{Link: block.Button_Link, Text: block.Button_Text}"/>
        </span>
    </div>
</template>

<style scoped>
.job--title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: #613714;
    text-align: center;
    font-size: 42px;
    font-weight: 500;
    line-height: 140%; 
}
@media screen and (max-width: 1439px) {
    .job--title {
        font-size: 36px;
    }
}
@media screen and (max-width: 767px) {
    .job--title {
        font-size: 28px;
    }
    .button {
        display: none;
    }
}
</style>