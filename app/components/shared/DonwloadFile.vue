<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const { block } = defineProps({ block: { type: Object, required: true } })

const route = useRoute()

const baseUrl = import.meta.env.VITE_STRAPI_API_URL 
const downloadBlock = ref(null)
const loading = ref(false)
const error = ref(null)

const slug = computed(() => {
  return route.path.replace(/^\//, '')
})

const downloads = computed(() => downloadBlock.value?.File ?? [])

async function fetchDownloadBlock() {
  loading.value = true
  error.value = null

  try {
    const url =
      `${baseUrl}/api/pages?` +
      `filters[slug][$eq]=${encodeURIComponent(slug.value)}` +
      `&populate[blocks][on][shared.download-file][populate][File][populate]=*`

    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)

    const json = await res.json()
    const page = json?.data?.[0]
    const blocks = page?.blocks ?? []

    downloadBlock.value = blocks.find(b => b.__component === 'shared.download-file') ?? null
  } catch (e) {
    error.value = e?.message ?? String(e)
    downloadBlock.value = null
  } finally {
    loading.value = false
  }
}

onMounted(fetchDownloadBlock)

const fileHref = (item) => {
  const p = item?.Files?.url
  return p ? baseUrl + p : ''
}
</script>

<template>
  <div class="association--information__container"  :class="['section', `section--mt-${block.spacingTop}`]">
    <div class="association--information__particle">
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 253 139" fill="none">
        <path
          d="M164.549 23.7002C217.417 43.2599 254.897 61.5577 252.868 67.5659C250.839 73.574 209.939 65.3992 156.039 48.8985C180.753 96.2719 194.859 132.789 188.7 135.442C182.541 138.094 158.059 106.048 130.209 60.0251C112.293 107.461 94.7608 140.806 88.0802 138.55C81.3997 136.293 87.6758 99.147 102.191 50.5619C52.1391 70.2736 13.2394 80.9134 9.95045 75.0695C6.66147 69.2256 40.0196 48.7397 88.3964 26.0526C35.5292 6.49281 -1.95126 -11.8049 0.077972 -17.8131C2.1072 -23.8212 43.0066 -15.6464 96.907 0.854206C72.1929 -46.5191 58.0872 -83.0358 64.2459 -85.6887C70.4047 -88.3417 94.8871 -56.2948 122.737 -10.2722C140.653 -57.7085 158.185 -91.0532 164.866 -88.7969C171.546 -86.5405 165.27 -49.3943 150.755 -0.809186C200.807 -20.5209 239.707 -31.1607 242.996 -25.3168C246.285 -19.4729 212.926 1.01304 164.549 23.7002Z"
          fill="#FAE9DD"
        />
      </svg>
    </div>

    <div class="association--information__title">{{ block.Title }}</div>

    <div class="association--information__downloads">
      <div
        v-for="item in downloads"
        :key="item.id"
        class="association--information__download"
      >
        {{ item.FileName }}

        <a
          v-if="item?.Files?.url"
          :href="fileHref(item)"
          target="_blank"
          rel="noopener"
          class="association--information__download--icon"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 40 40" fill="none">
            <path d="M12.9857 35.4163H27.0123C28.5594 35.4163 30.0432 34.8018 31.1371 33.7078C32.2311 32.6138 32.8457 31.1301 32.8457 29.583V20.3663C32.8462 18.8194 32.2323 17.3357 31.139 16.2413L21.1907 6.29134C20.649 5.74968 20.0059 5.32002 19.2981 5.02691C18.5903 4.73379 17.8317 4.58295 17.0657 4.58301H12.9857C11.4386 4.58301 9.95485 5.19759 8.86089 6.29155C7.76693 7.38551 7.15234 8.86925 7.15234 10.4163V29.583C7.15234 31.1301 7.76693 32.6138 8.86089 33.7078C9.95485 34.8018 11.4386 35.4163 12.9857 35.4163Z" stroke="#FA6A41" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path fill-rule="evenodd" clip-rule="evenodd" d="M17.394 11.9016C16.9957 12.0316 16.7407 12.2949 16.6673 12.5866C16.5173 13.1733 16.6673 13.8033 17.089 14.5916C17.299 14.9816 17.5557 15.3766 17.839 15.7999L17.9923 16.0283L18.234 16.3866L18.2657 16.2733L18.409 15.7633C18.5734 15.2044 18.7012 14.6377 18.7923 14.0633C18.9407 12.9933 18.774 12.3666 18.2773 11.9633C18.144 11.8549 17.814 11.7649 17.394 11.9016ZM17.4857 18.8216L17.0357 18.2183L16.9823 18.1383C16.7907 17.8216 16.5773 17.5049 16.3457 17.1633L16.179 16.9149C15.8723 16.469 15.5875 16.0085 15.3257 15.5349C14.809 14.5716 14.3957 13.3916 14.729 12.0899C15.0123 10.9833 15.8923 10.2883 16.774 9.99992C17.6357 9.71992 18.7307 9.75492 19.5407 10.4116C20.8607 11.4849 20.954 13.0333 20.7723 14.3399C20.6711 15.0011 20.5258 15.6548 20.3373 16.2966L20.1773 16.8633C20.0529 17.2877 19.9373 17.7149 19.8307 18.1449L19.719 18.4683L22.039 21.5749C23.1223 21.4449 24.3123 21.3666 25.4223 21.4466C26.704 21.5366 28.0807 21.8499 29.019 22.7399C29.3209 23.0532 29.5394 23.4372 29.6544 23.8568C29.7694 24.2764 29.7773 24.7182 29.6773 25.1416C29.4823 25.9416 28.9207 26.6083 28.1457 27.0133C26.504 27.8716 24.9757 27.1883 23.8407 26.3199C22.9523 25.6416 22.099 24.6949 21.3807 23.8983L21.2073 23.7083C20.5907 23.8033 20.0073 23.9099 19.534 23.9999C19.0257 24.0949 18.394 24.2133 17.7073 24.3666L17.4557 25.1049C17.3168 25.4249 17.1845 25.7471 17.059 26.0716L16.8557 26.5766C16.6505 27.0966 16.4128 27.6031 16.144 28.0933C15.594 29.0566 14.7157 30.0799 13.2423 30.1616C11.269 30.2716 9.93233 28.5199 10.3157 26.6483L10.3257 26.6033C10.659 25.2849 11.8157 24.4199 12.934 23.8483C13.929 23.3383 15.0907 22.9616 16.169 22.6799L17.4857 18.8216ZM18.9357 20.7633L18.4573 22.1683L19.159 22.0349L19.799 21.9166L18.9357 20.7633ZM23.669 23.4366C24.1257 23.9199 24.5807 24.3699 25.054 24.7316C25.9707 25.4316 26.6207 25.5533 27.219 25.2399C27.5523 25.0649 27.6923 24.8383 27.734 24.6699C27.7542 24.5797 27.7526 24.4859 27.7295 24.3963C27.7063 24.3068 27.6621 24.224 27.6007 24.1549C27.1723 23.7749 26.3973 23.5216 25.2807 23.4416C24.744 23.4074 24.2058 23.4058 23.669 23.4366ZM15.3273 25.0149C14.7973 25.1966 14.294 25.3983 13.844 25.6283C12.8657 26.1283 12.394 26.6349 12.2707 27.0733C12.1407 27.7649 12.5907 28.1949 13.1307 28.1649C13.5807 28.1399 13.974 27.8583 14.4073 27.0999C14.634 26.6866 14.8329 26.2605 15.004 25.8216L15.1823 25.3783L15.3273 25.0149Z" fill="#FA6A41"/>
          </svg>
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.association--information__container {
    position: relative;
    border-radius: 60px;
    background: #FFF3EB;
    padding: 80px 75px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    align-items: center;
}
.association--information__particle {
    position: absolute;
    width: 266.819px;
    height: 239.963px;
    transform: rotate(18.662deg);
    top: -81px;
    left: -19px;
    z-index: 1;
}
.association--information__title {
    position: relative;
    z-index: 2;
    color: #613714;
    font-size: 42px;
    font-weight: 500;
    line-height: 140%; /* 58.8px */
    text-align: center;
}
.association--information__downloads {
    display: flex;
    flex-wrap: wrap;
    gap: 25px;
    margin-top: 60px;
    width: 100%;
}
.association--information__download {
    flex: 1;
    padding: 27px 30px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-radius: 20px;
    background: #FFF;
    color: #613714;
    font-family: "Montserrat", sans-serif;
    font-size: 20px;
    font-weight: 500;
    line-height: 140%; /* 28px */
}
.association--information__download--icon {
    width: 40px;
    height: 40px;
    cursor: pointer;
}
@media screen and (max-width: 1439px) {
    .association--information__particle {
        width: 166.819px;
        height: 139.963px;
    }
    .association--information__container {
        padding: 55px 40px;
    }
    .association--information__title {
        font-size: 36px;
    }
    .association--information__download {
        font-size: 17px;
    }
}
@media screen and (max-width: 767px) {
    .association--information__container {
        width: 100%;
        padding: 40px 25px;
    }
    .association--information__title {
        font-size: 28px;
        word-break: break-word;
    }
    .association--information__downloads {
        margin-top: 40px;
        gap: 16px;
        flex-direction: column;
    }
    .association--information__download {
        font-size: 15px;
        padding: 15px 13px;
    }
    .association--information__download--icon {
        width: 30px;
        height: 30px;
    }
}
@media screen and (max-width: 460px) {
    .association--information__title {
        font-size: 24px;
    }
    .association--information__container {
        padding: 35px 18px;
    }
}
</style>