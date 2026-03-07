<script setup>
import { ref, onMounted, watch, computed, onBeforeUnmount } from "vue"
import sendIcon from './assets/images/send-icon.png'

const loading = ref(false)
const error = ref(null)
const headersData = ref(null)
const footersData = ref(null)

const showMobileMenu = ref(false)
const openSection = ref(null)
const scrollLock = useScrollLock()

const isFilled = (v) => typeof v === 'string' ? v.trim().length > 0 : !!v

const toggleSection = (key) => {
  openSection.value = openSection.value === key ? null : key
}

watch(showMobileMenu, (isOpen) => {
  if (isOpen) {
    scrollLock.lock()
  } else {
    scrollLock.unlock()
    openSection.value = null
  }
})

const fetchStrapi = async (path, params = {}) => {
  const url = useStrapiUrl(path, params)
  const res = await fetch(url, { method: "GET", headers: { Accept: "application/json" } })

  if (!res.ok) {
    const text = await res.text().catch(() => "")
    throw new Error(`HTTP ${res.status} ${text || res.statusText}`)
  }

  return await res.json()
}

async function fetchHeader() {
  loading.value = true
  error.value = null
  try {
    const json = await fetchStrapi('/api/headers', {
      populate: '*',
      'pagination[pageSize]': 100,
    })
    headersData.value = json?.data?.[0] ?? null
  } catch (e) {
    error.value = e?.message ?? String(e)
    headersData.value = null
  } finally {
    loading.value = false
  }
}

async function fetchFooter() {
  loading.value = true
  error.value = null
  try {
    const json = await fetchStrapi('/api/footers', {
      populate: '*',
      'pagination[pageSize]': 100,
    })
    footersData.value = json?.data?.[0] ?? null
  } catch (e) {
    error.value = e?.message ?? String(e)
    footersData.value = null
  } finally {
    loading.value = false
  }
}

const fetchSeo = async () => {
  try {
    const json = await fetchStrapi('/api/seos', {
      populate: '*',
      'pagination[pageSize]': 100,
    })

    const g = json?.data?.[0] || {}

    const faviconUrl = g?.Favicon?.url
    const metaTitle = g?.Seo_Title || 'Jugendich'
    const metaDesc  = g?.Seo_Description || 'Jugendich description'
    const ogImage   = g?.ogImage?.url

    const config = useRuntimeConfig()
    const base = config.public.apiBase

    const toAbs = (p) => (p ? (p.startsWith('http') ? p : `${base}${p}`) : undefined)

    useSeoMeta({
      title: metaTitle,
      description: metaDesc,
      ogTitle: metaTitle,
      ogDescription: metaDesc,
      ogImage: toAbs(ogImage),
      twitterCard: 'summary_large_image'
    })

    useHead({
      link: faviconUrl
        ? [{ rel: 'icon', type: 'image/png', href: toAbs(faviconUrl) }]
        : []
    })
  } catch (e) {
    console.error(e)
  }
}

const footerColumns = computed(() => {
  const links = footersData.value?.Links ?? []
  return [links.slice(0, 3), links.slice(3, 6), links.slice(6, 9)]
})

const closeSend = () => {
  const el = document.querySelector('#send--container')
  if (el) el.style.display = 'none'
}

onMounted(() => {
  fetchSeo()
  fetchHeader()
  fetchFooter()
})

onBeforeUnmount(() => {
  scrollLock.unlock()
})
const baseUrl = import.meta.env.VITE_STRAPI_API_URL 
</script>


