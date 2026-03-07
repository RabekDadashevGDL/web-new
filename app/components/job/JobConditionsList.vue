<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'

const { block } = defineProps({ block: { type: Object, required: true } })

const termsConfirmed = ref(false)
const error = ref('')

const SUBMIT_BASE = import.meta.env.VITE_BACKEND_API_URL + `/?action=resume` || '' // например: https://backend.com
const SUBMIT_URL = computed(() => {
  const base = SUBMIT_BASE.replace(/\/+$/, '')
  return base ? `${base}/?action=resume` : '/?action=resume'
})

const form = reactive({
  fullName: '',
  phone: '',
  email: '',
})

const uploading = ref(false)
const sending = ref(false)

const fileInput = ref(null)
const cvFile = ref(null)          
const fileStatus = ref('')
const fileOk = ref(null)

const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phoneRx = /^\+?[0-9\s\-()]{7,20}$/ 

const fieldErrors = ref({
  fullName: '',
  phone: '',
  email: '',
  file: '',
  terms: '',
  recaptcha: '',
})

const clearFieldErrors = () => {
  fieldErrors.value = { fullName:'', phone:'', email:'', file:'', terms:'', recaptcha:'' }
}

const normalize = (s) => String(s || '').trim()
const normalizePhone = (s) => normalize(s).replace(/[^\d+]/g, ' ').replace(/\s+/g, ' ').trim()

// reCAPTCHA
const RECAPTCHA_SITE_KEY = useRuntimeConfig().public.recaptchaSiteKey
const recaptchaEl = ref(null)
const recaptchaWidgetId = ref(null)
const recaptchaVerified = ref(false)
const recaptchaError = ref('')

let recaptchaTimer = null

const initRecaptcha = () => {
  if (!window.grecaptcha || !recaptchaEl.value) return
  window.grecaptcha.ready(() => {
    if (recaptchaWidgetId.value != null) return

    recaptchaWidgetId.value = window.grecaptcha.render(recaptchaEl.value, {
      sitekey: RECAPTCHA_SITE_KEY,
      callback: () => {
        recaptchaVerified.value = true
        recaptchaError.value = ''
        fieldErrors.value.recaptcha = ''
      },
      'expired-callback': () => {
        recaptchaVerified.value = false
        recaptchaError.value = 'Bitte bestätigen Sie reCAPTCHA erneut'
        fieldErrors.value.recaptcha = recaptchaError.value
      }
    })
  })
}

onMounted(() => {
  recaptchaTimer = setInterval(() => {
    if (window.grecaptcha && recaptchaEl.value) {
      initRecaptcha()
      clearInterval(recaptchaTimer)
      recaptchaTimer = null
    }
  }, 300)
})

onBeforeUnmount(() => {
  if (recaptchaTimer) clearInterval(recaptchaTimer)
})

const getRecaptchaToken = () => {
  const id = recaptchaWidgetId.value
  if (id == null || !window.grecaptcha) return ''
  return window.grecaptcha.getResponse(id) || ''
}

function validate () {
  clearFieldErrors()
  error.value = ''

  const name = normalize(form.fullName)
  const phone = normalizePhone(form.phone)
  const email = normalize(form.email)

  if (!name) fieldErrors.value.fullName = '*Pflichtfeld'
  if (!phone) fieldErrors.value.phone = '*Pflichtfeld'
  else if (!phoneRx.test(phone)) fieldErrors.value.phone = 'Falsche Telefonnummer'

  if (!email) fieldErrors.value.email = '*Pflichtfeld'
  else if (!emailRx.test(email)) fieldErrors.value.email = 'Falsche E-Mail'

  if (!cvFile.value) fieldErrors.value.file = '*Pflichtfeld'

  if (!termsConfirmed.value) fieldErrors.value.terms = '*Pflichtfeld'

  if (!recaptchaVerified.value) {
    fieldErrors.value.recaptcha = 'Bitte bestätigen Sie reCAPTCHA'
  }

  const hasErrors = Object.values(fieldErrors.value).some(Boolean)
  return !hasErrors
}

const canSubmit = computed(() => {
  return (
    !uploading.value &&
    !sending.value &&
    normalize(form.fullName) &&
    normalizePhone(form.phone) &&
    emailRx.test(normalize(form.email)) &&
    termsConfirmed.value &&
    recaptchaVerified.value
    && !!cvFile.value 
  )
})

async function onFileChange(e) {
  const input = e.target
  const file = input.files && input.files[0]
  if (!file) return

  const allowed = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]

  if (!allowed.includes(file.type)) {
    fileStatus.value = 'Nur PDF/DOC/DOCX erlaubt'
    fileOk.value = false
    cvFile.value = null
    fieldErrors.value.file = 'Nur PDF/DOC/DOCX erlaubt'
    input.value = ''
    return
  }

  const maxMb = 10
  if (file.size > maxMb * 1024 * 1024) {
    fileStatus.value = `Datei zu groß (max ${maxMb}MB)`
    fileOk.value = false
    cvFile.value = null
    fieldErrors.value.file = `Datei zu groß (max ${maxMb}MB)`
    input.value = ''
    return
  }

  cvFile.value = file
  fileStatus.value = `Ausgewählt: ${file.name}`
  fileOk.value = true
  fieldErrors.value.file = ''
}

