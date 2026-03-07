<script setup>
    const props = defineProps({
        src: {type: String, default: ''},
        text: {type: String, default: ''},
        greytext: {type: String, default: ''},
        href: {type: String, default: ''},
    })
</script>

<template>
    <div class="card--container">
        <img class="card--img" :src="props.src" alt="Card Image">
        <div class="card--text">{{ props.text }} <span>{{ greytext }}</span></div>
        <router-link :to="href">Mehr
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" fill="none">
                <path d="M4.93388 2L11.9219 9L4.93388 16"
                    stroke="currentColor" stroke-width="1.3"
                    stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </router-link>
    </div>
</template>

<style scoped>
    .card--container {
        gap: 20px;
        width: 100%;
        padding: 10px;
        border-radius: 40px;
        background: #FFF;
        box-shadow: 1px 1px 10px 0 rgba(0, 0, 0, 0.05);
        display: flex;
        align-items: center;
    }
    .card--img {
        width: 360px;
        height: 174px;
        object-fit: cover;
        border-radius: 30px;
    }
    .card--text {
        margin-left: 20px;
        color: #613714;
        font-size: 24px;
        font-weight: 500;
        line-height: 140%; 
    }
    .card--text span {
        color: rgba(139, 103, 71, 0.70);
    }
    .card--container a {
        margin-left: auto;
        gap: 8px;
        color: #FA6A41;
        font-family: "Montserrat", sans-serif;
        font-size: 16px;
        font-weight: 500;
        line-height: 125%;
        display: flex;
        align-items: center;
    }
    .card--container svg {
        max-width: 18px;
        min-width: 18px;
        height: 18px;
    }
    .card--container a:hover {
        color: #FF8562;
    }
    .card--container a:active {
        color: #D85D3A;
    }
    @media screen and (max-width: 1439px) {
        .card--container {
            width: 100%;
        }
        .card--img {
            width: 233px;
            height: 174px;
        }
        .card--text {
            font-size: 19px;
            margin-left: 0px;
        }
    }
    @media screen and (max-width: 767px) {
        .card--container {
            flex-direction: column;
        }
        .card--img {
            width: 100%;
            height: 189px;
            border-radius: 30px;
        }
        .card--text {
            word-break: break-word;
        }
        .card--container a {
            margin-top: 10px;
            margin-right: auto;
            margin-left: unset;
            margin-bottom: 15px;
        }
    }
</style>
