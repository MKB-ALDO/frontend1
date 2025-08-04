import { defineStore } from 'pinia'

export const useChangeRequestStore = defineStore('changeRequest', {
  state: () => ({
    changeDetails: {
      sourceOfChange: '',
      typeOfChange: '',
      clientName:'',
      costImplication:'',
      changeDescription: '',
      requestedBy: '',

    },
    riskAssessment: {
      riskImpact: '',
      riskLikelihood: '',
      riskType: ''
    },
    changeImpactEvaluation: {
      changeType: '',
      changePriority: '',
      changeImpact: '',
      summaryChangeTest: '',
      conductedBy: '',
      environmentImpacted: ''
    }
  }),
  actions: {
    setChangeDetails(data: any) {
      this.changeDetails = data
    },
    setRiskAssessment(data: any) {
      this.riskAssessment = data
    },
    setChangeImpactEvaluation(data: any) {
      this.changeImpactEvaluation = data
    }
  }
})
