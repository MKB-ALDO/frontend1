import { defineStore } from 'pinia'
import { Users, ApiResponse } from 'components/models'
 import axios from 'axios'

export const useUser = defineStore('users', {
  state: () => ({
    user: (() => {
      const stored = sessionStorage.getItem('user');
      if (!stored || stored === 'undefined') {
        return null;
}
        try {
        return stored && stored !== 'undefined' ? JSON.parse(stored) : null;
      } catch (e) {
        console.warn('Failed to parse stored user:', stored);
        return null;
      }
    })() ,
    response: {} as ApiResponse,
    error: null as string | null
  }),
  getters: {
    userName: (state) => state.user?.name || '',
    userRole: (state) => state.user?.role || ''
  },


  actions: {
    // 🔹 MANUAL LOGIN USING DEMO USERS
    async loginnUser(credentials: { email: string; password: string }) {
      console.log('Manual Login Request:', credentials)

      const demoUsers: Users[] = [
        { name: 'Ronaldo', role: 'Business Personnel', email: 'ronaldo@mail.com', password: '1234' } as any,
        { name: 'David', role: 'Team Leader', email: 'david@mail.com', password: '1234' } as any,
        { name: 'Grace', role: 'Project Manager', email: 'grace@mail.com', password: '1234' } as any,
        { name: 'Joy', role: 'QA Manager', email: 'joy@mail.com', password: '1234' } as any,
        { name: 'Peter', role: 'IT Head', email: 'peter@mail.com', password: '1234' } as any,
        { name: 'Linda', role: 'Director', email: 'linda@mail.com', password: '1234' } as any,
        { name: 'John', role: 'Developer', email: 'john@mail.com', password: '1234' } as any,
        { name: 'Derrick', role: 'Manager', email: 'derrick@mail.com', password: '1234' } as any
      ]

      const user = demoUsers.find(u => u.email === credentials.email && u.password === credentials.password)

      if (!user) {
        this.user = {} as Users
        this.response = { code: 1, message: 'Invalid credentials', data: null }
        this.error = 'Invalid credentials'
        return
      }

      this.user = user
      this.response = { code: 0, message: 'Login successful', data: user }
      this.error = null
      // sessionStorage.setItem('user', JSON.stringify(this.user))
    },

    logoutUser() {
      this.user = {} as Users
      this.response = {} as ApiResponse
      this.error = null
      sessionStorage.clear()
      // localStorage.removeItem('change_request_approvals')
    },


    async registerUsers(request: Users) {
      try {
        console.log('Register Request:', JSON.stringify(request))
        const url = 'http://localhost:6088/api/v1/users/saveUsers'
        const res = await axios.post(url, request)
        this.response = res.data
        const loginResponse=res.data
        console.log('Register Response:', loginResponse)
      } catch (err: any) {
        this.error = err.message || 'Registration failed'
        console.error('Register Error:', err)
      }
    },

    async loginUser(credentials: { email: string; password: string }) {
      try {
        console.log('Login Request:', JSON.stringify(credentials));
        this.error = null;

        const url = 'http://localhost:6088/api/v1/users/login';
        const res = await axios.post(url, credentials);

        console.log('Raw login response:', res.data);

        if (res.data.code !== 0) {
          this.error = res.data.message || 'Invalid login';
          this.response = res.data;
          console.warn(' Login failed:', this.error);
          return;
        }

        const userData = res.data.data;
        if (userData && typeof userData === 'object') {
          this.user = userData;
          sessionStorage.setItem('user', JSON.stringify(userData));
          console.log('User saved in session:', userData);
        } else {
          this.user = {} as Users;
          sessionStorage.removeItem('user');
          console.warn(' User data missing or invalid in response. Session cleared.');
        }

        this.response = res.data;
      } catch (err: any) {
        this.user = {} as Users;
        this.response = {} as ApiResponse;
        this.error = err.response?.data?.error || err.response?.data?.message || 'Login Failed';
        console.error(' Login error:', this.error);
      }
    },

    async updateUserProfile(formData: FormData) {
      try {
        const url = 'http://localhost:6088/api/v1/users/updateProfile'
        const res = await axios.put(url, formData)

        if (res.data.code !== 0) {
          this.error = res.data.message || 'Failed to update profile.'
          return
        }

        this.user = {...this.user, ...res.data.user}
        this.response = res.data
        this.error = null

        sessionStorage.setItem('user', JSON.stringify(this.user))
        console.log('Profile updated:', res.data.user)
      } catch (err: any) {
        this.error = err.response?.data?.message || 'Unexpected error during profile update.'
        console.error('Profile update error:', this.error)
      }
    },

    async changeUserPassword(payload: {
      // email: string
      oldPassword: string
      newPassword: string
    }) {
      try {
        const url = 'http://localhost:6088/api/v1/profile/changePassword'
        const res = await axios.put(url, payload)

        if (res.data.code !== 0) {
          this.error = res.data.message || 'Password change failed'
          return
        }

        this.response = res.data
        this.error = null
        console.log('Password changed successfully')
      } catch (err: any) {
        this.error = err.response?.data?.message || 'Error changing password'
        console.error('Password change error:', this.error)
      }
    },

  }
})
