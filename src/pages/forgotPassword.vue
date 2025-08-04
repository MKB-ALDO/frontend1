<template>
  <div class="flex flex-center">
    <q-card class="q-pa-lg q-ma-lg" style="width: 400px; max-width: 90vw;">
      <q-card-section>
        <div class="text-h5 text-primary text-center">Forgot Password</div>
        <div class="text-subtitle2 text-center q-mt-sm">Enter your email to receive a reset link</div>
      </q-card-section>

      <q-form   @submit.prevent="handleSendEmail" ref="formRef">
        <q-card-section>
          <q-input
            v-model="credentials.email"
            label="Email"
            type="email"
            filled
            :rules="[val => !!val || 'Email is required', val => /.+@.+\..+/.test(val) || 'Enter a valid email']"
            dense
          />
        </q-card-section>

        <q-card-actions align="center" class="q-pt-none">
          <q-btn label="Send Reset Link"
                 type="submit"
                 color="primary"
                 class="full-width"


          />
          <router-link to="/login">Back to Login</router-link>
        </q-card-actions>
      </q-form>
    </q-card>
  </div>
</template>

<<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useForgotPassword } from 'stores/forgotPassword'
import { useQuasar } from 'quasar'
import type { QForm } from 'quasar'
import {useAlerts} from "src/utilities/alerts";

const $q = useQuasar()
const router = useRouter()
const storeForgotPassword = useForgotPassword()
const alerts = useAlerts()

const formRef = ref<QForm | null>(null)


const credentials = ref({
  email: '',
})

// Load from sessionStorage
onMounted(() => {
  const storedEmail = sessionStorage.getItem('email')
  if (storedEmail) {
    credentials.value.email = storedEmail
  }
})

// Watch and store email to sessionStorage
watch(() => credentials.value.email, (newVal) => {
  sessionStorage.setItem('email', newVal)
})

function clearStorage() {
  sessionStorage.removeItem('email')
  credentials.value.email = ''
}

async function handleSendEmail() {
  try {
    console.log('Send otp button clicked')

    if (!formRef.value) return

    const isValid = await formRef.value.validate()
    if (!isValid) return
    console.log('reset link sent to:', credentials.value.email)
    await storeForgotPassword.verifyEmail(credentials.value)


    if (storeForgotPassword.response.code === 0) {
      alerts.responseMessageAlertP('otp has been sent successfully!')
      await router.push('/token')

    } else {
      alerts.responseMessageAlertN('Email doesnt exist!')
     console.log('email doesnt exist')
    }

  } catch (err: any) {
    console.error('Unexpected error during forgot password flow:', err)


  }
}

</script>


<style scoped>

</style>

