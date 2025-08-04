import {defineStore} from "pinia"
import {Users, ApiResponse} from "components/models"
import axios from "axios";

export const useResetPassword = defineStore('resetPassword', {

  state: () => ({
    user: {} as Users,
    response: {} as ApiResponse,
    error: null
  }),
  actions: {
    async changePassword(credentials: { password: string;email: string }) {
      try {
        console.log('new credentials:', JSON.stringify(credentials))
        this.error = null

        const url='http://localhost:6088/api/v1/auth/updatePassword'
        const res = await axios.post(url, credentials)
        if (res.data.code !== 0) {

          this.error = res.data.message || 'invalid password'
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