async function onSubmit () {
  const ok = validate()
  if (!ok) return false

  const token = getRecaptchaToken()
  if (!token) {
    recaptchaVerified.value = false
    recaptchaError.value = 'Bitte bestätigen Sie reCAPTCHA'
    fieldErrors.value.recaptcha = recaptchaError.value
    return false
  }

  try {
    sending.value = true

    const fd = new FormData()

    fd.append('name', normalize(form.fullName))
    fd.append('phone', normalizePhone(form.phone))
    fd.append('email', normalize(form.email))
    fd.append('comment', '') 
    fd.append('termsConfirmed', termsConfirmed.value ? '1' : '0')

    fd.append('g-recaptcha-response', token)
    fd.append('recaptchaToken', token)

    if (cvFile.value) {
      fd.append('file', cvFile.value, cvFile.value.name)
    }

    const res = await fetch(SUBMIT_URL.value, {
      method: 'POST',
      body: fd,
    })

    if (!res.ok) {
      const text = await res.text().catch(() => '')
      throw new Error(text || `HTTP ${res.status}`)
    }

    document.querySelector('#send--container')?.style && (document.querySelector('#send--container').style.display = 'flex')

    // reset
    form.fullName = ''
    form.phone = ''
    form.email = ''
    termsConfirmed.value = false

    cvFile.value = null
    fileStatus.value = ''
    fileOk.value = null
    if (fileInput.value) fileInput.value.value = ''

    clearFieldErrors()

    const id = recaptchaWidgetId.value
    if (id != null && window.grecaptcha) window.grecaptcha.reset(id)
    recaptchaVerified.value = false
    recaptchaError.value = ''

    return true
  } catch (e) {
    console.error(e)
    error.value = e?.message ?? 'Fehler bei der Übermittlung'
    return false
  } finally {
    sending.value = false
  }
}
</script>

<template>
    <div class="currentjobitem--info__container" :class="['section', `section--mt-${block.spacingTop}`]">
        <div class="currentjobitem--info__lists" v-html="block.JobList"></div>

        <div class="currentjobitem--info__form">
            <input v-model="form.fullName" type="text" placeholder="Vorname Nachname">
            <small v-if="fieldErrors.fullName" class="error">{{ fieldErrors.fullName }}</small>

            <input v-model="form.phone" type="text" placeholder="Telefon">
            <small v-if="fieldErrors.phone" class="error">{{ fieldErrors.phone }}</small>

            <input v-model="form.email" type="text" placeholder="Email">
            <small v-if="fieldErrors.email" class="error">{{ fieldErrors.email }}</small>

            <input
                id="file"
                ref="fileInput"
                type="file"
                hidden
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                @change="onFileChange"
            />
            <label
                for="file"
                class="currentjobitem--info__form--file"
                :class="{
                'is-uploading': uploading,
                'is-success': fileOk === true,
                'is-error': fileOk === false
                }"
            >
                Zusammenfassung
                <div class="currentjobitem--info__form--file--icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none"><path d="M2.85938 13.6253L12.2014 4.2833C12.6856 3.7888 13.2631 3.39523 13.9004 3.12535C14.5377 2.85547 15.2222 2.71464 15.9143 2.71101C16.6063 2.70738 17.2923 2.84101 17.9324 3.10419C18.5725 3.36736 19.1541 3.75485 19.6434 4.24423C20.1328 4.73362 20.5203 5.31519 20.7835 5.95529C21.0467 6.5954 21.1803 7.28133 21.1767 7.97342C21.173 8.6655 21.0322 9.35 20.7623 9.98731C20.4924 10.6246 20.0989 11.2021 19.6044 11.6863L10.8784 20.4103C10.3378 20.9333 9.61333 21.223 8.86116 21.2168C8.10899 21.2106 7.38938 20.9091 6.8575 20.3772C6.32562 19.8453 6.02407 19.1257 6.01787 18.3735C6.01168 17.6213 6.30133 16.8969 6.82438 16.3563L15.1964 7.9833" stroke="#FA6A41" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </div>
            </label>
            <div class="file-status" :class="{ ok: fileOk === true, err: fileOk === false }">
                {{ fileStatus }}
            </div>
            <small v-if="fieldErrors.file" class="error">{{ fieldErrors.file }}</small>

            <div ref="recaptchaEl"></div>
            <small v-if="fieldErrors.recaptcha" class="error">{{ fieldErrors.recaptcha }}</small>

            <div class="currentjobitem--info__form--terms">
                <button type="button" class="contactform--terms__unconfirmed" v-if="!termsConfirmed" @click="termsConfirmed = true"></button>
                <button type="button" class="contactform--terms__confirmed" v-else @click="termsConfirmed = false">
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="10" viewBox="0 0 14 10" fill="none"><path d="M4.62189 8.90187L13.1538 0.155595C13.2481 0.0588667 13.3593 0.00718986 13.4872 0.000564648C13.6152 -0.00606057 13.7325 0.0456162 13.8391 0.155595C13.9457 0.265573 13.9993 0.383833 14 0.510375C14.0006 0.636916 13.9473 0.754845 13.8401 0.864161L5.17052 9.75851C5.01349 9.9195 4.83062 10 4.62189 10C4.41316 10 4.23029 9.9195 4.07326 9.75851L0.147541 5.73369C0.0531943 5.63697 0.00408252 5.52202 0.000205266 5.38885C-0.00367199 5.25568 0.0473785 5.13444 0.153357 5.02513C0.259335 4.91581 0.374683 4.86115 0.499401 4.86115C0.62412 4.86115 0.739468 4.91581 0.845446 5.02513L4.62189 8.90187Z" fill="#FFF1E6"/></svg>
                </button>
                Ich stimme der Verarbeitung personenbezogener Daten zu.
            </div>
            <small v-if="fieldErrors.terms" class="error">{{ fieldErrors.terms }}</small>

            <button
                class="currentjobitem--info__button"
                @click="onSubmit"
                :disabled="!canSubmit"
            >
                Anfrage senden
            </button>
        </div>

    </div>
