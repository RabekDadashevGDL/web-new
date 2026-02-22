<script setup>
import OrangeButton from '~/ui/Buttons/OrangeButton.vue';

const { block } = defineProps({ block: { type: Object, required: true } })
</script>

<template>
    <div class="young--cards">
         <div v-for="card in block.LinkContainer" class="card--container">
            <div class="card--title">{{ card.Title }}</div>
            <div class="card--text">{{ card.Text }}</div>
            <div class="card--button">
                <OrangeButton :block="{Link: card.Button_Link, Text: card.Button_Text}"/>
            </div>
        </div>
    </div>
</template>

<style scoped>
.young--container {
    width: 1160px;
    margin: 0 auto;
}
.young--cards {
    gap: 25px;
    display: flex;
    flex-wrap: wrap;
    margin-top: 50px;
}
.card--container {
    display: flex;
    flex-direction: column;
    width: 370px;
    padding: 30px;
    padding-right: 25px;
    border-radius: 40px;
    background: #FFF;
    box-shadow: 1px 1px 10px 0 rgba(0, 0, 0, 0.05);
}
.card--title {
    color: #613714;
    font-size: 24px;
    font-weight: 500;
    line-height: 140%;
}
.card--text {
    margin-top: 30px;
    color: #7F5C3D;
    font-family: "Montserrat", sans-serif;
    font-size: 16px;
    line-height: 140%;
}
.card--button {
    margin-top: auto;
    padding-top: 50px;
    align-items: end;
    width: fit-content;
}
@media screen and (max-width: 1439px) {
    .young--container {
        width: 100%;
        padding: 0 39px;
    }
    .card--container {
        width: 333px;
    }
    .card--button {
        padding-top: 40px;
    }
}
@media screen and (max-width: 767px) {
    .young--container {
        padding: 0 16px;
    }
    .young--cards {
        justify-content: center;
    }
    .card--title {
        font-size: 22px;
    }
}
</style>