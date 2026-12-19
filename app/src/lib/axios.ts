import axios from "axios"

const server_base_url = import.meta.env.VITE_SERVER_BASEURL

if (!server_base_url) {
  throw new Error("VITE_SERVER_BASEURL is missing")
}

const api = axios.create({
  baseURL: server_base_url,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
})

export const health_Api = async () => {
  const url = import.meta.env.VITE_SERVER_BASEURL.replace(/\/auth\/?$/, "")
  const res = await axios.get(`${url}/health`)
  return res
}

export default api
