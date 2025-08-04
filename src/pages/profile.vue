<template>
  <q-page class="profile-page">
    <!-- Profile Header -->
    <div class="profile-header q-pa-lg">
      <div class="row justify-between items-center">
        <div class="text-h4 text-weight-bold">My Profile</div>
        <div class="action-buttons">
          <q-btn
            outline
            color="red"
            label="Edit Profile"
            icon="edit"
            @click="showPopup = true"
          />
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="profile-content q-pa-lg">
      <div class="row q-col-gutter-lg">
        <!-- Profile Summary Column -->
        <div class="col-12 col-md-4">
          <q-card class="profile-card shadow-3">
            <q-card-section class="text-center">
              <!-- Avatar Section -->
              <div class="avatar-container q-mb-md">
                <q-avatar
                  size="150px"
                  :color="avatarColor"
                  text-color="white"
                  font-size="3.5rem"
                  class="profile-avatar"
                >
                  {{ initials }}
                </q-avatar>
                <q-btn
                  round
                  color="primary"
                  icon="photo_camera"
                  class="avatar-edit-btn"
                  @click="triggerFileUpload"
                  size="sm"
                />
              </div>

              <div class="text-h6 q-mb-xs">{{ form.fullName || 'N/A' }}</div>
              <div class="text-subtitle2 text-grey-7">{{ form.role || 'N/A' }}</div>
            </q-card-section>

            <q-separator />

            <q-card-section>
              <div class="q-gutter-y-md">
                <div class="row items-center">
                  <q-icon name="email" color="grey" size="sm" class="q-mr-sm" />
                  <span class="text-caption">{{ form.email || 'N/A' }}</span>
                </div>
                <div class="row items-center">
                  <q-icon name="phone" color="grey" size="sm" class="q-mr-sm" />
                  <span class="text-caption">{{ form.phone || 'N/A' }}</span>
                </div>
                <div class="row items-center">
                  <q-icon name="code" color="grey" size="sm" class="q-mr-sm" />
                  <span class="text-caption">{{ form.role || 'N/A' }}</span>
                </div>
<!--                <div class="row items-start">-->
<!--                  <q-icon name="home" color="grey" size="sm" class="q-mr-sm" />-->
<!--                  <span class="text-caption">{{ form.address || 'N/A' }}</span>-->
<!--                </div>-->
              </div>
            </q-card-section>
          </q-card>
        </div>

        <!-- Account Settings Column -->
        <div class="col-12 col-md-8">
          <!-- Password Change Card -->
          <q-card class="settings-card shadow-3 q-mb-md">
            <q-card-section>
              <div class="text-h6 text-weight-medium q-mb-md">Change Password</div>

              <q-form
                ref="passwordFormRef"
                @submit.prevent="changePasswordHandler"
                class="q-gutter-md"
              >
                <q-input
                  v-model="oldPassword"
                  label="Current Password"
                  type="password"
                  :rules="[val => !!val || 'Required']"
                  outlined
                  dense
                />

                <q-input
                  v-model="newPassword"
                  label="New Password"
                  type="password"
                  :rules="[val => val.length >= 8 || 'Minimum 8 characters']"
                  outlined
                  dense
                />

                <q-input
                  v-model="confirmPassword"
                  label="Confirm Password"
                  type="password"
                  :rules="[val => val === newPassword || 'Passwords must match']"
                  outlined
                  dense
                />

                <div class="row justify-end q-mt-md">
                  <q-btn
                    label="Update Password"
                    color="primary"
                    type="submit"
                    unelevated
                    :loading="updatingPassword"
                  />
                </div>
              </q-form>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>

    <!-- Edit Profile Dialog -->
    <q-dialog v-model="showPopup" persistent>
      <q-card style="width: 700px; max-width: 90vw;">
        <q-card-section class="row items-center q-pb-none">
          <div class="text-h6">Edit Profile</div>
          <q-space />
          <q-btn icon="close" flat round dense v-close-popup />
        </q-card-section>

        <q-separator />

        <q-form @submit.prevent="saveProfile" class="q-gutter-md">
          <q-card-section class="q-pt-none">
            <div class="row q-col-gutter-md">
              <div class="col-12 col-md-6">
                <q-input
                  v-model="form.fullName"
                  label="Full Name"
                  :rules="[val => !!val || 'Required']"
                  outlined
                  dense
                />

                <q-input
                  v-model="form.email"
                  label="Email"
                  type="email"
                  :rules="[val => !!val || 'Required', val => /.+@.+\..+/.test(val) || 'Invalid email']"
                  outlined
                  dense
                />

                <q-input
                  v-model="form.phone"
                  label="Phone Number"
                  mask="(###) ### - ####"
                  unmasked-value
                  outlined
                  dense
                />
              </div>

              <div class="col-12 col-md-6">
