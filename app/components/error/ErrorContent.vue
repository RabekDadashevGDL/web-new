<script setup>
const baseUrl = import.meta.env.VITE_STRAPI_API_URL 
const { block } = defineProps({ block: { type: Object, required: true } })
</script>

<template>
    <div class="errorpage" :class="['section', `section--mt-${block.spacingTop}`]">
        <img class="errorpage--icon" :src="baseUrl + block.ErrorIcon.url" alt="Error Icon">
        <div class="errorpage--title">{{ block.Title }}</div>
        <div class="errorpage--text">{{ block.Text }}</div>
        <RouterLink :to="block.Button_Link" class="errorpage--button">{{ block.Button_Text }}</RouterLink>
    </div>
</template>

<style scoped>
.errorpage {
    margin-left: auto;
    margin-right: auto;
    width: 592px;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.errorpage--icon {
    width: 500px;
    height: 264px;
}

.errorpage--title {
    margin-top: 65px;
    color: #613714;
    text-align: center;
    font-size: 40px;
}

.errorpage--text {
    margin-top: 40px;
    color: #7F5C3D;
    text-align: center;
}

.errorpage--button {
    border-radius: 100px;
    margin-top: 60px;
    background-color: #FA6A41;
    padding: 20px 80px;
    color: #FFFCF9;
    font-weight: 500;
    line-height: 29.02px; /* 181.376% */
}

@media screen and (max-width: 767px) {
.errorpage {
    width: 100%;
}
.errorpage--icon {
    width: 90%;
    height: auto;
}
.errorpage--title {
    margin-top: 45px;
    font-size: 30px;
}

.errorpage--button {
    padding: 20px 60px;
}
}
</style>