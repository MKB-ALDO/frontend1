<script setup lang="ts">


import { ref, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useResetPassword } from 'stores/resetPassword'
import { useQuasar } from 'quasar'
import type { QForm } from 'quasar'
import {useAlerts} from "src/utilities/alerts";

const $q = useQuasar()
const router = useRouter()
const storeResetPassword = useResetPassword()
const alerts = useAlerts()


const credentials = ref({
  password: '',
  confirmPassword: '',
  email:''

})
onMounted(() => {
  const email = sessionStorage.getItem('email')
  if (email) {
    credentials.value.email = email
  }
})

watch(() => credentials.value.email, (newVal) => {
  sessionStorage.setItem('email', newVal)
})

const rules = {
  required: (val: string) => !!val || 'This field is required',
  passwordStrength: (val: string) =>
    val.length >= 8 || 'Password must be at least 8 characters long',
  matchPassword: () =>
    credentials.value.password === credentials.value.confirmPassword || 'Passwords do not match'
}



async function handleResetPassword() {
  try {
    console.log('Reset button clicked')

    if (credentials.value.password !== credentials.value.confirmPassword) {
      alerts.responseMessageAlertN('Passwords do not match!')
      return
    }

    await storeResetPassword.changePassword(credentials.value)

    if (storeResetPassword.response.code === 0) {
      console.log(storeResetPassword.response.message)
      alerts.responseMessageAlertP('Password reset successfully.!')
      await router.push('/login')
    } else {
      alerts.responseMessageAlertN(storeResetPassword.error || 'Failed to reset password')
    }

  } catch (err: any) {
    console.error('Unexpected error during reset password:', err)
    alerts.responseMessageAlertN('Unexpected error occurred. Try again.')
  }
}


</script>


<template>
  <div class="flex flex-center">
    <q-card class="q-pa-lg q-ma-lg" style="width: 400px; max-width: 90vw;">
      <q-card-section>
        <div class="text-h5 text-primary text-center">Reset Password</div>
        <div class="text-subtitle2 text-center q-mt-sm">Enter New Password </div>
      </q-card-section>

      <q-form ref="formRef" @submit.prevent="handleResetPassword" >
        <q-card-section>
          <q-input
            v-model="credentials.password"
            label="New Password"
            type="password"
            :rules="[rules.required, rules.passwordStrength]"
            filled
            class="q-mt-md"
          />
          <q-input
            v-model="credentials.confirmPassword"
            label="Confirm Password"
            type="password"
            :rules="[rules.required, rules.matchPassword]"
            filled
            class="q-mt-md"

            dense
          />
        </q-card-section>

        <q-card-actions align="center" class="q-pt-none">
          <q-btn label="Submit"
                 type="submit"
                 color="primary"
                 class="full-width"
          />

        </q-card-actions>
      </q-form>
    </q-card>
  </div>
</template>
<style scoped>

</style>

