<script setup lang="ts">
import {ref, computed, onMounted, reactive} from 'vue'
import { useRouter } from 'vue-router'
import type { QForm } from 'quasar'

import { useRiskAssessmentStore } from 'stores/riskAssessment'
import { useDisplayRiskLikelihood, useDisplayRiskImpact } from 'stores/Displays'
import {ChangeImplementation, riskAssessment} from "components/models";


const router = useRouter()

const riskAssessmentStore = useRiskAssessmentStore()
const displayRiskImpactStore = useDisplayRiskImpact()
const displayRiskLikelihoodStore = useDisplayRiskLikelihood()


const formRef = ref<QForm | null>(null)

const displayRiskImpact = computed(() => displayRiskImpactStore.displayRiskImpact)
const displayRiskLikelihood = computed(() => displayRiskLikelihoodStore.displayRiskLikelihood)

 const formEntries = reactive<riskAssessment>({

   riskAssessmentId:0,
  riskType: '',
  riskLikelihood: '',
  riskImpact: ''
})


onMounted(async () => {


  // Fetch dropdown options
  if (!displayRiskImpact.value.length) await displayRiskImpactStore.fetchDisplayRiskImpact()
  if (!displayRiskLikelihood.value.length) await displayRiskLikelihoodStore.fetchDisplayRiskLikelihood()
})

// function clearForm() {
//   formEntries = {
//     riskAssessmentId:0,
//     riskType: '',
//     riskLikelihood: '',
//     riskImpact: ''
//   }
// }

async function handleNext() {
  const isValid = await formRef.value?.validate()

  if (isValid) {
    console.log('Submitting Risk Assessment:', JSON.stringify(formEntries, null, 2))


    sessionStorage.setItem('riskAssessment', JSON.stringify(formEntries))

    await riskAssessmentStore.enterRiskAssessment(formEntries)

    if (riskAssessmentStore.response.code === 0) {
      await router.push('/changeImpactEvaluation')
    } else {
      alert(riskAssessmentStore.error || 'Submission failed')
    }
  }
}
</script>

<template>
  <div class="q-pa-md row justify-center">
    <div class="col-12 col-md-8">
      <q-card class="q-pa-md shadow-2" style="max-width: 700px; width: 100%;" >
        <q-card-section>
          <div class="text-h5 text-primary text-center">Step 2: Risk Assessment</div>
          <div class="text-subtitle2 text-grey text-center q-mb-md">
            Evaluate and record the risk details associated with this change.
          </div>
        </q-card-section>

        <q-form @submit.prevent="handleNext" ref="formRef" class="q-gutter-md">

          <q-input
            v-model="formEntries.riskType"
            label="Identified Risk"
            filled
            :rules="[val => !!val || 'Required']"
          />

          <q-card-section>
            <div class="text-subtitle2 q-mb-sm">Likelihood of the Risk Occurring</div>
            <q-option-group
              v-model="formEntries.riskLikelihood"
              :options="displayRiskLikelihood.map(i => ({ label: i, value: i }))"
              type="radio"
              dense
            />
            <div v-if="!formEntries.riskLikelihood" class="text-negative text-caption q-mt-xs">
              Please select a likelihood value
            </div>
          </q-card-section>

          <q-card-section>
            <div class="text-subtitle2 q-mb-sm">Impact of the Risk</div>
            <q-option-group
              v-model="formEntries.riskImpact"
              :options="displayRiskImpact.map(i => ({ label: i, value: i }))"
              type="radio"
              dense
            />
            <div v-if="!formEntries.riskImpact" class="text-negative text-caption q-mt-xs">
              Please select an impact level
            </div>
          </q-card-section>

          <q-card-actions align="right">
<!--            <q-btn label="Clear" color="secondary" flat @click="clearForm" />-->
            <q-btn label="Next" color="primary" type="submit" />
          </q-card-actions>

        </q-form>
      </q-card>
    </div>
  </div>
</template>

<style scoped>
</style>
