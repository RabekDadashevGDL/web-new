<script setup>
import OrangeButton from '@/ui/Buttons/OrangeButton.vue';
import { computed } from 'vue'
import { useHomeStore } from '@/stores/content' 

const store = useHomeStore()

const content = computed(() => store.item)
let url = import.meta.env.VITE_API_URL;
const { block } = defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <div class="work--container">
    <img class="work--image" :src="url + content.WorkImage.url" alt="kids">
    <div class="work--content">
        <div class="work--item">
            <div class="work--title">{{ content.WorkTitle }}</div>
            <div class="work--text">{{ content.WorkText }}</div>
            <div class="work--button">
                <OrangeButton href="/about" :buttonText="content.WorkButton"/>
            </div>
        </div>
        <div class="work--particle">
            <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 266 251" fill="none">
                <path d="M186.343 -103.971C180.088 -106.676 176.261 -106.676 170.006 -103.971C148.494 -94.6696 158.623 -15.4975 167.144 33.4843C148.554 -12.6269 115.409 -85.2369 92.2272 -81.7966C85.4862 -80.7962 82.234 -78.7777 78.3457 -73.181C66.0975 -55.5514 107.317 -2.11252 139.745 35.2738C101.074 4.38909 46.0068 -34.6285 28.8886 -21.6751C23.4543 -17.5629 21.5694 -14.2315 20.8434 -7.45546C18.494 14.4697 83.7718 42.4756 130.502 59.6232C81.3863 51.5363 10.7806 43.7663 2.02862 64.0058C-0.676205 70.261 -0.676206 74.0886 2.02862 80.3437C10.7806 100.583 81.3862 92.8133 130.502 84.7263C83.7717 101.874 18.494 129.88 20.8433 151.805C21.5694 158.581 23.4542 161.912 28.8886 166.025C46.0067 178.978 101.073 139.961 139.745 109.076C107.316 146.463 66.0973 199.901 78.3455 217.531C82.2338 223.127 85.4859 225.146 92.227 226.146C115.409 229.586 148.554 156.975 167.144 110.864C158.623 159.846 148.494 239.019 170.006 248.321C176.261 251.026 180.088 251.026 186.343 248.321C207.855 239.019 197.725 159.84 189.204 110.859C207.793 156.97 240.94 229.587 264.123 226.146C270.864 225.146 274.116 223.127 278.005 217.531C290.253 199.901 249.034 146.463 216.606 109.076C255.277 139.961 310.343 178.978 327.462 166.025C332.896 161.912 334.781 158.581 335.507 151.805C337.856 129.88 272.579 101.874 225.849 84.7265C274.964 92.8134 345.569 100.583 354.321 80.3437C357.026 74.0886 357.026 70.261 354.321 64.0058C345.569 43.7665 274.964 51.5361 225.849 59.623C272.579 42.4754 337.856 14.4697 335.507 -7.45546C334.781 -14.2315 332.896 -17.5629 327.461 -21.6751C310.343 -34.6285 255.276 4.38914 216.605 35.2738C249.033 -2.11245 290.253 -55.5514 278.004 -73.181C274.116 -78.7777 270.864 -80.7962 264.123 -81.7966C240.94 -85.237 207.793 -12.6216 189.204 33.4893C197.725 -15.4921 207.855 -94.6693 186.343 -103.971Z" fill="#FFEADB"/>
            </svg>
        </div>
    </div>
  </div>
</template>

<style scoped>
    .work--container {
        display: flex;
        align-items: center;
        gap: 25px;
    }
    .work--image {
        width: 568px;
        height: 463px;
        border-radius: 50px;
        object-fit: cover;
    }
    .work--content {
        width: 567px;
        min-height: 463px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        border-radius: 50px;
        background: #FFF1E7;
        padding: 30px 74px;
        position: relative;
        overflow: hidden;
    }
    .work--item {
        position: relative;
        z-index: 1;
    }
    .work--title {
        color: #613714;
        font-size: 42px;
        font-weight: 500;
        line-height: 140%; 
    }
    .work--text {
        color: #7F5C3D;
        text-align: justify;
        font-family: "Monsterrat", sans-serif;
        font-size: 18px;
        line-height: 140%; 
        margin: 44px 0 60px 0;
    }
    .work--button {
        width: 222px;
        margin: 0 auto;
    }
    .work--particle {
        position: absolute;
        width: 356px;
        height: 356px;
        top: -106px;
        right: -96px;
        z-index: 0;
    }
    @media screen and (max-width: 1439px) {
        .work--container {
            flex-direction: column;
        }
        .work--image {
            width: 690px;
            height: 325px;
        }
        .work--content {
            width: 690px;
            height: 377px;
            padding: 0 82px;
        }
        .work--title {
            text-align: center;
            font-size: 36px;
        }
        .work--text {
            margin: 40px 0 50px 0;
        }
        .work--particle {
            top: -62px;
            right: -11px;
        }
    }
    @media screen and (max-width: 1439px) {
        .work--container {
            gap: 20px;
            padding: 0 16px;
        }
        .work--image {
            width: 100%;
        }
        .work--content {
            width: 100%;
            height: auto;
            padding: 40px 22px;
        }
        .work--title {
            text-align: center;
            font-size: 28px;
        }
    }
</style>