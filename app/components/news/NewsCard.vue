<script setup lang="ts">
const props = withDefaults(defineProps<{
  href?: string
  src?: string
  date?: string
  title?: string
  text?: string
}>(), {
  href: '#',
  src: '#',
  date: '#',
  title: '#',
  text: '#'
})

const oneSentence = computed(() => {
  const raw = (props.text || '').trim()
  if (!raw) return ''

  const t = raw
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/p>/gi, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  const m = t.match(/^[\s\S]*?[.!?](?=\s|$)/)
  return (m ? m[0] : t).trim()
})
</script>

<template>
  <router-link :to="'/' + props.href">
    <div class="news--item">
      <img v-if="props.src" class="news--image" :src="props.src" alt="news" />
      <div v-if="props.date" class="news--date">{{ props.date }}</div>
      <div v-if="props.title" class="news--title">{{ props.title }}</div>
      <div v-if="oneSentence" class="news--text">{{ oneSentence }}</div>
    </div>
  </router-link>
</template>

<style scoped>
    .news--item {
        width: 370px;
        min-height: 100%;
        border-radius: 40px;
        background: #FFF;
        box-shadow: 1px 1px 10px 0 rgba(0, 0, 0, 0.05);
        padding: 10px 10px 30px 10px;
    }
    .news--image {
        width: 100%;
        height: 189px;
        border-radius: 30px;
        object-fit: cover;
    }
    .news--date {
        color: var(--Color-orange, #FA6A41);
        font-family: "Montserrat", sans-serif;
        font-size: 16px;
        line-height: 140%;
        margin-top: 15px;
    }
    .news--title {
        overflow: hidden;
        color: #613714;
        font-size: 24px;
        font-weight: 500;
        line-height: 135%;
        margin-top: 15px;
    }
    .news--text {
        color: #7F5C3D;
        font-size: 16px;
        font-weight: 400;
        line-height: 140%;
        margin-top: 12px;
        font-family: "Montserrat", sans-serif;
    }
    @media screen and (max-width: 1439px) {
        .news--item {
            width: 100%;
            max-width: 333px;
        }
    }
    @media screen and (max-width: 767px) {
        .news--date {
            font-size: 14px;
        }
        .news--title {
            font-size: 19px;
        }
        .news--text {
            font-size: 15px;
            margin-top: 10px;
        }
    }
</style>
