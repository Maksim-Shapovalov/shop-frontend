export const SERVER_URL = process.env.SERVER_URL || 'http://localhost:3000'
export const API_URL = `${SERVER_URL}`

export const getAuthUrl = (string: string) => `/auth${string}`
export const getUsersUrl = (string: string) => `/users${string}`
export const getProductsUrl = (string: string) => `/product/${string}`
export const getCategoriesUrl = (string: string) => `/category/${string}`
export const getOrdersUrl = (string: string) => `/order${string}`
