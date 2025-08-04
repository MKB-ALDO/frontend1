

<template>

  <div class="row " style="width: 100%;height: 98vh">
    <div class="col-8 col-md-6 flex justify-center content-center bigg ">
      <q-card class="bg-white " style="width:400px;height: 60vh">

        <q-card-section>
       <div class="text-h3 text-center text-primary">LOGIN</div>
          <q-form class="q-gutter-md" @submit.prevent="handleLogin" ref="loginFormRef">

            <q-input
              label="Email"
              v-model="credentials.email"
              :rules="[(val) => !!val || 'email is required']"
            >
            </q-input>
            <q-input

              label="password"
              type="password"
              :rules="[val => !!val || 'Please enter your password']"
              v-model="credentials.password"
            >

            </q-input>
            <q-btn class=" q-ma-lg"
                   color="primary"
                   label="Login"
                   rounded type="submit"
                    style="width:350px;"

            >

            </q-btn>
            <router-link class="text-blue text-right" to="/forgotPassword">Forgotten password?</router-link>
            <router-link class="text-blue text-left" to="/signUp">Create Account</router-link>


          </q-form>
        </q-card-section>
        <q-banner v-if="loginStore.error" class="bg-red text-white q-mt-md">
          {{ loginStore.error }}
        </q-banner>
      </q-card>
    </div>
  </div>

</template>

<style scoped>

.bigg {
  background-color: #c7e2fa;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 100vh;
  width: 100%;
}

</style>

<script lang="ts" setup>
import { ref, onMounted ,computed,watch} from 'vue'
import { useRouter } from 'vue-router'
import { useUser } from 'stores/user'

const router = useRouter()
const loginStore = useUser()
const loginFormRef = ref()
const credentials = ref({
  email: '',
  password: ''
})

const isLoggedIn = computed(() => Object.keys(loginStore.user || {}).length > 0)

watch(isLoggedIn, (val) => {
  if (val) {
    router.push('/')
  }
})


async function handleLogin() {
  const isValid = await loginFormRef.value.validate()
  if (!isValid) return

  await loginStore.loginnUser(credentials.value)

  if (loginStore.response.code === 0) {
   await router.push('/')
  }
}
</script>
