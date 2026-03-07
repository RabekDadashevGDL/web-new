<script setup>
import { ref, reactive, onMounted, computed } from 'vue'

const content = defineProps({
  FormFirstInput_placeholder: { type: String, default: '' },
  FormSecondInput_placeholder: { type: String, default: '' },
  FormThirdInput_placeholder: { type: String, default: '' },
  FormFourthInput_placeholder: { type: String, default: '' },
  FormTerms: { type: String, default: '' },
  FormButton: { type: String, default: '' },
})

const form = reactive({
  first: '',
  second: '',
  third: '',
  message: ''
})

const termsConfirmed = ref(false)

const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phoneRx = /^\+?[0-9\s\-()]{7,20}$/

const errors = ref({
  first: '',
  second: '',
  third: '',
  message: '',
  terms: '',
  recaptcha: '',
})
const touched = ref({
  first: false,
  second: false,
  third: false,
  message: false,
})

const loading = ref(false)
const submitError = ref('')

// reCAPTCHA
const recaptchaEl = ref(null)
const recaptchaWidgetId = ref(null)
const recaptchaVerified = ref(false)
const RECAPTCHA_SITE_KEY = useRuntimeConfig().public.recaptchaSiteKey

const endpoint = computed(() => {
  const base = import.meta.env.VITE_BACKEND_API_URL || ''
  return base ? `${base.replace(/\/+$/,'')}/?action=resume` : '/?action=resume'
})

const setFieldError = (key, msg) => {
  errors.value[key] = msg || ''
}

const validateField = (key) => {
  const v = String(form[key] || '').trim()

  if (!v) {
    setFieldError(key, '*Pflichtfeld')
    return false
  }

  if (key === 'third' && !emailRx.test(v)) {
    setFieldError('third', 'Falsche E-Mail')
    return false
  }

  if (key === 'second' && !phoneRx.test(v)) {
    setFieldError('second', 'Falsche Telefonnummer')
    return false
  }

  setFieldError(key, '')
  return true
}

const validateAll = () => {
  touched.value.first = true
  touched.value.second = true
  touched.value.third = true
  touched.value.message = true

  const okFirst = validateField('first')
  const okSecond = validateField('second')
  const okThird = validateField('third')
  const okMsg = validateField('message')

  // terms
  if (!termsConfirmed.value) setFieldError('terms', '*Pflichtfeld')
  else setFieldError('terms', '')

  // recaptcha
  if (!recaptchaVerified.value) setFieldError('recaptcha', 'Bitte bestätigen Sie reCAPTCHA')
  else setFieldError('recaptcha', '')

  return okFirst && okSecond && okThird && okMsg && termsConfirmed.value && recaptchaVerified.value
}

const focusFirstError = () => {
  const order = [
    ['first', '#input_first'],
    ['second', '#input_second'],
    ['third', '#input_third'],
    ['message', '#input_message'],
  ]
  const hit = order.find(([k]) => errors.value[k])
  if (hit) document.querySelector(hit[1])?.focus()
}

onMounted(() => {
  if (window.grecaptcha && recaptchaEl.value) {
    window.grecaptcha.ready(() => {
      recaptchaWidgetId.value = window.grecaptcha.render(recaptchaEl.value, {
        sitekey: RECAPTCHA_SITE_KEY,
        callback: () => {
          recaptchaVerified.value = true
          setFieldError('recaptcha', '')
        },
        'expired-callback': () => {
          recaptchaVerified.value = false
          setFieldError('recaptcha', 'Bitte bestätigen Sie reCAPTCHA erneut')
        }
      })
    })
  }
})

const getRecaptchaToken = () => {
  const id = recaptchaWidgetId.value
  if (id == null || !window.grecaptcha) return ''
  return window.grecaptcha.getResponse(id) || ''
}

async function onSubmit () {
  submitError.value = ''

  const ok = validateAll()
  if (!ok) {
    focusFirstError()
    return
  }

  const token = getRecaptchaToken()
  if (!token) {
    recaptchaVerified.value = false
    setFieldError('recaptcha', 'Bitte bestätigen Sie reCAPTCHA')
    return
  }

  loading.value = true
  try {
    const fd = new FormData()
    fd.append('name', String(form.first || '').trim())
    fd.append('phone', String(form.second || '').trim())
    fd.append('email', String(form.third || '').trim())
    fd.append('comment', String(form.message || '').trim())
    fd.append('g-recaptcha-response', token)

    const res = await fetch(endpoint.value, { method: 'POST', body: fd })

    if (!res.ok) {
      const text = await res.text().catch(() => '')
      throw new Error(text || `HTTP ${res.status}`)
    }

    form.first = ''
    form.second = ''
    form.third = ''
    form.message = ''
    termsConfirmed.value = false

    errors.value = { first:'', second:'', third:'', message:'', terms:'', recaptcha:'' }
    touched.value = { first:false, second:false, third:false, message:false }

    const id = recaptchaWidgetId.value
    if (id != null && window.grecaptcha) window.grecaptcha.reset(id)
    recaptchaVerified.value = false

    document.querySelector('#send--container')?.style && (document.querySelector('#send--container').style.display = 'flex')
  } catch (err) {
    console.error(err)
    submitError.value = err?.message ?? String(err)
  } finally {
    loading.value = false
  }
}

