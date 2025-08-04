<template>
  <div class="q-pa-md row justify-center">
    <div class="col-12 col-md-8">
      <q-card class="q-pa-md shadow-2 myformm" style="max-width: 700px; width: 100%;">
        <q-card-section>
          <div class="text-h5 text-primary text-center">Change Request - Step 1: Details</div>
          <div class="text-subtitle2 text-grey text-center q-mb-md">
            Please fill in the required details to begin the change request process.
          </div>
        </q-card-section>

        <q-form @submit.prevent="handleSubmit" ref="formRef" class="q-gutter-md">
          <q-select
            v-model="editEntries.sourceOfChange"
            :options="[
              { label: 'Internal', value: 'Internal' },
              { label: 'External', value: 'External' }
            ]"
            label="Source of Change"
            option-label="label"
            option-value="value"
            emit-value
            map-options
            filled
            :disable="!editEnabled"
            :rules="[val => !!val || 'Required']"
          />

          <div>
            <div class="text-subtitle2 q-mb-sm">Type of Change</div>
            <div class="q-gutter-sm">
              <q-checkbox
                v-for="(option, index) in typeOfChange"
                :key="index"
                v-model="editEntries.typeOfChange"
                :label="option"
                :val="option"
                dense
                :disable="!editEnabled"
                class="q-mb-sm"
              />
            </div>
            <div v-if="!editEntries.typeOfChange.length" class="text-negative text-caption q-mt-xs">
              At least one type must be selected
            </div>
          </div>

          <q-input
            v-model="editEntries.requestBy"
            label="Requested By"
            filled
            :disable="!editEnabled"
            :rules="[val => !!val || 'Required']"
          />

          <q-input
            v-model="editEntries.clientName"
            label="Client Name / Department"
            filled
            :disable="!editEnabled"
            :rules="[val => !!val || 'Required']"
          />

          <q-input
            v-model="editEntries.costImplication"
            label="Cost Implication"
            filled
            :disable="!editEnabled"
            :rules="[val => !!val || 'Required']"
          />

          <q-input
            v-model="editEntries.changeDescription"
            label="Change Description"
            type="textarea"
            filled
            :disable="!editEnabled"
            :rules="[val => !!val || 'Required']"
          />

          <q-card-actions align="right">
            <q-btn label="Next" color="primary" type="submit" />
          </q-card-actions>

          <div v-if="errorMessage" class="text-negative q-mt-md">
            <strong>Error:</strong> {{ errorMessage }}
          </div>

          <div class="row q-mt-md q-gutter-sm">
            <q-btn
              v-if="!submitted"
              class="q-ma-sm"
              color="primary"
              label="Submit"
              @click="handleSubmit"
            />
            <q-btn
              label="Edit"
              color="secondary"
              flat
              class="q-ml-sm"
              @click="enableEdit"
            />
            <q-btn
              color="secondary"
              label="Add New Request"
              @click="showAddDialog = true"
              class="q-ml-auto"
            />
          </div>
        </q-form>
      </q-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useChangeDetailsStore } from 'stores/changeDetails'
import { useDisplayChangeTypes } from 'stores/Displays'
import { useUser } from 'stores/user'

const router = useRouter()
const displayChangeTypesStore = useDisplayChangeTypes()
const changeDetailsStore = useChangeDetailsStore()
const userStore = useUser()

const submitted = ref(false)
const editEnabled = ref(true)
const showAddDialog = ref(false)
const errorMessage = ref('')

const typeOfChange = computed(() => displayChangeTypesStore.displayChangeTypes)

const editEntries = ref({
  changeRequestNumberId: 0,
  sourceOfChange: '',   // will be a string now
  typeOfChange: [] as string[],
  requestBy: '',
  clientName: '',
  costImplication: '',
  changeDescription: '',
})

const enableEdit = () => {
  editEnabled.value = true
  submitted.value = false
  errorMessage.value = ''
}

const handleSubmit = async () => {
  errorMessage.value = ''
  try {
    const payload = {
      sourceOfChange: editEntries.value.sourceOfChange,
      requestBy: editEntries.value.requestBy,
      clientName: editEntries.value.clientName,
      costImplication: editEntries.value.costImplication,
      changeDescription: editEntries.value.changeDescription,
      typeOfChange: editEntries.value.typeOfChange,
    }

    console.log('Submitting change Details :', JSON.stringify(payload, null, 2))
    sessionStorage.setItem('changeDetails', JSON.stringify(payload))

    await changeDetailsStore.enterDetails(payload)

    if (changeDetailsStore.apiResponse.code === 0) {
      submitted.value = true
      editEnabled.value = false
      await router.push('/riskAssessment')
    } else {
      errorMessage.value = changeDetailsStore.error || 'Submission failed'
    }
  } catch (error: any) {
    if (error.response && error.response.data) {
      errorMessage.value = error.response.data.message || JSON.stringify(error.response.data)
    } else {
      errorMessage.value = error.message || 'Unknown error occurred'
    }
    console.error('Submission error:', error)
  }
}

onMounted(async () => {
  if (!typeOfChange.value.length) await displayChangeTypesStore.fetchDisplayChangeTypes()
  if (!editEntries.value.requestBy) {
    editEntries.value.requestBy = userStore.user?.fullname || 'John Doe'
  }
  if (!editEntries.value.clientName) {
    editEntries.value.clientName = userStore.loginUser?.department || 'Client Company'
  }
})
</script>

<style scoped>
.myformm {
  background-color: #f9f9fc;
  border-radius: 12px;
}
</style>
