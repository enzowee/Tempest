import { useEffect, useState } from 'react'
import { MEMBERS } from './data/members'

const ids = [...new Set(MEMBERS.map(member => member.userId).filter(Boolean))]
const api = import.meta.env.VITE_API_URL || 'http://localhost:3000'
const cacheKey = `member-avatars:${api}`

function readAvatars() {
  try {
    const cached = JSON.parse(sessionStorage.getItem(cacheKey))
    if (cached && Date.now() - cached.time < 300000) return cached.avatars || {}
  } catch {
    // Storage may be disabled.
  }
  return {}
}

function cacheAvatars(users) {
  // Never persist presence, activity or custom status in browser storage.
  const avatars = {}
  for (const { id, avatarUrl, avatarDecorationUrl } of Object.values(users)) {
    avatars[id] = { id, avatarUrl, avatarDecorationUrl }
  }
  try {
    sessionStorage.setItem(cacheKey, JSON.stringify({ time: Date.now(), avatars }))
  } catch {
    // The in-memory directory still works.
  }
}

export default function useMembers() {
  const [members, setMembers] = useState(readAvatars)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    const load = async () => {
      if (signal.aborted) return
      let missing = ids
      let users = {}
      try {
        const response = await fetch(`${api}/users?ids=${ids.join(',')}`, { signal })
        if (response.status === 429) return
        if (!response.ok) throw new Error('Directory unavailable')
        const data = await response.json()
        if (signal.aborted) return
        if (!data?.users || !Array.isArray(data.missing)) throw new Error('Invalid directory')
        users = data.users
        missing = data.missing
        // Replace the snapshot so opted-out members lose cached avatars.
        setMembers(previous => {
          const snapshot = { ...data.users }
          for (const id of data.missing) {
            if (previous[id]) snapshot[id] = previous[id]
          }
          return snapshot
        })
        cacheAvatars(users)
      } catch {
        if (signal.aborted) return
        // Older deployments and starting bots still support /user/:id.
      }

      // Fill free slots immediately instead of waiting for an entire batch.
      const queue = [...missing]
      const worker = async () => {
        while (queue.length && !signal.aborted) {
          const id = queue.shift()
          try {
            const response = await fetch(`${api}/user/${id}`, { signal })
            if (!response.ok) {
              if (response.status === 403 || response.status === 404) {
                setMembers(previous => {
                  const next = { ...previous }
                  delete next[id]
                  return next
                })
              }
              continue
            }
            const user = await response.json()
            if (signal.aborted || user.id !== id) continue
            users = { ...users, [id]: user }
            setMembers(previous => ({ ...previous, [id]: user }))
          } catch {
            // One unavailable profile should not block any other card.
          }
        }
      }
      await Promise.all(Array.from({ length: Math.min(queue.length, 6) }, worker))
      if (!signal.aborted && missing.length) {
        setMembers(users)
        cacheAvatars(users)
      }
    }
    queueMicrotask(load)
    return () => controller.abort()
  }, [])

  return members
}
