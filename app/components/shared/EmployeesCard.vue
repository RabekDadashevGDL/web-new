<script setup>
    const props = defineProps({
        src: {type: String, default: ''},
        name: {type: String, default: ''},
        job: {type: String, default: ''},
        tele: {type: String, default: ''},
        email: {type: String, default: ''},
    })
</script>

<template>
    <div class="contactcard--container">
        <img class="contactcard--img" :src="props.src" alt="Contact Card">
        <div class="contactcard--info">
            <div class="contactcard--name" v-if="props.name">{{ props.name }}</div>
            <div class="contactcard--job" v-if="props.job">{{ props.job }}</div>
            <div class="contactcard--phone" v-if="props.tele"><span>Telefon:</span>{{ props.tele }}</div>
            <div class="contactcard--email" v-if="props.email"><span>Email:</span>{{ props.email }}</div>
        </div>
    </div>
</template>

<style scoped>
    .contactcard--container {
        width: 370px;
        padding: 10px;
        border-radius: 40px;
        box-shadow: 1px 1px 10px 0 rgba(0, 0, 0, 0.05);
        background-color: white;
    }
    .contactcard--img {
        width: 350px;
        height: 227px;
        border-radius: 30px;
        object-fit: cover;
    }
    .contactcard--info {
        padding: 15px;
        margin-top: 10px;
        overflow: hidden;
        word-wrap: break-word;
    }
    .contactcard--name {
        color: #613714;
        font-size: 20px;
        font-weight: 500;
        line-height: 140%; 
    }
    .contactcard--job {
        margin-top: 20px;
        color: #7F5C3D;
        font-family: "Montserrat", sans-serif;
        font-size: 20px;
        font-weight: 500;
        line-height: 140%;
    }
    .contactcard--phone {
        margin-top: 40px;
    }
    .contactcard--email {
        margin-top: 25px;
    }
    .contactcard--phone, .contactcard--email {
        color: rgba(127, 92, 61, 0.80);
        font-family: "Montserrat", sans-serif;
        font-size: 18px;
        line-height: 140%; 
        gap: 15px;
        display: flex;
        flex-direction: column;
    }
    .contactcard--phone span, .contactcard--email span {
        color: var(--Color-orange, #FA6A41);
        font-weight: 600;
    }
    @media screen and (max-width: 1439px) {
        .contactcard--container {
            width: 333px;
        }
    }
    @media screen and (max-width: 767px) {
        .contactcard--container {
            max-width: 333px;
            width: 100%;
        }
       .contactcard--img {
            width: 100%;
            height: auto;
            border-radius: 30px;
            object-fit: contain;
        }
        .contactcard--email {
            word-break: break-all;
        }
        .contactcard--info {
            padding: 10px;
            margin-top: 5px;
        }
    }
</style>
