import { useEffect, useRef } from 'react'

const canvasStyle = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 0
}

export default function Starfield() {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        if (!ctx) return
        const stars = Array.from({ length: 180 }, () => ({
            x: Math.random(),
            y: Math.random(),
            radius: 0.3 + Math.random() ** 2 * 1.3,
            phase: Math.random() * Math.PI * 2,
            speed: 0.7 + Math.random() * 1.6,
            brightness: 0.4 + Math.random() * 0.6
        }))

        let width = 0
        let height = 0
        let frameId
        let lastTime = 0
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

        function draw(time) {
            ctx.clearRect(0, 0, width, height)
            ctx.fillStyle = '#e0efff'

            // earth.webp (1942 × 809) ortalanmış ve background-size: cover kullanıyor.
            const scale = Math.max(width / 1942, height / 809)
            const imageWidth = 1942 * scale
            const imageHeight = 809 * scale
            if (!scale) return

            for (const star of stars) {
                const x = star.x * width
                // Ufuk sağa doğru yükseliyor. Yıldızları atmosferin üstünde tut.
                const u = (x - width / 2) / imageWidth + 0.5
                const horizon = height / 2 + imageHeight * (0.45 - 0.91 * u + 0.31 * u * u)
                const y = star.y * Math.min(height * 0.65, horizon)
                if (y < 0) continue

                // Her yıldız farklı bir anda ve farklı bir hızda parlıyor.
                const wave = Math.sin(time / 1000 * star.speed + star.phase)
                ctx.globalAlpha = star.brightness * (0.6 + 0.4 * wave)
                ctx.beginPath()
                ctx.arc(x, y, star.radius, 0, Math.PI * 2)
                ctx.fill()
            }
            ctx.globalAlpha = 1
        }

        function resize() {
            width = canvas.clientWidth
            height = canvas.clientHeight
            const ratio = Math.min(window.devicePixelRatio || 1, 2)
            canvas.width = Math.round(width * ratio)
            canvas.height = Math.round(height * ratio)
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
            draw(lastTime)
        }

        function animate(time) {
            if (time - lastTime >= 32) {
                lastTime = time
                draw(time)
            }
            frameId = requestAnimationFrame(animate)
        }

        function updateMotion() {
            cancelAnimationFrame(frameId)
            if (!motion.matches) frameId = requestAnimationFrame(animate)
        }

        resize()
        const observer = new ResizeObserver(resize)
        observer.observe(canvas)
        motion.addEventListener('change', updateMotion)
        updateMotion()

        // Bileşen kaldırıldığında eski animasyon döngüsünü de durdur.
        return () => {
            cancelAnimationFrame(frameId)
            observer.disconnect()
            motion.removeEventListener('change', updateMotion)
        }
    }, [])

    return <canvas ref={canvasRef} style={canvasStyle} aria-hidden="true" />
}
