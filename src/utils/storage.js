import { STORAGE_KEYS } from './constants'

export const getFromStorage = (key) => {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : null
  } catch {
    return null
  }
}

export const setToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export const removeFromStorage = (key) => {
  try {
    localStorage.removeItem(key)
    return true
  } catch {
    return false
  }
}

export const getProducts = () => getFromStorage(STORAGE_KEYS.PRODUCTS) || []

export const saveProducts = (products) => setToStorage(STORAGE_KEYS.PRODUCTS, products)
