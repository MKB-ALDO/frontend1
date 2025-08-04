<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useOtp } from 'stores/otp'
import { useQuasar } from 'quasar'
import type { QForm } from 'quasar'
import {useAlerts} from "src/utilities/alerts";

const $q = useQuasar()
const router = useRouter()
const otpStore = useOtp()
const alerts = useAlerts()

const formRef = ref<QForm | null>(null)


const credentials = ref<{ otpCode: number; email: string }>({
  email: sessionStorage.getItem('email') || '',
  otpCode: 0
})


// Load from sessionStorage
onMounted(() => {
  const storedOtp = sessionStorage.getItem('otp')
  if (storedOtp) {
    credentials.value.otpCode = parseInt(storedOtp, 10)
  }
});
// Watch and store email to sessionStorage
watch(() => credentials.value.otpCode, (newVal) => {
  sessionStorage.setItem('otpCode', newVal.toString())
})

function clearStorage() {
  sessionStorage.removeItem('otpCode')
  credentials.value.otpCode= 0
}

async function handleSentOtp() {
  try {
    console.log('confirm otp entered button clicked')

    if (!formRef.value) return

    const isValid = await formRef.value.validate()
    if (!isValid) return
    console.log('sending OTP verification for :', credentials.value)

    await otpStore.verifyOtp(credentials.value)


    if (otpStore.response.code === 0) {
      alerts.responseMessageAlertP('otp confirmed!')
      await router.push('/resetPassword')

    } else {
      alerts.responseMessageAlertN(otpStore.response.message||'Invalid email or otp!')
      console.log('Invalid email or otp',otpStore.response)
    }

  } catch (err: any) {
    console.error('Unexpected error during OTP verification:', err)
    alerts.responseMessageAlertN(err.response?.data?.message || 'Something went wrong!')
  }
}
</script>


<template>
  <div class="flex flex-center">
    <q-card class="q-pa-lg q-ma-lg" style="width: 400px; max-width: 90vw;">
      <q-card-section>
        <div class="text-h5 text-primary text-center">Enter Token Received</div>
        <div class="text-subtitle2 text-center q-mt-sm">Enter the token you received </div>
      </q-card-section>

      <q-form ref="formRef" @submit.prevent="handleSentOtp" >
        <q-card-section>
          <q-input
            v-model="credentials.otpCode"
            label="Token"
            type="number"
            filled
            :rules="[val => !!val || 'token is required', ]"
            dense
          />
        </q-card-section>

        <q-card-actions align="center" class="q-pt-none">
          <q-btn label="Send" type="submit" color="primary" class="full-width" />
          <router-link to="/login">Back to Login</router-link>
        </q-card-actions>
      </q-form>
    </q-card>
  </div>
</template>
<style scoped>

</style>

