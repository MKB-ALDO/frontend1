import { defineStore } from 'pinia'
import { ApiResponse, changeImpactEvaluation } from 'components/models'
import axios from 'axios'

export const useChangeImpactEvaluation = defineStore('changeImpactEvaluation', {
  state: () => ({
    riskAssessmentStore: {} as changeImpactEvaluation,
    response: {} as ApiResponse,
    error: null as string | null
  }),



  actions: {
    async enterChangeImpactEvaluation(formEntries: changeImpactEvaluation) {
      try {
        this.error = null
        console.log('Sending risk assessment data:', JSON.stringify(formEntries))

        const url = 'http://localhost:6088/api/v1/changes/addChangeEvaluation'
        const res = await axios.post(url, formEntries)

        this.response = res.data
        console.log('Response:', res.data)
      } catch (err: any) {
        console.error('Error submitting change Impact Evaluation:', err)
        this.error = err.response?.data?.message || 'Submission failed'
      }
    }
  }
})
