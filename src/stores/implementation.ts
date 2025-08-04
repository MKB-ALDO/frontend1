import { defineStore } from 'pinia'
import { ChangeImplementation, ApiResponse } from 'components/models'
import axios from 'axios'

export const useChangeImplementation = defineStore('implementation', {
  state: () => ({
    changeImplementation: {} as ChangeImplementation,
    isEditing:false,
    response: {} as ApiResponse,
    error: null as string | null
  }),

  actions: {
    async enterChangeImplementation(request: ChangeImplementation) {
      try {
        console.log(JSON.stringify(request))

        const url = 'http://localhost:6088/api/v1/change/addChangeImpl'
        const res = await axios.post(url, request)

        if (res.data.code !== 0) {
          this.error = res.data.message || 'Invalid response'
          this.response = res.data
          return
        }

        this.changeImplementation = res.data.changeImplementation
        this.response = res.data
        this.error = null
        console.log('Change Implementation saved:', this.changeImplementation)

      } catch (err: any) {
        this.changeImplementation = {} as ChangeImplementation
        this.response = {} as ApiResponse
        this.error = err.response?.data?.error || err.response?.data?.message || 'Request failed'
        console.error('Request error:', this.error)
      }
    },
    async updateChangeImplementation(request: ChangeImplementation) {
      try {
        const url = 'http://localhost:6088/api/v1/change/updateChangeImpl'
        const res = await axios.put(url, request)
        this.response = res.data
        if (res.data.code == 0) {
          this.changeImplementation = res.data.data
        }
      } catch (err: any) {
        this.changeImplementation = {} as ChangeImplementation
        this.response = {} as ApiResponse
        this.error = err.response?.data?.error || err.response?.data?.message || 'Request failed'
        console.error('Request error:', this.error)
      }
    }

  }
})
