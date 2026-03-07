<script setup>
const { block } = defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <div class="top--container" :class="['section', `section--mt-${block.spacingTop}`]">
    <div class="top--title">
      {{ block?.Title }} <span>{{ block?.OrangeText }}</span>
    </div>

    <img class="top--main__img" src="@/assets/images/main-page/top-main-img.png" alt="Main Image" />

    <div class="top--main__particle--star"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 155 191" fill="none"><path d="M0 95.5C42.8021 95.5 77.5 52.7432 77.5 0C77.5 52.7432 112.198 95.5 155 95.5C112.198 95.5 77.5 138.257 77.5 191C77.5 138.257 42.8021 95.5 0 95.5Z" fill="#FFDCD6"/></svg></div>
    <div class="top--main__particle--chat"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 114 115" fill="none"><path d="M58.3595 114.984C89.2117 114.256 114 88.798 114 57.5C114 25.7436 88.4802 0 57 0C25.9742 0 0.737991 25.0058 0.0158935 56.1286L0 115L58.3595 114.984Z" fill="#FFE6B1"/></svg></div>
    <svg width="0" height="0" style="position:absolute">
      <filter id="outline-5" x="-20%" y="-20%" width="140%" height="140%">
        <feMorphology in="SourceAlpha" operator="dilate" radius="10" result="dilated"/>
        <feFlood flood-color="#FFDCD6" result="fill"/>
        <feComposite in="fill" in2="dilated" operator="in" result="stroke"/>
        <feMerge>
          <feMergeNode in="stroke"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </svg>
  </div>
</template>

<style scoped>
.top--container {
  width: 100vw;
  height: calc(100vh - 95px) !important;
  min-height: 730px;
  margin-left: calc(50% - 50vw);
  margin-right: calc(50% - 50vw);
  background: #FFF1E7;
  padding-top: 0 !important;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}
.top--title {
  color: #613714;
  font-size: 52px;
  font-weight: 500;
  line-height: 125%;
  width: 926px;
  text-align: center;
}
.top--title span { color: #FA6A41; }
.top--main__particle--star {
  position: absolute;
  width: 155px;
  height: 191px;
  top: 130px;
  margin-left: -1100px;
}
.top--main__particle--chat {
  position: absolute;
  width: 114px;
  height: 115px;
  top: 495px;
  margin-left: 1000px;
}
.top--main__img {
  display: none !important;
  position: absolute;
  bottom: 0;
  display: block;
  filter: url(#outline-5);
}
@media screen and (max-width: 1439px) {
  .top--container {
    height: 542px;
    padding-top: 50px;
  }
  .top--main__img {
    width: 764px;
    height: 324px;
  }
  .top--main__particle--star {
    width: 71px;
    height: 88px;
    top: 159px;
    margin-left: -550px;
  }
  .top--main__particle--chat {
    width: 57px;
    height: 58px;
    top: 470px;
    margin-left: 600px;
  }
  .top--title {
    width: 532px;
    font-size: 42px;
  }
}
@media screen and (max-width: 767px) {
    .top--container {
      height: 560px;
      padding-top: 40px;
    }
    .top--title {
      width: 100%;
      font-size: 32px;
      padding: 0 10px;
    }
    .top--main__img {
        min-width: 504px;
        height: 304px;
    }
    .top--main__particle--star {
      width: 89px;
      height: 88px;
      top: 204px;
      margin-left: -250px;
    }
    .top--main__particle--chat {
      width: 63px;
      height: 65px;
      top: 525px;
      margin-left: 240px;
    }
}
</style>
