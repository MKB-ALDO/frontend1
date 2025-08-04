<script setup lang="ts">
import {ref, computed, onMounted} from 'vue'
import {useRouter} from 'vue-router'
import type {QForm} from 'quasar'

import {useChangeImpactEvaluation} from 'stores/changeImpactEvaluation'
import {
  useDisplayChangeImpact,
  useDisplayChangePriority,
  useDisplayChangeImpactArea
} from 'stores/Displays'
import {displayChangeImpact, displayChangePriority} from "components/models";

const changeImpactEvaluationStore = useChangeImpactEvaluation()
const priorityStore = useDisplayChangePriority()
const impactStore = useDisplayChangeImpact()
const areaStore = useDisplayChangeImpactArea()

const changePriority = computed(() => priorityStore.displayChangePriority)
const changeImpact = computed(() => impactStore.displayChangeImpact)
const changeImpactArea = computed(() => areaStore.displayChangeImpactArea)

const formRef = ref<QForm | null>(null)
const formEntries = ref({
  changeType: [] as string[],
  changePriority:'',
  changeImpact: '',
  summaryChangeTest: '',
  conductedBy: '',
  environmentImpacted: ''
})

const router = useRouter()

onMounted(async () => {
  if (!changePriority.value.length) await priorityStore.fetchDisplayChangePriority()
  if (!changeImpact.value.length) await impactStore.fetchDisplayChangeImpact()
  if (!changeImpactArea.value.length) await areaStore.fetchDisplayChangeImpactArea()
})

async function handleNext() {
  const isValid = await formRef.value?.validate()
  if (!isValid) return

  console.log('Submitting Change Impact Evaluation:', JSON.stringify(formEntries.value, null, 2))
  sessionStorage.setItem('changeImpactEvaluation', JSON.stringify(formEntries.value))

  await changeImpactEvaluationStore.enterChangeImpactEvaluation(formEntries.value)

  if (changeImpactEvaluationStore.response.code === 0) {
    await router.push('/approvalRejectionSignOff')
  } else {
    alert(changeImpactEvaluationStore.error || 'Submission failed')
  }
}

function clearForm() {
  formEntries.value = {
    changeType: [],
    changePriority: '',
    changeImpact: '',
    summaryChangeTest: '',
    conductedBy: '',
    environmentImpacted: ''
  }
}
</script>

<template>
  <div class="q-pa-md flex flex-center">
    <q-card class="q-pa-lg shadow-2 " style="max-width: 700px; width: 100%;">
      <q-card-section class=" text-white">
        <div class="text-h5 text-primary text-center">Step 3: Change Impact Evaluation</div>
      </q-card-section>

      <q-form ref="formRef" @submit.prevent="handleNext">
        <q-card-section>
          <div class="text-subtitle1 text-weight-bold q-mb-sm">Change Type</div>
          <div class="q-gutter-sm">
            <q-checkbox
              v-for="(option, index) in changeImpactArea"
              :key="'type-' + index"
              v-model="formEntries.changeType"
              :label="option"
              :val="option"
              dense
              color="primary"
            />
          </div>
        </q-card-section>

        <q-separator spaced/>

        <q-card-section>
          <div class="text-subtitle1 text-weight-bold q-mb-sm">Change Priority</div>
          <div class="q-gutter-sm">
            <q-option-group

              v-model="formEntries.changePriority"
              :options="displayChangePriority.map(i => ({label: i ,value: i }))"
              type="radio"
              dense
              color="deep-orange"
            />
          </div>
        </q-card-section>

        <q-separator spaced/>

        <q-card-section>
          <div class="text-subtitle1 text-weight-bold q-mb-sm">Change Impact</div>
          <div class="q-gutter-sm">
            <q-option-group
              v-model="formEntries.changeImpact"
              :options="displayChangeImpact.map(i => ({label: i ,value: i }))"
              type="radio"
              dense
              color="green"
            />

          </div>
        </q-card-section>

        <q-card-section>
          <q-input
            class="q-mb-md"
            v-model="formEntries.environmentImpacted"
            label="Environment(s) Impacted"
            filled
            dense
            lazy-rules
            :rules="[val => !!val || 'Required']"
          />

          <q-input
            class="q-mb-md"
            v-model="formEntries.summaryChangeTest"
            type="textarea"
            label="Summary Result of Change Test"
            filled
            autogrow
            dense
            lazy-rules
            :rules="[val => !!val || 'Required']"
          />

          <q-input
            class="q-mb-md"
            v-model="formEntries.conductedBy"
            label="Conducted By"
            filled
            dense
            lazy-rules
            :rules="[val => !!val || 'Required']"
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn label="Clear" color="grey" flat @click="clearForm"/>
          <q-btn label="Next" color="primary" type="submit" class="q-ml-sm"/>
        </q-card-actions>
      </q-form>
    </q-card>
  </div>
</template>

<style scoped>
.rounded-borders-xl {
  border-radius: 24px;
}
</style>
