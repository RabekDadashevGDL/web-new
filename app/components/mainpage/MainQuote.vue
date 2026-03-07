<script setup>
import OrangeButton from '@/ui/Buttons/OrangeButton.vue'
const { block } = defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <div class="wrap" :class="['section', `section--mt-${block.spacingTop}`]">
    <div class="container">
      <img class="quote" src="@/assets/images/main-page/quotes.png" alt="quote">
      <h1 class="main--text" v-html="block.Text"></h1>
      <img class="quote second--quote" src="@/assets/images/main-page/quotes.png" alt="quote">
    </div>
    <OrangeButton :buttonText="content?.MissionButton" href="/about/mission"/>
  </div>
</template>


<style scoped>
    .wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 80px;
    }
    .container {
        display: flex;
        width: 1160px;
        justify-content: space-between;
        color: #613714;
        text-align: center;
        font-size: 38px;
        line-height: 140%; 
    }
    .main--text {
        padding: 18px 0 18px 0;
        font-size: 38px;
        line-height: 140%; 
    }
    :deep(.main--text span) {
        background-color: #FFE7E3;
        padding: 0 18px;
        border-radius: 28px;
    }
    .quote {
        width: 40px;
        height: 34px;
        align-self: flex-start;
    }
    .second--quote {
        align-self: flex-end;
        transform: rotate(180deg);
    }
    @media screen and (max-width: 1439px) {
        .wrap {
            gap: 50px;
        }
        .container {
            width: 690px;
            font-size: 26px;
        }
        .main--text {
            font-size: 26px;
        }
        .quote {
            width: 16px;
            height: 14px;
        }
    }
    @media screen and (max-width: 767px) {
        .container {
            width: 100%;
            padding: 0 16px;
            font-size: 19px;
        }
        .main--text {
            font-size: 19px;
        }
    }
</style>
