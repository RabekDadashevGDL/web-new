<script setup>
const { block } = defineProps({ block: { type: Object, required: true } })
import { ref, reactive, computed, onMounted } from 'vue'

const baseUrl = import.meta.env.VITE_API_URL 

const termsConfirmed = ref(false)
const error = ref(null)

const SUBMIT_URL = import.meta.env.BACKEND_API_URL

const form = reactive({
  fullName: '',
  phone: '',
  email: '',
  cvFileName: '',
  cvFileUrl: ''
})
 
const uploading = ref(false)
const sending = ref(false)
const fileInput = ref(null)
const fileStatus = ref('')
const fileOk = ref(null)

const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const RECAPTCHA_SITE_KEY = '6Lfimw8sAAAAAFypeMPKe2NRPN4nEDrIG9OMELkT'
const recaptchaEl = ref(null)
const recaptchaWidgetId = ref(null)
const recaptchaVerified = ref(false)
const recaptchaError = ref('')

onMounted(() => {
  const initRecaptcha = () => {
    if (!window.grecaptcha || !recaptchaEl.value) return

    window.grecaptcha.ready(() => {
      recaptchaWidgetId.value = window.grecaptcha.render(recaptchaEl.value, {
        sitekey: RECAPTCHA_SITE_KEY,
        callback: () => {
          recaptchaVerified.value = true
          recaptchaError.value = ''
        },
        'expired-callback': () => {
          recaptchaVerified.value = false
          recaptchaError.value = 'Bitte bestätigen Sie reCAPTCHA erneut'
        }
      })
    })
  }

  const timer = setInterval(() => {
    if (window.grecaptcha && recaptchaEl.value) {
      initRecaptcha()
      clearInterval(timer)
    }
  }, 300)
})

function validate () {
  if (!form.fullName.trim()) return { ok:false, msg:'*Pflichtfeld: Name' }
  if (!form.phone.trim())    return { ok:false, msg:'*Pflichtfeld: Telefon' }
  if (!emailRx.test(form.email.trim())) return { ok:false, msg:'Falsche E-Mail' }
  return { ok:true }
}

const canSubmit = computed(() =>
  !uploading.value &&
  !sending.value &&
  form.fullName.trim() &&
  form.phone.trim() &&
  emailRx.test(form.email.trim()) &&
  termsConfirmed.value 
  // &&
  // recaptchaVerified.value
)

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
    input.value = ''
    return
  }

  cvFile.value = file
  form.cvFileName = file.name

  fileStatus.value = `Ausgewählt: ${file.name}`
  fileOk.value = true
}

let onSubmit = async () => {
  const v = validate()
  if (!v.ok) return false

  // if (!recaptchaVerified.value) {
  //   recaptchaError.value = 'Bitte bestätigen Sie reCAPTCHA'
  //   return false
  // }

  const id = recaptchaWidgetId.value
  const token = id != null && window.grecaptcha ? window.grecaptcha.getResponse(id) : ''
  if (!token) {
    recaptchaError.value = 'Bitte bestätigen Sie reCAPTCHA'
    // recaptchaVerified.value = false
    return false
  }

  try {
    sending.value = true

    const fd = new FormData()
    fd.append('fullName', form.fullName)
    fd.append('phone', form.phone)
    fd.append('email', form.email)
    fd.append('termsConfirmed', termsConfirmed.value ? '1' : '0')
    fd.append('recaptchaToken', token)

    if (cvFile.value) {
      fd.append('file', cvFile.value)
    }

    const res = await fetch(SUBMIT_URL, {
      method: 'POST',
      body: fd
    })

    if (!res.ok) {
      let msg = 'Fehler bei der Übermittlung'
      try {
        const j = await res.json()
        if (j?.message) msg = j.message
      } catch {}
      error.value = msg
      return false
    }

    document.querySelector('#send--container').style.display = 'flex'

    // reset
    form.fullName = ''
    form.phone = ''
    form.email = ''
    form.cvFileName = ''
    form.cvFileUrl = ''
    cvFile.value = null

    termsConfirmed.value = false
    fileStatus.value = ''
    fileOk.value = null
    if (fileInput.value) fileInput.value.value = ''

    if (id != null && window.grecaptcha) window.grecaptcha.reset(id)
    // recaptchaVerified.value = false
    recaptchaError.value = ''

    return true
  } catch (e) {
    console.error(e)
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
            <input v-model="form.phone" type="text" placeholder="Telefon">
            <input v-model="form.email" type="text" placeholder="Email">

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

            <div ref="recaptchaEl"></div>
            <div v-if="recaptchaError" class="file-status">
                {{ recaptchaError }}
            </div>

            <div class="currentjobitem--info__form--terms">
                <button class="contactform--terms__unconfirmed" v-if="!termsConfirmed" @click="termsConfirmed = true"></button>
                <button class="contactform--terms__confirmed" v-else @click="termsConfirmed = false">
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="10" viewBox="0 0 14 10" fill="none"><path d="M4.62189 8.90187L13.1538 0.155595C13.2481 0.0588667 13.3593 0.00718986 13.4872 0.000564648C13.6152 -0.00606057 13.7325 0.0456162 13.8391 0.155595C13.9457 0.265573 13.9993 0.383833 14 0.510375C14.0006 0.636916 13.9473 0.754845 13.8401 0.864161L5.17052 9.75851C5.01349 9.9195 4.83062 10 4.62189 10C4.41316 10 4.23029 9.9195 4.07326 9.75851L0.147541 5.73369C0.0531943 5.63697 0.00408252 5.52202 0.000205266 5.38885C-0.00367199 5.25568 0.0473785 5.13444 0.153357 5.02513C0.259335 4.91581 0.374683 4.86115 0.499401 4.86115C0.62412 4.86115 0.739468 4.91581 0.845446 5.02513L4.62189 8.90187Z" fill="#FFF1E6"/></svg>
                </button>
                Ich stimme der Verarbeitung personenbezogener Daten zu.
            </div>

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
    line-height: 140%; /* 28px */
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
    line-height: 140%; /* 21px */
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