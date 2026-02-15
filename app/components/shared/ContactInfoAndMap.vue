<script setup>
const { block } = defineProps({ block: { type: Object, required: true } })
</script>

<template>
    <div class="contactinfo--address" :class="['section', `section--mt-${block.spacingTop}`]">
        <div class="contactinfo--address__contact">
            <div class="contactinfo--address__contact--title">{{ block.Title }}</div>
            <div class="contactinfo--address__contact--content" v-html="block.Info"></div>
        </div>
        <div class="contactinfo--address__google">
            <iframe
                :src="block.GoogleMap"
                width="100%"
                height="450"
                style="border:0;"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade">
            </iframe>
        </div>
    </div>
</template>

<style>
.contactinfo--address {
    margin-top: 140px;
    display: flex;
    gap: 99px;
}
.contactinfo--address__contact--title {
    color: #613714;
    font-size: 42px;
    font-weight: 500;
    line-height: 130%; /* 54.6px */
}
.contactinfo--address__contact--content {
    margin-top: 80px;
    display: flex;
    flex-direction: column;
    gap: 30px;
}
.contactinfo--address__contact--content span {
    display: flex;
    flex-direction: column;
    gap: 20px;
    color: #7F5C3D;
    font-family: "Montserrat", sans-serif;
    font-size: 18px;
    line-height: 140%; /* 25.2px */
}
.contactinfo--address__contact--content h3 {
    color: var(--Color-orange, #FA6A41);
}
.contactinfo--address__google {
    width: 691px;
    height: 409px;
    border-radius: 50px;
}
@media screen and (max-width: 1439px) {
    .contactinfo--address {
        gap: 60px;
        margin-top: 80px;
        flex-direction: column;
    }
    .contactinfo--address__contact--title {
        font-size: 36px;
    }
    .contactinfo--address__contact--content {
        margin-top: 40px;
    }
    .contactinfo--address__contact--content span {
        gap: 18px;
        word-break: break-word;
    }
    .contactinfo--address__google {
        width: 100%;
        height: auto;
    }
}
@media screen and (max-width: 767px) {
    .contactinfo--address {
        gap: 50px;
        margin-top: 65px;
    }
    .contactinfo--address__contact--title {
        font-size: 28px;
        word-break: break-word;
    }
    .contactinfo--address__contact--content span {
        gap: 18px;
        word-break: break-word;
    }
    .contactinfo--address__google {
        width: 100%;
        height: auto;
    }
}
</style>