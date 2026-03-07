<script setup>
const { block } = defineProps({ block: { type: Object, required: true } })

let IBAN = block.IBAN
let BIC  = block.BIC

const copiedIban = ref(false)
const copiedBic  = ref(false)

async function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
  } else {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
  }
}

async function onCopyIban() {
  await copyToClipboard(IBAN)
  copiedIban.value = true
  setTimeout(() => (copiedIban.value = false), 1500)
}

async function onCopyBic() {
  await copyToClipboard(BIC)
  copiedBic.value = true
  setTimeout(() => (copiedBic.value = false), 1500)
}
</script>

<template>
    <div class="donate--methods">
        <!-- IBAN -->
        <div class="donate--method">
            <div class="donate--method__name">
            <span>IBAN</span> {{ IBAN }}
            </div>
            <button
                class="donate--method__copy"
                type="button"
                @click="onCopyIban"
                :aria-label="copiedIban ? 'Kopiert' : 'IBAN kopieren'"
                title="Kopieren"
            >
            <svg v-if="!copiedIban" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">
                <path d="M6 11C6 8.172 6 6.757 6.879 5.879C7.757 5 9.172 5 12 5H15C17.828 5 19.243 5 20.121 5.879C21 6.757 21 8.172 21 11V16C21 18.828 21 20.243 20.121 21.121C19.243 22 17.828 22 15 22H12C9.172 22 7.757 22 6.879 21.121C6 20.243 6 18.828 6 16V11Z" stroke="#FA6A41" stroke-width="1.5"/>
                <path d="M6 19C5.20435 19 4.44129 18.6839 3.87868 18.1213C3.31607 17.5587 3 16.7956 3 16V10C3 6.229 3 4.343 4.172 3.172C5.344 2.001 7.229 2 11 2H15C15.7956 2 16.5587 2.31607 17.1213 2.87868C17.6839 3.44129 18 4.20435 18 5" stroke="#FA6A41" stroke-width="1.5"/>
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" fill="none" stroke="#21a168" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
        </div>

        <!-- BIC -->
        <div class="donate--method">
            <div class="donate--method__name">
            <span>BIC</span> {{ BIC }}
            </div>
            <button
                class="donate--method__copy"
                type="button"
                @click="onCopyBic"
                :aria-label="copiedBic ? 'Kopiert' : 'BIC kopieren'"
                title="Kopieren"
            >
            <svg v-if="!copiedBic" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">
                <path d="M6 11C6 8.172 6 6.757 6.879 5.879C7.757 5 9.172 5 12 5H15C17.828 5 19.243 5 20.121 5.879C21 6.757 21 8.172 21 11V16C21 18.828 21 20.243 20.121 21.121C19.243 22 17.828 22 15 22H12C9.172 22 7.757 22 6.879 21.121C6 20.243 6 18.828 6 16V11Z" stroke="#FA6A41" stroke-width="1.5"/>
                <path d="M6 19C5.20435 19 4.44129 18.6839 3.87868 18.1213C3.31607 17.5587 3 16.7956 3 16V10C3 6.229 3 4.343 4.172 3.172C5.344 2.001 7.229 2 11 2H15C15.7956 2 16.5587 2.31607 17.1213 2.87868C17.6839 3.44129 18 4.20435 18 5" stroke="#FA6A41" stroke-width="1.5"/>
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" fill="none" stroke="#21a168" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
        </div>
    </div>
</template>

<style scoped>
.donate--methods {
    display: flex;
    gap: 25px;
    margin-top: 50px;
}
.donate--method {
    color: #7F5C3D;
    font-family: "Montserrat", sans-serif;
    font-size: 20px;
    line-height: 140%;
    padding: 30px 26px;
    gap: 40px;
    display: flex;
}
.donate--method span {
    color: #FA6A41;
}
.donate--method__copy {
    cursor: pointer;
    max-width: 36px;
    min-width: 36px;
    height: 26px;
}
@media screen and (max-width: 1439px) {
    .donate--methods {
        gap: 20px;
        flex-direction: column;
    }
}
@media screen and (max-width: 767px) {
    .donate--methods {
        margin-top: 40px;
        gap: 16px;
    }
    .donate--method {
        font-size: 16px;
        gap: 10px;
        justify-content: space-between;
    }
    .donate--method__name {
        word-break: break-all;
    }
}
</style>