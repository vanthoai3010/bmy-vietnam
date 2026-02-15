'use client'
import { useEffect, useRef, useState } from 'react'

const useIntersectionObserver = () => {
    const sectionRef = useRef<HTMLDivElement | null>(null)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const refCurrent = sectionRef.current
        if (!refCurrent) return

        const observer = new window.IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setIsVisible(true)
                observer.disconnect()
              }
            })
          },
          { threshold: 0.2 }
        )

        observer.observe(refCurrent)
        return () => observer.disconnect()
    }, [])
  
    return { sectionRef, isVisible }
}

export default useIntersectionObserver