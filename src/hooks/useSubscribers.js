import { useSyncExternalStore } from 'react'
import { onSubscribersChange, subscribers } from '../data/channel.js'

export const useSubscribers = () => useSyncExternalStore(onSubscribersChange, () => subscribers)
