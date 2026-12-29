import { useState } from 'react'

/**
 * useState that is remembered in this browser between visits.
 * @param {string} key localStorage key
 * @param {*} initialValue used when nothing is stored yet
 */
export function useStoredState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored === null ? initialValue : JSON.parse(stored)
    } catch {
      return initialValue
    }
  })

  function setStoredValue(next) {
    setValue(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      // Storage can be blocked. The choice then lasts until the page reloads.
    }
  }

  return [value, setStoredValue]
}
