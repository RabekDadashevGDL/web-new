<script setup>
import { ref, computed, watch, nextTick } from 'vue'

const { block } = defineProps({ block: { type: Object, required: true } })
const baseUrl = import.meta.env.VITE_API_URL 

let slides = block.Slides.map((el) => baseUrl + el.url);

const current = ref(0)
const count = computed(() => slides.length)
const normSrc = s => (typeof s === 'string' ? s : s?.src || '')
const normAlt = s => (typeof s === 'string' ? '' : s?.alt || '')

const wrap = n => (count.value ? (n + count.value) % count.value : 0)
const next = () => (current.value = wrap(current.value + 1))
const prev = () => (current.value = wrap(current.value - 1))
const goTo = i => (current.value = wrap(i))

const thumbsWrapRef = ref(null)

watch(current, async (i) => {
  await nextTick()
  const wrap = thumbsWrapRef.value
  if (!wrap) return

  const items = wrap.querySelectorAll('.thumb')
  const item = items[i]
  if (!item) return

  item.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
})
watch(count, (n) => { if (!n) current.value = 0; else if (current.value >= n) current.value = 0 })
</script>

<template>
  <div class="slider" :class="['section', `section--mt-${block.spacingTop}`]">
    <div class="current--slide">
      <img v-if="count" :src="normSrc(slides[current])" :alt="normAlt(slides[current])" draggable="false" />
      <button class="nav prev" type="button" @click="prev"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" fill="none"><path d="M12.1137 20.3824L25.6978 33.3255C25.9245 33.5416 26.2256 33.6621 26.5388 33.6621C26.8519 33.6621 27.1531 33.5416 27.3797 33.3255L27.3943 33.3109C27.5046 33.2061 27.5924 33.08 27.6524 32.9403C27.7124 32.8005 27.7433 32.6501 27.7433 32.498C27.7433 32.3459 27.7124 32.1954 27.6524 32.0556C27.5924 31.9159 27.5046 31.7898 27.3943 31.6851L14.6023 19.4976L27.3943 7.31494C27.5046 7.2102 27.5924 7.08411 27.6524 6.94436C27.7124 6.80461 27.7433 6.65412 27.7433 6.50204C27.7433 6.34995 27.7124 6.19946 27.6524 6.05971C27.5924 5.91996 27.5046 5.79388 27.3943 5.68913L27.3797 5.6745C27.1531 5.45843 26.8519 5.33789 26.5388 5.33789C26.2256 5.33789 25.9245 5.45843 25.6978 5.6745L12.1137 18.6176C11.9942 18.7315 11.8991 18.8684 11.8341 19.02C11.7691 19.1717 11.7356 19.335 11.7356 19.5C11.7356 19.665 11.7691 19.8283 11.8341 19.98C11.8991 20.1317 11.9942 20.2686 12.1137 20.3824Z" fill="#FA6A41"/></svg></button>
      <button class="nav next" type="button" @click="next"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" fill="none"><path d="M26.8863 20.3824L13.3022 33.3255C13.0755 33.5416 12.7744 33.6621 12.4612 33.6621C12.1481 33.6621 11.8469 33.5416 11.6203 33.3255L11.6057 33.3109C11.4954 33.2061 11.4076 33.08 11.3476 32.9403C11.2876 32.8005 11.2567 32.6501 11.2567 32.498C11.2567 32.3459 11.2876 32.1954 11.3476 32.0556C11.4076 31.9159 11.4954 31.7898 11.6057 31.6851L24.3977 19.4976L11.6057 7.31494C11.4954 7.2102 11.4076 7.08411 11.3476 6.94436C11.2876 6.80461 11.2567 6.65412 11.2567 6.50204C11.2567 6.34995 11.2876 6.19946 11.3476 6.05971C11.4076 5.91996 11.4954 5.79388 11.6057 5.68913L11.6203 5.6745C11.8469 5.45843 12.1481 5.33789 12.4612 5.33789C12.7744 5.33789 13.0755 5.45843 13.3022 5.6745L26.8863 18.6176C27.0058 18.7315 27.1009 18.8684 27.1659 19.02C27.2309 19.1717 27.2644 19.335 27.2644 19.5C27.2644 19.665 27.2309 19.8283 27.1659 19.98C27.1009 20.1317 27.0058 20.2686 26.8863 20.3824Z" fill="#FA6A41"/></svg></button>
    </div>

    <div class="thumbs-wrap" ref="thumbsWrapRef">
      <div class="thumbs">
        <button
          v-for="(slide, index) in slides"
          :key="'slide_'+index"
          class="thumb"
          :class="{ active: index === current }"
          type="button"
          @click="goTo(index)"
        >
          <img :src="normSrc(slide)" :alt="normAlt(slide)" draggable="false" />
        </button>
      </div>
    </div>

  </div>
</template>

<style scoped>
.slider { position: relative; display: grid; gap: 16px; width: 1160px;}

.current--slide {
  height: 420px; border-radius: 24px; overflow: hidden; background: #eee;
}
.current--slide img { width: 100%; height: 100%; object-fit: cover; display: block; }
.nav {
  position: absolute; 
  bottom: 51px;
  cursor: pointer;
  width: 39px;
  height: 39px;
  padding: 0;
}
.nav.prev { left: 30px; } .nav.next { right: 30px; }

.thumbs-wrap{
  width: 962px;
  margin: 0 auto;
  overflow-x: auto;
  scrollbar-width: none;
}
.thumbs-wrap::-webkit-scrollbar{ display:none; }

.thumbs{
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: max-content;
  gap: 25px;
  padding: 4px;

  width: max-content;   /* ширина по контенту */
  margin: 0 auto;       /* центр если контента мало */
}

.thumbs::-webkit-scrollbar { display: none; } 

.thumb {
  left: 0;
  width: 172px; height: 141px; padding: 0; border: 3px solid transparent;
  border-radius: 16px; overflow: hidden; background: #fff; cursor: pointer;
}
.thumb.active { border-color: #ef8a64; }
.thumb img { width: 100%; height: 100%; object-fit: cover; display: block; border-radius: 13px; }
@media screen and (max-width: 1439px) {
  .slider { width: 100%; }
  .current--slide {
    width: 100%;
    height: 324px;
  }
  .thumbs-wrap { width: 551px; }
  .thumb {
    width: 167px;
    height: 113px;
  }
  .nav { bottom: 47px; }
  .nav.prev { left: 25px; } .nav.next { right: 20px; }
}
@media screen and (max-width: 767px) {
  .current--slide { height: 392px; }
  .thumbs-wrap { width: 266px; }
  .thumbs { gap: 16px; }
  .thumb {
    width: 78px;
    height: 78px;
  }
  .nav { 
    bottom: 25px; 
  }
  .nav.prev { left: 0; } .nav.next { right: 0; }
}
@media screen and (max-width: 468px) {
  .thumbs-wrap { width: calc(100% - 108px); }
}
</style>
