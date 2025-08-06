import axios from "axios";
import { base_url } from "./apiurl";

const axiosInstance = axios.create({
  baseURL: base_url,
});

export default axiosInstance;