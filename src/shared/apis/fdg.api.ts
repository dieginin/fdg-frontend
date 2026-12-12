import axios from "axios"

const fdgApi = axios.create({ baseURL: import.meta.env.VITE_FDG_API_URL })

export { fdgApi }
