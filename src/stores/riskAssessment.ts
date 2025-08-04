import { defineStore } from 'pinia'
import { ApiResponse, riskAssessment } from 'components/models'
import axios from 'axios'

export const useRiskAssessmentStore = defineStore('riskAssessment', {
  state: () => ({
    riskAssessmentStore: {} as riskAssessment,
    response: {} as ApiResponse,
    error: null as string | null
  }),

  actions: {
    async enterRiskAssessment(formEntries: riskAssessment) {
      try {
        this.error = null
        console.log('Sending risk assessment data:', JSON.stringify(formEntries))

        const url = 'http://localhost:6088/api/v1/risks/saveRisks'
        const res = await axios.post(url, formEntries)

        this.response = res.data
        console.log('Response:', res.data)
      } catch (err: any) {
        console.error('Error submitting risk assessment:', err)
        this.error = err.response?.data?.message || 'Submission failed'
      }
    }
  }
})
