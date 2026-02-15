<script setup>
const { block } = defineProps({ block: { type: Object, required: true } })

const baseUrl = import.meta.env.VITE_API_URL 
</script>

<template>
    <div class="currentjobitem--contact__container" v-html="block.ContactInfo">
        
    </div>
    <!-- <div class="currentjobitem--contact__content">
        <div class="currentjobitem--contact__title">{{ item.FirstContact_Title }}</div>
        <div class="currentjobitem--contact__texts">
            <div class="currentjobitem--contact__text">
                <div class="currentjobitem--contact__mintitle">{{ item.FirstContact_Address_Title }}</div>
                <div class="currentjobitem--contact__subtext">{{ item.FirstContact_Address_Text }}</div>
            </div>
            <div class="currentjobitem--contact__text">
                <div class="currentjobitem--contact__mintitle">{{ item.FirstContact_Phone_Title }}</div>
                <div class="currentjobitem--contact__subtext">{{ item.FirstContact_Phone_Text }}</div>
            </div>
            <div class="currentjobitem--contact__text">
                <div class="currentjobitem--contact__mintitle">{{ item.FirstContact_Email_Title }}</div>
                <div class="currentjobitem--contact__subtext">{{ item.FirstContact_Email_Text }}</div>
            </div>
        </div>
    </div>
    <div class="currentjobitem--contact__content">
        <div class="currentjobitem--contact__title">{{ item.SecondContact_Title }}</div>
        <div class="currentjobitem--contact__texts">
            <div class="currentjobitem--contact__text">
                <div class="currentjobitem--contact__mintitle">{{ item.SecondContact_Phone_Title }}</div>
                <div class="currentjobitem--contact__subtext">{{ item.SecondContact_Phone_Text }}</div>
            </div>
            <div class="currentjobitem--contact__text">
                <div class="currentjobitem--contact__mintitle">{{ item.SecondContact_Email_Title }}</div>
                <div class="currentjobitem--contact__subtext">{{ item.SecondContact_Email_Text }}</div>
            </div>
        </div>
    </div> -->
</template>

<style scoped>
.currentjobitem--contact__container {
    width: 100%;
    display: flex;
    padding: 40px;
    gap: 256px;
    border-radius: 50px;
    border: 1px solid rgba(250, 106, 65, 0.50);
    margin-top: 50px;
}
.currentjobitem--contact__content {
    display: flex;
    flex-direction: column;
    gap: 40px;
}
:deep(h3) {
    font-family: "Unbounded", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
    color: #613714;
    font-size: 22px;
    font-weight: 500;
    line-height: 140%; /* 30.8px */
}
.currentjobitem--contact__texts {
    display: flex;
    flex-direction: column;
    gap: 25px;
}
.currentjobitem--contact__text {
    display: flex;
    flex-direction: column;
    gap: 18px;
}
:deep(span) {
    color: #FA6A41;
    font-family: "Montserrat", sans-serif;
    font-size: 18px;
    font-weight: 600;
    line-height: 140%; /* 25.2px */
    margin-top: 7px;
    margin-bottom: 3px;
}
:deep(div) {
    color: #7F5C3D;
    font-family: "Montserrat", sans-serif;
    font-size: 18px;
    line-height: 140%; /* 25.2px */
}
@media screen and (max-width: 1439px) {
    .currentjobitem--contact__container {
            flex-direction: column;
            gap: 60px;
        }
}
@media screen and (max-width: 767px) {
    .currentjobitem--contact__container {
            padding: 25px 20px;
        }
        .currentjobitem--contact__title {
            font-size: 20px;
            word-break: break-word;
        }
}
</style>