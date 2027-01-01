import { useSyncExternalStore } from 'react'

const query = matchMedia('(max-width: 639px)')

const subscribe = (notify) => {
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}

export const useMobile = () =>
  useSyncExternalStore(subscribe, () => query.matches)
