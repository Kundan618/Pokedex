import axios from 'axios';
import { POKEDEX_URL } from './constants';

const axiosInstance = axios.create({
    baseURL: POKEDEX_URL
})

export default axiosInstance;