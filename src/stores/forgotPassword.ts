import {defineStore} from "pinia"
import {Users, ApiResponse} from "components/models"
import axios from "axios";

export const useForgotPassword = defineStore('forgotPassword', {

  state: () => ({
    user: {} as Users,
    response: {} as ApiResponse,
    error: null
  }),
  actions: {
    async verifyEmail(credentials: { email: string; }) {
      try {
      console.log('object:', JSON.stringify(credentials))
      this.error = null
const url='http://localhost:6088/api/v1/auth/forgetPassword'
      const res = await axios.post(url, credentials)
      if (res.data.code !== 0) {
        this.error = res.data.message || 'invalid email'
        this.response = res.data
        return
      }
      this.user = res.data.user
      this.response = res.data
      console.log(res.data.user)

    } catch(err: any) {
      this.user = {} as Users
      this.response = {} as ApiResponse
      this.error = err.response?.data?.error || err.response?.data?.message || ' Failed'

      console.error('login error', this.error)
    }
  }
}
})