<template>
  <header v-if="headersData">
    <div class="header--container">
      <NuxtLink to="/" class="header--logo">
        <img v-if="headersData?.Logo?.url" :src="baseUrl + headersData.Logo.url" alt="header-logo" />
        <span v-if="headersData?.LogoText">{{ headersData.LogoText }}</span>
      </NuxtLink>

      <!-- DESKTOP -->
      <div class="header--nav header--nav__desktop">
        <div class="header--nav__first">
          <NuxtLink v-for="nav in headersData?.Navigation.slice(6)" :key="nav.Link" :to="nav.Link">{{ nav.Text }}</NuxtLink>
        </div>
        <div class="header--nav__second">
          <template v-for="nav in headersData?.Navigation.slice(0, 6)" :key="nav.Text">
            <NuxtLink v-if="!nav.SubPanel" :to="nav.Link">{{ nav.Text }}</NuxtLink>
            <div v-else class="has--subpanel">
              <NuxtLink :to="nav.Link">{{ nav.Text }}</NuxtLink>
              <div class="subpanel">
                <NuxtLink
                  v-for="subnav in nav.SubPanel"
                  :key="subnav.Text"
                  :to="subnav.Link"
                >
                  {{ subnav.Text }}
                </NuxtLink>
              </div>
            </div>
          </template>

        </div>
      </div>

      <!-- burger -->
      <div class="header--menu__icon" @click="showMobileMenu = !showMobileMenu">
        <svg v-if="!showMobileMenu" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 44 44" fill="none">
          <path d="M10 9H44M10 22H44M10 35H44" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 32 32" fill="none">
          <path d="M20 17.0422L12.2777 24.7645C12.1403 24.9019 11.9715 24.9755 11.7713 24.9853C11.5711 24.9951 11.3925 24.9215 11.2355 24.7645C11.0785 24.6075 11 24.4338 11 24.2434C11 24.053 11.0785 23.8793 11.2355 23.7223L18.9578 16L11.2355 8.27772C11.0981 8.14033 11.0245 7.97154 11.0147 7.77134C11.0049 7.57115 11.0785 7.39254 11.2355 7.23552C11.3925 7.07851 11.5662 7 11.7566 7C11.947 7 12.1207 7.07851 12.2777 7.23552L20 14.9578L27.7223 7.23552C27.8597 7.09814 28.0289 7.02453 28.2301 7.01472C28.4293 7.00491 28.6075 7.07851 28.7645 7.23552C28.9215 7.39254 29 7.56624 29 7.75662C29 7.94701 28.9215 8.12071 28.7645 8.27772L21.0422 16L28.7645 23.7223C28.9019 23.8597 28.9755 24.0289 28.9853 24.2301C28.9951 24.4293 28.9215 24.6075 28.7645 24.7645C28.6075 24.9215 28.4338 25 28.2434 25C28.053 25 27.8793 24.9215 27.7223 24.7645L20 17.0422Z" fill="#FA6A41"/>
        </svg>
      </div>

      <!-- MOBILE -->
      <div class="header--nav__mobile" v-show="showMobileMenu">
        <div class="header--nav__container">
          <template v-for="nav in headersData?.Navigation" :key="'mobile_' + nav.Text">
            <NuxtLink v-if="!nav.SubPanel" :to="nav.Link">{{ nav.Text }}</NuxtLink>

            <div v-else class="mobile--hassub">
              <div class="mobile--hassub__opener" :class="{ active: openSection === nav.Text }">
                <NuxtLink :to="nav.Link">{{ nav.Text }}</NuxtLink>

                <div
                  class="mobile--hassub__opener--arrow"
                  :class="{ rotated: openSection === nav.Text }"
                  @click.prevent="toggleSection(nav.Text)"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="9" viewBox="0 0 16 9" fill="none">
                    <path d="M14.65 0.649695L7.65002 7.6377L0.650024 0.649695" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
              </div>

              <div v-show="openSection === nav.Text" class="mobile--submenu">
                <NuxtLink
                  v-for="subnav in nav.SubPanel"
                  :key="'mobile_' + nav.Text + '_' + subnav.Text"
                  :to="subnav.Link"
                >
                  {{ subnav.Text }}
                </NuxtLink>
              </div>
            </div>
          </template>
        </div>
      </div>

    </div>
  </header>
  <main v-if="headersData && footersData">
    <div class="send--container" id="send--container">
      <div class="send--content">
        <div class="send--close" @click="closeSend">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none"><path d="M24 25.0422L16.2777 32.7645C16.1403 32.9019 15.9715 32.9755 15.7713 32.9853C15.5711 32.9951 15.3925 32.9215 15.2355 32.7645C15.0785 32.6075 15 32.4338 15 32.2434C15 32.053 15.0785 31.8793 15.2355 31.7223L22.9578 24L15.2355 16.2777C15.0981 16.1403 15.0245 15.9715 15.0147 15.7713C15.0049 15.5711 15.0785 15.3925 15.2355 15.2355C15.3925 15.0785 15.5662 15 15.7566 15C15.947 15 16.1207 15.0785 16.2777 15.2355L24 22.9578L31.7223 15.2355C31.8597 15.0981 32.0289 15.0245 32.2301 15.0147C32.4293 15.0049 32.6075 15.0785 32.7645 15.2355C32.9215 15.3925 33 15.5662 33 15.7566C33 15.947 32.9215 16.1207 32.7645 16.2777L25.0422 24L32.7645 31.7223C32.9019 31.8597 32.9755 32.0289 32.9853 32.2301C32.9951 32.4293 32.9215 32.6075 32.7645 32.7645C32.6075 32.9215 32.4338 33 32.2434 33C32.053 33 31.8793 32.9215 31.7223 32.7645L24 25.0422Z" fill="#FA6A41"/></svg>
        </div>
        <img class="send--icon" :src="sendIcon" alt="Send Icon">
        <div class="send--title">Ihre Anfrage wurde versandt</div>
        <div class="send--text">Wir werden uns in Kürze mit Ihnen in Verbindung setzen, um alle Details zu klären.</div>
      </div>
    </div>

    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </main>
  <footer v-if="footersData">
    <div class="footer--first__container">
      <NuxtLink to="/" class="footer--logo">
        <img v-if="footersData?.Logo?.url" :src="baseUrl + footersData.Logo.url" alt="footer-logo">
        <span v-if="isFilled(footersData?.LogoText)">{{ footersData.LogoText }}</span>
      </NuxtLink>

      <div v-if="isFilled(footersData?.Address)" class="footer--address">
        {{ footersData.Address }}
      </div>
    </div>

    <!-- FOOTER LINKS -->
    <div class="footer--second__container">
      <div v-for="(col, colIndex) in footerColumns" :key="'col_' + colIndex" class="footer--second__content">
        <NuxtLink
          v-for="(item, i) in col"
          :key="'f_' + colIndex + '_' + i + '_' + item.Text"
          :to="item.Link"
        >
          {{ item.Text }}
        </NuxtLink>
      </div>
    </div>


    <!-- FOOTER CTA + SOCIAL + CONTACT -->
    <div class="footer--third__container">
      <NuxtLink to="/#reach-us" class="footer--third__link">
        <span>{{ footersData.ContactLinkText }}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <g clip-path="url(#clip0_441_1189)">
            <path d="M14.2202 16.2778L14.2202 2.72021L0.662599 2.72021M13.2787 3.66172L-0.467202 17.4076"
                  stroke="currentColor" stroke-width="1.2" stroke-miterlimit="10" stroke-linecap="square"/>
          </g>
          <defs>
            <clipPath id="clip0_441_1189">
              <rect width="16" height="16" fill="white" transform="matrix(-1 0 0 1 16 0)"/>
            </clipPath>
          </defs>
        </svg>
      </NuxtLink>

      <div class="footer--third__social">
        <a
          v-if="isFilled(footersData.WhatsUpLink) && footersData?.WhatsUpLogo?.url"
          :href="footersData.WhatsUpLink"
        >
          <img :src="baseUrl + footersData.WhatsUpLogo.url" alt="Whatsup Logo">
        </a>

        <a
          v-if="isFilled(footersData.InstagramLink) && footersData?.InstagramLogo?.url"
          :href="footersData.InstagramLink"
        >
          <img :src="baseUrl + footersData.InstagramLogo.url" alt="Instagram Logo">
        </a>
      </div>

      <div class="footer--third__contact">
          <a class="footer--contact__item" :href="`tel:${footersData.Phone.replace(/[^\d+]/g, '')}`">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
              <mask id="path-1-inside-1_491_1347" fill="white">
                <path d="M3.30311 5.77778L9.49689 12.2044C10.1164 11.4871 14.0391 7.28178 16 13.0258C16 13.0258 15.7938 16 11.5609 16C8.568 16 5.47111 12.4107 3.30311 10.3591C1.44533 8.61511 0 6.35911 0 4.30756C0 0.103111 2.89067 0 2.89067 0C9.49689 2.256 3.71644 6.46222 3.71644 6.46222"/>
              </mask>
              <path d="M9.49689 12.2044L8.77686 12.8984L9.53735 13.6875L10.2537 12.8581L9.49689 12.2044ZM16 13.0258L16.9976 13.0949L17.0116 12.8937L16.9464 12.7027L16 13.0258ZM3.30311 10.3591L3.99045 9.63276L3.98754 9.63003L3.30311 10.3591ZM2.89067 0L3.21384 -0.94634L3.03932 -1.00594L2.85502 -0.999364L2.89067 0ZM3.30311 5.77778L2.58308 6.47172L8.77686 12.8984L9.49689 12.2044L10.2169 11.5105L4.02314 5.08384L3.30311 5.77778ZM9.49689 12.2044L10.2537 12.8581C10.3867 12.7041 10.7091 12.3494 11.1395 11.99C11.5793 11.6229 12.0752 11.2987 12.5542 11.1433C13.0089 10.9957 13.381 11.0164 13.7194 11.2248C14.0944 11.4558 14.6009 12.0227 15.0536 13.3489L16 13.0258L16.9464 12.7027C16.4187 11.1569 15.6995 10.0954 14.7682 9.52186C13.8002 8.92569 12.7852 8.96556 11.9367 9.24096C11.1124 9.5085 10.389 10.0112 9.85771 10.4548C9.31715 10.9061 8.91685 11.3461 8.74009 11.5508L9.49689 12.2044ZM16 13.0258C15.0024 12.9566 15.0024 12.9559 15.0025 12.9553C15.0025 12.9551 15.0026 12.9544 15.0026 12.954C15.0026 12.9531 15.0027 12.9523 15.0028 12.9516C15.0029 12.9501 15.003 12.9487 15.0031 12.9476C15.0033 12.9452 15.0034 12.9435 15.0035 12.9424C15.0037 12.9402 15.0037 12.9406 15.0034 12.9432C15.0028 12.9485 15.001 12.9629 14.9972 12.985C14.9896 13.0296 14.9743 13.1037 14.9455 13.1974C14.8877 13.3861 14.7793 13.6417 14.5796 13.8974C14.2133 14.3665 13.4121 15 11.5609 15V16V17C13.9426 17 15.3609 16.1464 16.1559 15.1284C16.5369 14.6405 16.7446 14.1526 16.8577 13.7836C16.9145 13.5984 16.9484 13.4402 16.9686 13.3221C16.9787 13.263 16.9854 13.2134 16.9899 13.1752C16.9921 13.156 16.9938 13.1396 16.995 13.1262C16.9957 13.1195 16.9962 13.1135 16.9966 13.1083C16.9968 13.1057 16.997 13.1033 16.9972 13.101C16.9972 13.0999 16.9973 13.0989 16.9974 13.0979C16.9974 13.0973 16.9975 13.0966 16.9975 13.0964C16.9976 13.0956 16.9976 13.0949 16 13.0258ZM11.5609 16V15C10.4331 15 9.14537 14.3044 7.75345 13.1729C6.37029 12.0486 5.14098 10.7215 3.99044 9.63277L3.30311 10.3591L2.61578 11.0855C3.63324 12.0483 5.03638 13.5417 6.49189 14.7249C7.93863 15.9009 9.69574 17 11.5609 17V16ZM3.30311 10.3591L3.98754 9.63003C2.19902 7.95105 1 5.9429 1 4.30756H0H-1C-1 6.77532 0.691647 9.27917 2.61868 11.0882L3.30311 10.3591ZM0 4.30756H1C1 2.46191 1.61805 1.70313 2.05188 1.37216C2.29116 1.18961 2.53029 1.09436 2.70692 1.04525C2.7946 1.02086 2.86369 1.00876 2.90468 1.00304C2.92502 1.0002 2.9379 0.999012 2.94206 0.998662C2.94412 0.998489 2.94396 0.998529 2.9414 0.99868C2.94012 0.998756 2.93824 0.99886 2.93573 0.998978C2.93448 0.999037 2.93307 0.9991 2.9315 0.999165C2.93072 0.999197 2.92989 0.999231 2.92903 0.999264C2.9286 0.99928 2.92792 0.999306 2.9277 0.999314C2.92701 0.999339 2.92631 0.999364 2.89067 0C2.85502 -0.999364 2.8543 -0.999338 2.85357 -0.999312C2.85331 -0.999302 2.85256 -0.999274 2.85204 -0.999254C2.851 -0.999214 2.84991 -0.99917 2.84878 -0.999123C2.84651 -0.99903 2.84405 -0.998921 2.84141 -0.998797C2.83613 -0.998547 2.8301 -0.998231 2.82335 -0.997832C2.80985 -0.997034 2.79346 -0.995901 2.77435 -0.994293C2.73616 -0.99108 2.68694 -0.985951 2.62824 -0.977759C2.51114 -0.961417 2.3544 -0.932614 2.17108 -0.881636C1.80571 -0.780031 1.32217 -0.586716 0.838782 -0.217933C-0.172717 0.553755 -1 1.94876 -1 4.30756H0ZM2.89067 0L2.56749 0.94634C4.1201 1.47655 4.71615 2.0494 4.92825 2.43932C5.11335 2.77959 5.10217 3.16444 4.87393 3.6559C4.63796 4.164 4.21912 4.66127 3.81677 5.05526C3.62197 5.24601 3.44422 5.39984 3.31659 5.50484C3.25304 5.55712 3.20264 5.59671 3.16965 5.62211C3.15318 5.63479 3.14111 5.64389 3.13398 5.64922C3.13042 5.65188 3.1281 5.6536 3.12709 5.65434C3.12659 5.65472 3.12641 5.65485 3.12657 5.65473C3.12665 5.65467 3.12681 5.65455 3.12706 5.65437C3.12719 5.65428 3.12744 5.65409 3.1275 5.65405C3.12777 5.65385 3.12807 5.65364 3.71644 6.46222C4.30482 7.27081 4.30516 7.27056 4.30552 7.2703C4.30567 7.27019 4.30605 7.26991 4.30635 7.26969C4.30695 7.26925 4.30764 7.26875 4.30842 7.26818C4.30997 7.26704 4.31188 7.26565 4.31413 7.26399C4.31862 7.26067 4.32449 7.25632 4.33167 7.25095C4.34601 7.24023 4.3656 7.22543 4.38985 7.20676C4.43831 7.16945 4.50564 7.11646 4.58725 7.04932C4.74994 6.91548 4.97217 6.72307 5.21607 6.48424C5.69111 6.01906 6.30449 5.32378 6.68785 4.49832C7.07894 3.65623 7.2742 2.56652 6.68514 1.48362C6.12308 0.450377 4.96434 -0.34855 3.21384 -0.94634L2.89067 0Z" fill="white" mask="url(#path-1-inside-1_491_1347)"/>
            </svg>
            {{ footersData.Phone }}
          </a>
          <a class="footer--contact__item" :href="`mailto:${footersData.Email}`">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M2.84211 3H15.1579C15.9117 3 16.6346 3.27393 17.1676 3.76152C17.7006 4.24912 18 4.91044 18 5.6V13.4C18 14.0896 17.7006 14.7509 17.1676 15.2385C16.6346 15.7261 15.9117 16 15.1579 16H2.84211C2.08833 16 1.36543 15.7261 0.832433 15.2385C0.299435 14.7509 0 14.0896 0 13.4V5.6C0 4.91044 0.299435 4.24912 0.832433 3.76152C1.36543 3.27393 2.08833 3 2.84211 3ZM2.84211 3.86667C2.36842 3.86667 1.95158 4.014 1.62947 4.274L9 8.63333L16.3705 4.274C16.0484 4.014 15.6316 3.86667 15.1579 3.86667H2.84211ZM9 9.682L1.07053 4.976C0.994737 5.16667 0.947368 5.38333 0.947368 5.6V13.4C0.947368 13.8597 1.14699 14.3006 1.50232 14.6257C1.85766 14.9507 2.33959 15.1333 2.84211 15.1333H15.1579C15.6604 15.1333 16.1423 14.9507 16.4977 14.6257C16.853 14.3006 17.0526 13.8597 17.0526 13.4V5.6C17.0526 5.38333 17.0053 5.16667 16.9295 4.976L9 9.682Z" fill="white"/>
            </svg>
            {{ footersData.Email }}
          </a>
        </div>
    </div>
  </footer>
</template>