const onBlur = (key) => {
  touched.value[key] = true
  validateField(key)
}
</script>

<template>
  <form class="contactform--container" @submit.prevent="onSubmit" novalidate>
    <input
      id="input_first"
      v-model="form.first"
      type="text"
      :placeholder="content.FormFirstInput_placeholder"
      :aria-invalid="Boolean(errors.first)"
      @blur="onBlur('first')"
    />
    <small v-if="touched.first && errors.first" class="error">{{ errors.first }}</small>

    <input
      id="input_second"
      v-model="form.second"
      type="text"
      :placeholder="content.FormSecondInput_placeholder"
      :aria-invalid="Boolean(errors.second)"
      @blur="onBlur('second')"
    />
    <small v-if="touched.second && errors.second" class="error">{{ errors.second }}</small>

    <input
      id="input_third"
      v-model="form.third"
      type="email"
      :placeholder="content.FormThirdInput_placeholder"
      :aria-invalid="Boolean(errors.third)"
      @blur="onBlur('third')"
    />
    <small v-if="touched.third && errors.third" class="error">{{ errors.third }}</small>

    <textarea
      id="input_message"
      v-model="form.message"
      :placeholder="content.FormFourthInput_placeholder"
      :aria-invalid="Boolean(errors.message)"
      @blur="onBlur('message')"
    />
    <small v-if="touched.message && errors.message" class="error">{{ errors.message }}</small>

    <div ref="recaptchaEl"></div>
    <small v-if="errors.recaptcha" class="error">{{ errors.recaptcha }}</small>

    <div class="contactform--terms">
      <button
        type="button"
        class="contactform--terms__unconfirmed"
        v-if="!termsConfirmed"
        @click="termsConfirmed = true"
        aria-pressed="false"
      />
      <button
        type="button"
        class="contactform--terms__confirmed"
        v-else
        @click="termsConfirmed = false"
        aria-pressed="true"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="10" viewBox="0 0 14 10" fill="none"><path d="M4.62189 8.90187L13.1538 0.155595C13.2481 0.0588667 13.3593 0.00718986 13.4872 0.000564648C13.6152 -0.00606057 13.7325 0.0456162 13.8391 0.155595C13.9457 0.265573 13.9993 0.383833 14 0.510375C14.0006 0.636916 13.9473 0.754845 13.8401 0.864161L5.17052 9.75851C5.01349 9.9195 4.83062 10 4.62189 10C4.41316 10 4.23029 9.9195 4.07326 9.75851L0.147541 5.73369C0.0531943 5.63697 0.00408252 5.52202 0.000205266 5.38885C-0.00367199 5.25568 0.0473785 5.13444 0.153357 5.02513C0.259335 4.91581 0.374683 4.86115 0.499401 4.86115C0.62412 4.86115 0.739468 4.91581 0.845446 5.02513L4.62189 8.90187Z" fill="#FFF1E6"/></svg>
      </button>
      {{ content.FormTerms }}
    </div>
    <small v-if="errors.terms" class="error">{{ errors.terms }}</small>

    <button class="contactform--button" type="submit" :disabled="loading">
      {{ loading ? '...' : content.FormButton }}
    </button>
    <small v-if="submitError" class="error">{{ submitError }}</small>
  </form>
</template>

<style scoped>
.contactform--container {
    gap: 20px;
    width: 100%;
    border-radius: 50px;
    background: #FFF3EB;
    padding: 30px;
    display: flex;
    align-items: center;
    flex-direction: column;
}
.contactform--container input {
    width: 100%;
    height: 54px;
    font-family: "Montserrat", sans-serif;
    font-size: 18px;
    font-weight: 300;
    border-radius: 100px;
    background: #FFFCF9;
    border: none;
    padding-left: 20px;
}
.contactform--container textarea {
    width: 100%;
    height: 128px;
    border-radius: 30px;
    background: #FFFCF9;
    border: none;
    resize: none;
    padding: 20px;
    font-family: "Montserrat", sans-serif;
    font-size: 18px;
    font-weight: 300;
    line-height: 29.02px;
}
.contactform--container input::placeholder, .contactform--container textarea::placeholder {
    color: rgba(127, 92, 61, 0.75);
}
.contactform--container input:focus,
.contactform--container textarea:focus,
.contactform--container select:focus {
  outline: none;   
  box-shadow: none;     
}
.contactform--terms {
    display: flex;
    align-items: center;
    font-family: "Montserrat", sans-serif;
    gap: 10px;
    color: rgba(127, 92, 61, 0.50);
    font-size: 16px;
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
.contactform--button {
    width: 100%;
    height: 54px;
    border-radius: 100px;
    background: var(--Color-orange, #FA6A41);
    color: #FFFCF9;
    font-family: "Montserrat", sans-serif;
    font-size: 16px;
    font-weight: 500;
    margin-top: 30px;
}
@media screen and (max-width: 1439px) {
    .contactform--terms {
        font-size: 15px;
    }
}
@media screen and (max-width: 767px) {
    .contactform--container {
        padding: 16px;
    }
    .contactform--terms {
        font-size: 14px;
    }
}
</style>