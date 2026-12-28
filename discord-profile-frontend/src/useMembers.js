import { useEffect, useRef, useState } from 'react'
import { MEMBERS } from './data/members'

const ids = [...new Set(MEMBERS.map(member => member.userId).filter(Boolean))]
const monitoredId = import.meta.env.VITE_MONITORED_USER_ID || '462342010330677258'
const subscriptions = [...new Set([monitoredId, ...ids])]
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
  for (const user of Object.values(users)) {
    if (!user?.status || user.unavailable) continue
    const { id, avatarUrl, avatarDecorationUrl } = user
    avatars[id] = { id, avatarUrl, avatarDecorationUrl }
  }
  try {
    sessionStorage.setItem(cacheKey, JSON.stringify({ time: Date.now(), avatars }))
  } catch {
    // The in-memory directory still works.
  }
}

export default function useMembers(socket) {
  const [members, setMembers] = useState(readAvatars)
  const [live, setLive] = useState({})
  const warmed = useRef(new Set())

  // Start fetching the actual card images even before the grid mounts.
  useEffect(() => {
    for (const id of ids) {
      const user = id in live ? live[id] : members[id]
      for (const url of [user?.avatarUrl, user?.avatarDecorationUrl]) {
        if (!url || warmed.current.has(url)) continue
        warmed.current.add(url)
        const image = new Image()
        image.fetchPriority = 'low'
        image.src = url
      }
    }
  }, [members, live])

  useEffect(() => {
    if (!socket) return
    const subscribe = () => {
      for (const userId of subscriptions) {
        socket.emit('subscribe', { userId, updateTypes: ['all'] })
      }
    }
    const update = data => {
      if (!ids.includes(data?.id)) return
      setLive(previous => ({ ...previous, [data.id]: data }))
    }
    const handleError = error => {
      if (error?.code === 'USER_OPTED_OUT' || error?.code === 'USER_NOT_FOUND') {
        setLive(previous => ({ ...previous, [error.userId]: null }))
      }
    }
    socket.on('error', handleError)
    socket.on('userUpdate', update)
    socket.on('connect', subscribe)
    if (socket.connected) subscribe()
    return () => {
      socket.off('connect', subscribe)
      socket.off('error', handleError)
      socket.off('userUpdate', update)
      if (socket.connected) socket.emit('unsubscribe')
    }
  }, [socket])

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    const loadMember = async id => {
      try {
        const response = await fetch(`${api}/user/${id}`, { signal })
        if (response.status === 403 || response.status === 404) {
          if (!signal.aborted) setMembers(previous => ({ ...previous, [id]: null }))
          return
        }
        if (!response.ok) throw new Error('Member unavailable')
        const user = await response.json()
        if (user?.id !== id) throw new Error('Unexpected Discord ID')
        if (!signal.aborted) setMembers(previous => ({ ...previous, [id]: user }))
      } catch {
        if (signal.aborted) return
        setMembers(previous => ({
          ...previous,
          [id]: previous[id] ? { ...previous[id], unavailable: true } : null
        }))
      }
    }

    // Skip Strict Mode's discarded mount. Every ID starts independently.
    queueMicrotask(() => {
      if (!signal.aborted) subscriptions.forEach(loadMember)
    })
    return () => controller.abort()
  }, [])

  useEffect(() => {
    // Coalesce storage writes without delaying any card's render.
    const timer = setTimeout(() => cacheAvatars({ ...members, ...live }), 150)
    return () => clearTimeout(timer)
  }, [members, live])

  // A delayed HTTP response must never replace a live Discord update.
  return { ...members, ...live }
}
