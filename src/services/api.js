import axios from "axios";

const api = axios.create({
  baseURL: "https://692396f53ad095fb8470f466.mockapi.io/api/v1/"
});

export default api;