import { useEffect } from 'react'

export default function BubbleBackground() {
  useEffect(() => {
    const createBubble = () => {
      const bubble = document.createElement('div')
      bubble.className = 'bubble'
      const size = Math.random() * 60 + 20
      bubble.style.width = `${size}px`
      bubble.style.height = `${size}px`
      bubble.style.left = `${Math.random() * 100}%`
      bubble.style.animationDuration = `${Math.random() * 10 + 15}s`
      bubble.style.animationDelay = `${Math.random() * 5}s`
      document.body.appendChild(bubble)

      setTimeout(() => {
        bubble.remove()
      }, 25000)
    }

    const interval = setInterval(createBubble, 3000)
    for (let i = 0; i < 5; i++) {
      setTimeout(createBubble, i * 600)
    }

    return () => clearInterval(interval)
  }, [])

  return null
}
