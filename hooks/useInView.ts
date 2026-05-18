'use client'

import { useState, useEffect, useRef, RefObject } from 'react'

interface UseInViewOptions {
  threshold?: number
  once?:      boolean   // Stop observing after first intersection
  rootMargin?:string
}

/**
 * useInView
 * Lightweight IntersectionObserver hook.
 * Returns a ref to attach to the target element and a boolean.
 */
export function useInView<T extends HTMLElement = HTMLElement>(
  options: UseInViewOptions = {}
): [RefObject<T | null>, boolean] {
  const { threshold = 0.2, once = true, rootMargin = '0px' } = options

  const ref       = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, once, rootMargin])

  return [ref, inView]
}
