<template>
  <div class="flex flex-center">
    <q-card class="q-ma-lg q-pa-lg" style="width: 700px; max-width: 100vh;">
      <q-card-section>
        <div class="text-h6 text-center text-primary">Create an Account</div>
      </q-card-section>

      <q-form @submit.prevent="handleSubmit" ref="signupForm">
        <q-card-section>
          <q-input
            v-model="useUsers.fullName"
            label="Full Name"
            :rules="[val => !!val || 'Full Name is required']"
            filled
            dense
          />

          <q-input
            v-model="useUsers.email"
            label="Email"
            type="email"
            :rules="[val => !!val || 'Email is required']"
            filled
            dense
            class="q-mt-md"
          />
          <q-input
            v-model="useUsers.phone"
            label="Phone"
            type="tel"
            :rules="[val => !!val || 'phone number is required']"
            filled
            dense
            class="q-mt-md"
          />


          <q-input
            v-model="useUsers.password"
            label="Password"
            type="password"
            :rules="[val => !!val || 'Password is required']"
            filled
            dense
            class="q-mt-md"
          />

          <q-input
            v-model="useUsers.confirmPassword"
            label="Confirm Password"
            type="password"

            :rules="[
              val => !!val || 'Confirm Password is required',
              // val => val === form.password || 'Passwords do not match'
            ]"
            filled
            dense
            class="q-mt-md"
          />
          <q-select
            v-model="useUsers.role"
            label="Roles"
            :options="['member','teamLeader','IThead','QAManager','Manager' ]"
            dense

            outlined
            filled

          />

        </q-card-section>

        <q-card-actions align="center">
          <q-btn
            type="submit"
            label="Sign Up"
            color="primary"
            class="full-width"
          />
        </q-card-actions>
      </q-form>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
import {ref, computed} from 'vue';
import {useQuasar} from 'quasar';
import {useUser} from 'stores/user'
import {useRouter} from "vue-router";

const router = useRouter();

const $q = useQuasar();
const userStore = useUser();

const signupForm = ref();
const useUsers = computed(() => {
  return userStore.user;
})


async function handleSubmit() {
  const isValid = await signupForm.value.validate();
  if (!isValid) return;

  await userStore.registerUsers(useUsers.value)

if (userStore.response.code===0) {
  await router.push('/login');
}

}
</script>


}