</template>

<style scoped>
.currentjobitem--info__container {
    padding: 40px;
    display: flex;
    gap: 99px;
    justify-content: space-between;
    border-radius: 60px;
    background: #FFF;
    margin-top: 70px;
}
.currentjobitem--info__lists {
    display: flex;
    flex-direction: column;
    gap: 60px;
}
:deep(h3) {
    color: #613714;
    font-size: 20px;
    font-weight: 500;
    line-height: 140%;
}
:deep(ul) {
    color: #7F5C3D;
    font-family: "Montserrat", sans-serif;
    font-size: 16px;
    line-height: 140%;
    padding-left: 22px;
    margin-top: 40px;

    list-style: disc;          
    list-style-position: outside;
}
:deep(li::marker) {
    font-size: 0.6em;
    color: #7F5C3D;
}
.currentjobitem--info__form {
    padding: 25px;
    border-radius: 40px;
    background: #FFF6F1;
    display: flex;
    align-items: center;
    flex-direction: column;
    gap: 20px;
    height: fit-content;
}
.currentjobitem--info__form input, .currentjobitem--info__form--file {
    width: 305px;
    height: 54px;
    border-radius: 100px;
    background: #FFF;
    padding-left: 20px;
    font-family: "Montserrat", sans-serif;
    font-size: 16px;
    font-style: normal;
    font-weight: 300;
    line-height: 29.02px; /* 181.376% */
    border: none;
}
.currentjobitem--info__form input::placeholder, .currentjobitem--info__form--file {
    color: rgba(127, 92, 61, 0.75);
}
.currentjobitem--info__form--file {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
}
.currentjobitem--info__form--file--icon {
    width: 24px;
    height: 24px;
}
.currentjobitem--info__form--terms {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 16px;
    color: rgba(127, 92, 61, 0.50);
    font-family: "Montserrat", sans-serif;
    font-size: 15px;
    line-height: 140%; 
}
.contactform--terms__unconfirmed {
    width: 20px;
    min-width: 20px;
    height: 20px;
    stroke-width: 1px;
    border: 1px solid rgba(127, 92, 61, 0.50);
    border-radius: 99px;
}
.contactform--terms__confirmed {
    width: 20px;
    min-width: 20px;
    height: 20px;
    border: none;
    border-radius: 99px;
    border-radius: 100px;
    background: #FA6A41;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
}
.currentjobitem--info__button {
    margin-top: 18px;
    width: 305px;
    height: 54px;
    border-radius: 100px;
    background: var(--Color-orange, #FA6A41);
    color: #FEFAF5;
    font-family: "Montserrat", sans-serif;
    font-size: 16px;
    font-weight: 500;
    line-height: 29.02px; /* 181.376% */
}
@media screen and (max-width: 1439px) {
    .currentjobitem--info__container {
        margin-top: 60px;
        padding: 30px;
        flex-direction: column;
        gap: 60px;
    }
    .currentjobitem--info__form input {
        width: 100%;
    }
    .currentjobitem--info__form--file {
        width: 100%;
    }
    .currentjobitem--info__button {
        width: 100%;
    }
}
@media screen and (max-width: 767px) {
    .currentjobitem--info__container {
        margin-top: 50px;
        padding: 25px 20px;
        gap: 40px;
    }
    :deep(ul) {
        margin-top: 30px;
    }
    .currentjobitem--info__lists {
        gap: 40px;
    }
    .currentjobitem--info__form {
        padding: 16px 10px;
        gap: 16px;
    }
    .currentjobitem--info__form input {
        font-size: 15px;
    }
    .currentjobitem--info__form--file {
        font-size: 15px;
    }
    .currentjobitem--info__form--file--icon {
        width: 20px;
    }
    .currentjobitem--info__form--terms {
        padding: 0;
        font-size: 13px;
    }
    .currentjobitem--info__button {
        height: 48px;
        font-size: 15px;
    }
}
</style>