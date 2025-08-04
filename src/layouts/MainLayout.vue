<template>
  <q-layout view="hHh Lpr lFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn
          flat
          dense
          icon="menu"
          @click="left = !left"
          class="lt-md"
          aria-label="Menu"
        />

        <q-toolbar-title>
          Change Request Form
        </q-toolbar-title>

        <q-btn
          v-if="!isLoggedIn"
          flat
          icon="login"
          label="Login"
          @click="goToLogin"
        />

        <q-btn-dropdown
          v-else
          flat
          stretch
          :label="FullName"
          class="q-ml-sm"
        >
          <q-list>
            <q-item class="bg-grey-2">
              <q-item-section avatar>
                <q-avatar v-if="auth.user.avatar" size="lg">
                  <img :src="auth.user.avatar" />
                </q-avatar>
                <q-avatar v-else icon="person" color="primary" text-color="white" size="lg" />
              </q-item-section>
              <q-item-section>
                <q-item-label class="text-weight-bold">{{ FullName }}</q-item-label>
                <q-item-label caption>Welcome back!</q-item-label>
              </q-item-section>
            </q-item>

            <q-separator />

            <q-item clickable v-ripple @click="goToProfile">
              <q-item-section avatar>
                <q-icon name="person" />
              </q-item-section>
              <q-item-section>Profile</q-item-section>
            </q-item>

            <q-item clickable v-ripple to="/settings">
              <q-item-section avatar>
                <q-icon name="settings" />
              </q-item-section>
              <q-item-section>Settings</q-item-section>
            </q-item>

            <q-separator />

            <q-item clickable v-ripple @click="logout">
              <q-item-section avatar>
                <q-icon name="logout" />
              </q-item-section>
              <q-item-section>Logout</q-item-section>
            </q-item>
          </q-list>
        </q-btn-dropdown>
      </q-toolbar>
    </q-header>

    <q-drawer show-if-above v-model="left" side="left" bordered :width="250">
      <q-list class="q-pt-md">
        <q-separator v-if="isLoggedIn" />

        <q-item clickable v-ripple to="/" exact :active="isActive('/')">
          <q-item-section avatar>
            <q-icon name="home" />
          </q-item-section>
          <q-item-section class="text-weight-bold">Home</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/profile" :active="isActive('/profile')">
          <q-item-section avatar>
            <q-icon name="person" />
          </q-item-section>
          <q-item-section class="text-weight-bold">Profile</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/changeDetails" :active="isActive('/changeDetails')">
          <q-item-section avatar>
            <q-icon name="note_add" />
          </q-item-section>
          <q-item-section class="text-weight-bold">Change Details</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/riskAssessment" :active="isActive('/riskAssessment')">
          <q-item-section avatar>
            <q-icon name="assessment" />
          </q-item-section>
          <q-item-section class="text-weight-bold">Risk Assessment</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/changeImpactEvaluation" :active="isActive('/changeImpactEvaluation')">
          <q-item-section avatar>
            <q-icon name="analytics" />
          </q-item-section>
          <q-item-section class="text-weight-bold">Change Impact Evaluation</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/implementation" :active="isActive('/implementation')">
          <q-item-section avatar>
            <q-icon name="assignment_turned_in" />
          </q-item-section>
          <q-item-section class="text-weight-bold">Change Implementation</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/approvalRejectionSignOff" :active="isActive('/approvalRejectionSignOff')">
          <q-item-section avatar>
            <q-icon name="how_to_reg" />
          </q-item-section>
          <q-item-section class="text-weight-bold">Approval/Rejection Sign Off</q-item-section>
        </q-item>

        <q-separator class="q-mt-md" />

        <q-item clickable v-ripple @click="logout">
          <q-item-section avatar>
            <q-icon name="logout" />
          </q-item-section>
          <q-item-section class="text-weight-bold">Logout</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUser } from 'stores/user'

const router = useRouter()
const route = useRoute()
const auth = useUser()

const left = ref(false)

const isLoggedIn = computed(() => {
  return auth.user && Object.keys(auth.user).length > 0
})
const rawUser = sessionStorage.getItem('user');

if (rawUser && rawUser !== 'undefined') {
  try {
    const user = JSON.parse(rawUser);
    console.log(' Valid user:', user);
  } catch (e) {
    console.warn(' JSON parse error:', e);
  }
} else {
  console.log(' No valid user session found.');
}

const FullName = computed(() => auth.user?.fullName || 'User')

function isActive(path) {
  return route.path === path
}

function goToLogin() {
  router.push('/login')
}

function goToProfile() {
  router.push('/profile')
}

function logout() {
  auth.logoutUser()
  router.push('/login')
}
</script>

<style lang="scss" scoped>
.q-drawer {
  background-color: #ffffff;
  transition: all 0.3s ease-in-out;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.08);
}

.q-item {
  transition: background-color 0.2s ease-in-out;
  border-radius: 8px;
  margin: 4px 8px;
}

.q-item:hover {
  background-color: #eeeeee; // light gray hover
}

.q-item--active {
  background-color: #d6d6d6 !important; // active state gray
  font-weight: bold;
}

.q-item-section.text-weight-bold {
  font-size: 1rem;
}

.q-avatar {
  transition: transform 0.3s ease;
}

.q-avatar:hover {
  transform: scale(1.1);
}

.q-toolbar-title {
  font-weight: 600;
  font-size: 1.3rem;
}

.q-separator {
  margin: 6px 0;
}
</style>