<!--                <q-input-->
<!--                  v-model="form.github"-->
<!--                  label="GitHub Username"-->
<!--                  outlined-->
<!--                  dense-->
<!--                />-->

<!--                <q-input-->
<!--                  v-model="form.address"-->
<!--                  label="Address"-->
<!--                  type="textarea"-->
<!--                  outlined-->
<!--                  dense-->
<!--                  autogrow-->
<!--                />-->

                <q-input
                  v-model="form.role"
                  label="Role"
                  outlined
                  dense
                  readonly
                />

                <q-file
                  v-model="profilePicture"
                  label="Profile Picture"
                  accept="image/*"
                  outlined
                  dense
                  :max-file-size="2 * 1024 * 1024"
                  @rejected="onFileRejected"
                  clearable
                >
                  <template v-slot:hint>
                    Max 2MB (JPEG, PNG)
                  </template>
                </q-file>
              </div>
            </div>
          </q-card-section>

          <q-card-actions align="right" class="q-px-md q-pb-md">
            <q-btn label="Cancel" color="grey" flat v-close-popup />
            <q-btn label="Save Changes" color="primary" type="submit" :loading="savingProfile" />
          </q-card-actions>
        </q-form>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { useUser } from 'stores/user'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const userStore = useUser()

// UI State
const showPopup = ref(false)
const savingProfile = ref(false)
const updatingPassword = ref(false)

// Form Refs
const passwordFormRef = ref()

// Form Data with all fields
const form = ref({
  fullName: userStore.user?.fullName || '',
  email: userStore.user?.email || '',
  phone: userStore.user?.phone || '',
  // github: userStore.user?.github || '',
  // address: userStore.user?.address || '',
  role: userStore.user?.role || 'N/A' // Role is not editable
})

const profilePicture = ref<File | null>(null)
const oldPassword = ref('')
const newPassword = ref('')
const confirmPassword = ref('')

// Computed Properties
const initials = computed(() => {
  if (!form.value.fullName) return 'U'
  return form.value.fullName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
})

const avatarColor = computed(() => {
  if (!form.value.fullName) return 'primary'
  let hash = 0
  for (let i = 0; i < form.value.fullName.length; i++) {
    hash = form.value.fullName.charCodeAt(i) + ((hash << 5) - hash)
  }
  return '#' + (hash & 0x00FFFFFF).toString(16).padStart(6, '0')
})

// Methods
function triggerFileUpload() {
  // Implementation for direct file upload trigger if needed
}

function onFileRejected(rejectedEntries: any[]) {
  $q.notify({
    type: 'negative',
    message: rejectedEntries[0]?.failedPropValidation === 'max-file-size'
      ? 'File size exceeds 2MB'
      : 'Invalid file type'
  })
}

async function saveProfile() {
  savingProfile.value = true
  try {
    const formData = new FormData()
    Object.entries(form.value).forEach(([key, value]) => {
      if (key !== 'role') { // Don't include role in form data
        formData.append(key, value)
      }
    })
    if (profilePicture.value) {
      formData.append('profilePicture', profilePicture.value)
    }

    await userStore.updateUserProfile(formData)

    $q.notify({ type: 'positive', message: 'Profile updated successfully' })
    showPopup.value = false
  } catch (error) {
    $q.notify({ type: 'negative', message: 'Failed to update profile' })
  } finally {
    savingProfile.value = false
  }
}

async function changePasswordHandler() {
  updatingPassword.value = true
  try {
    await userStore.changeUserPassword({
      // email: form.value.email,
      oldPassword: oldPassword.value,
      newPassword: newPassword.value
    })
    $q.notify({ type: 'positive', message: 'Password changed successfully' })
    oldPassword.value = ''
    newPassword.value = ''
    confirmPassword.value = ''
  } catch (error) {
    $q.notify({ type: 'negative', message: 'Failed to change password' })
  } finally {
    updatingPassword.value = false
  }
}
</script>

<style lang="scss" scoped>
.profile-page {
  background-color: #f5f7fa;
}

.profile-header {
  padding-top: 24px;
  padding-bottom: 24px;
}

.profile-content {
  max-width: 1200px;
  margin: 0 auto;
  padding-top: 24px;
  padding-bottom: 48px;
}

.profile-card, .settings-card {
  border-radius: 12px;

  .q-card__section {
    padding: 24px;
  }
}

.avatar-container {
  position: relative;
  display: inline-block;

  .avatar-edit-btn {
    position: absolute;
    bottom: 8px;
    right: 8px;
    background: white;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  }
}

.profile-avatar {
  border: 4px solid white;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

@media (max-width: 600px) {
  .profile-header {
    padding: 16px;

    .text-h4 {
      font-size: 1.5rem;
    }
  }

  .action-buttons {
    .q-btn {
      margin-top: 8px;
    }
  }
}
</style>
