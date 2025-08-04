import { defineStore } from 'pinia'
import {ChangeDetails, ApiResponse, ChangeImplementation} from 'components/models'
import axios from 'axios'

export interface ChangeRequest extends ChangeDetails {
  id?: string
  changeRequestNumber?: string
  status?: string
  createdAt?: string
  updatedAt?: string
}

export const useChangeDetailsStore = defineStore('changeDetails', {
  state: () => ({
    changeDetails: {} as ChangeDetails,
    currentRequest: {} as ChangeRequest,
    allRequests: [] as ChangeRequest[],
    apiResponse: {} as ApiResponse,
    error: null as string | null,
    isEditMode: false,
    isLoading: false,
  }),

  actions: {
    async createChangeRequest(newRequest: ChangeDetails) {
      try {
        this.isLoading = true
        this.error = null
        const url = 'http://localhost:6088/api/v1/changes/newChangeDetail'
        const response = await axios.post<ApiResponse>(url, newRequest)

        this.apiResponse = response.data
        if (response.data.code === 0 && response.data.data) {
          this.currentRequest = response.data.data as ChangeRequest
          return this.currentRequest
        } else {
          this.error = response.data.message || 'Failed to create change request'

        }
      } catch (err: any) {
        this.error = err.message || 'Submission failed'
        throw err
      } finally {
        this.isLoading = false
      }
    },

    async enterDetails(details: ChangeDetails) {
      try {
        this.isLoading = true
        this.error = null
        const url = 'http://localhost:6088/api/v1/changes/newChangeDetail'
        const response = await axios.post<ApiResponse>(url, details)

        this.apiResponse = response.data

        //  Accept successful response even if data is missing
        if (this.apiResponse.code === 0) {
          this.currentRequest = (this.apiResponse.data || {}) as ChangeRequest
          return this.currentRequest.id
        } else {
          this.error = this.apiResponse.message || 'Failed to save change details'

        }

      } catch (err: any) {
        this.changeDetails = {} as ChangeDetails
        this.apiResponse = {} as ApiResponse
        this.error = err.response?.data?.error || err.response?.data?.message || 'Request failed'
        console.error('Request error:', this.error)
      }
    }



    ,

    async fetchByRequestNumber(requestNumber: string) {
      try {
        this.isLoading = true
        this.error = null
        const url = `http://localhost:6088/api/v1/changes/byRequestNumber/${requestNumber}`
        const response = await axios.get<ApiResponse>(url)
        this.apiResponse = response.data

        if (response.data.code === 0 && response.data.data) {
          this.currentRequest = response.data.data as ChangeRequest
          this.isEditMode = false
          return this.currentRequest
        } else {
          this.error = response.data.message || 'Request not found'

        }
      } catch (err: any) {
        this.error = err.message || 'Request not found'
        throw err

      }
    },

    async updateCurrentRequest(updatedData: ChangeDetails) {
      try {
        this.isLoading = true
        this.error = null
        const url = `http://localhost:6088/api/v1/changes/updateChangeDetail`
        const response = await axios.post<ApiResponse>(url, updatedData)
        this.apiResponse = response.data

        if (response.data.code === 0) {
          // Optionally update currentRequest with updatedData or re-fetch from server
          this.currentRequest = updatedData as ChangeRequest
          this.isEditMode = false
          return this.currentRequest
        } else {
          this.error = response.data.message || 'Update failed'

        }
      } catch (err: any) {
        this.error = err.message || 'Update failed'
        throw err
      } finally {
        this.isLoading = false
      }
    },

    setEditMode(isEditing: boolean) {
      this.isEditMode = isEditing
    },

    resetCurrentRequest() {
      this.currentRequest = {} as ChangeRequest
      this.isEditMode = false
      this.apiResponse = {} as ApiResponse
      this.error = null
    },
  },

  getters: {
    hasCurrentRequest: (state) => !!state.currentRequest.changeRequestNumber || !!state.currentRequest.id,
  },
})
