import { boot } from 'quasar/wrappers';
import axios, { type AxiosInstance } from 'axios';

declare module 'vue' {
  interface ComponentCustomProperties {
    $axios: AxiosInstance;
    $api: AxiosInstance;
  }
}

// const BASE_URL = process.env.NODE_ENV == 'production' ?
//   'http://192.168.2.222:8085/#/' : 'http://localhost:6088/';

// const BASE_URL = process.env.NODE_ENV == 'production' ?
//   'http://192.168.2.222:8085/#/' : 'http://localhost:6088';

const BASE_URL = "api/";

const api = axios.create({ baseURL: BASE_URL });

export default boot(({ app }) => {

  app.config.globalProperties.$axios = axios;

  app.config.globalProperties.$api = api;
});

export { api };
