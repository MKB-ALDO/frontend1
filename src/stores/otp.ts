import {defineStore} from "pinia"
import {Users, ApiResponse} from "components/models"
import axios from "axios";

export const useOtp = defineStore('otp', {

  state: () => ({
    user: {} as Users,
    response: {} as ApiResponse,
    error: null
  }),

  actions: {
    async verifyOtp(credentials: { otpCode:Number;email:String; }) {
      try {
        console.log('otp entered:', JSON.stringify(credentials))
        this.error = null
        const url='http://localhost:6088/api/v1/auth/validateOtpByEmail'
        const responses = await axios.post(url, credentials)
        if (responses.data.code !== 0) {
          this.error = responses.data.message || 'invalid otp'
          this.response = responses.data
          return
        }
        this.user = responses.data.user
        this.response = responses.data
        console.log(responses.data.user)

      } catch(err: any) {
        this.user = {} as Users
        this.response = {} as ApiResponse
        this.error = err.response?.data?.error || err.response?.data?.message || 'not found'

        console.error('token doesnt exist', this.error)
      }
    }
  }
})

