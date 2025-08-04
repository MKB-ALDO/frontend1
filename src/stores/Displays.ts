import {defineStore} from 'pinia'
import { ApiResponse} from "components/models"
import axios from 'axios'

export const useDisplayChangePriority = defineStore('displayChangePriority', {
  state: () => ({
    displayChangePriority: [] as string[],
    response: {} as ApiResponse,
    error: null as string[] | null
  }),
  actions: {
    async fetchDisplayChangePriority() {
      this.error = null;
      try {
        const url = 'http://localhost:6088/api/v1/changePriority/getDisplayChangePriority'
        const res = await axios.get(url)

        if (res.data.code !== 0) {

          this.error = res.data.message || 'no data'
          this.response = res.data
          return
        }
        this.displayChangePriority = res.data.data
        this.response = res.data.data
        console.log(res.data.data)

      } catch (err: any) {
        this.error = err.message || 'failed to fetch ';
      }
    }

  }
})

export const useDisplayChangeImpactArea = defineStore('displayChangeImpactArea', {

  state: () => ({
    displayChangeImpactArea: [] as string[],
    response: {} as ApiResponse,
    error: null as string | null
  }),
  actions: {
    async fetchDisplayChangeImpactArea() {
      this.error = null
      try {
        const url = 'http://localhost:6088/api/v1/changeTypes/getDisplayChangeType'
        const res = await axios.post(url)

        if (res.data.code !== 0) {
          this.error = res.data.message || 'No impact area data found.'
          this.response = res.data
          return
        }

        this.displayChangeImpactArea = res.data.data as string[]
        this.response = res.data.data
        console.log('Impact Areas from DB:', this.response)

      } catch (err: any) {
        this.error = err.message || 'Failed to fetch change impact area.'
        console.error('Error fetching impact area:', err)
      }
    }
}


  })

export const useDisplayRiskLikelihood = defineStore('displayRiskLikelihood', {

  state: () => ({
    displayRiskLikelihood: [] as string[],
    response: {} as ApiResponse,
    error: null as string | null
  }),
  actions: {
    async fetchDisplayRiskLikelihood() {
      this.error = null
      try {
        const url = 'http://localhost:6088/api/v1/riskLikes/getDisplayRiskLikelihood'
        const res = await axios.get(url)
        if (res.data.code !== 0) {
          this.error = res.data.message || 'No risk likelihood data found.'
          this.response = res.data
          return
        }
        this.displayRiskLikelihood = res.data.data as string[]
        this.response = res.data.data
      } catch (err: any) {
        this.error = err.message || 'Failed to fetch risk likelihood.'
      }
    }
  }
})


export const useDisplayChangeTypes = defineStore('displayChangeTypes', {

  state: () => ({
    displayChangeTypes: [] as string[],
    response: {} as ApiResponse,
    error: null as string | null
  }),
  actions: {
    async fetchDisplayChangeTypes() {
      this.error = null
      try {
        const url = 'http://localhost:6088/api/v1/changeDisplays/getTypeOfChange'
        const res = await axios.get(url)
        if (res.data.code !== 0 ) {
          this.error = res.data.message || 'No change types found.'
          this.response = res.data
          return
        }
        this.displayChangeTypes = res.data.data as string[]
        this.response = res.data.data
      } catch (err: any) {
        this.error = err.message || 'Failed to fetch change types.'
      }
    }
  }
})


export const useDisplayRiskImpact = defineStore('displayRiskImpact', {

  state: () => ({
    displayRiskImpact: [] as string[],
    response: {} as ApiResponse,
    error: null as string | null
  }),
  actions: {
    async fetchDisplayRiskImpact() {
      this.error = null
      try {
        const url = 'http://localhost:6088/api/v1/riskImpact/getDisplayRiskImpact'
        const res = await axios.get(url)
        if (res.data.code !== 0 ) {
          this.error = res.data.message || 'No risk impact data found.'
          this.response = res.data
          return
        }
        this.displayRiskImpact = res.data.data as string[]
        this.response = res.data.data
      } catch (err: any) {
        this.error = err.message || 'Failed to fetch risk impact.'
      }
    }
  }


})

export const useDisplayChangeImpact = defineStore('displayChangeImpact', {
  state: () => ({
    displayChangeImpact: [] as string[],
    response: {} as ApiResponse,
    error: null as string | null
  }),
  actions: {
    async fetchDisplayChangeImpact() {
      this.error = null
      try {
        const url = 'http://localhost:6088/api/v1/changeImpact/getDisplayChangeImpact'
        const res = await axios.get(url)
        if (res.data.code !== 0 ) {
          this.error = res.data.message || 'No change impact data found.'
          this.response = res.data
          return
        }
        this.displayChangeImpact = res.data.data as string[]
        this.response = res.data.data
      } catch (err: any) {
        this.error = err.message || 'Failed to fetch change impact.'
      }
    }
  }


})
