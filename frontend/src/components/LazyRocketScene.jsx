import { lazy, Suspense, useEffect, useRef, useState } from "react"

const RocketScene = lazy(() => import("./RocketScene"))

function LazyRocketScene() {
    const sceneRef = useRef(null)
    const [shouldLoad, setShouldLoad] = useState(false)

    useEffect(() => {
        const scene = sceneRef.current
        if (!scene) return undefined

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShouldLoad(true)
                    observer.disconnect()
                }
            },
            { rootMargin: "200px" }
        )

        observer.observe(scene)
        return () => observer.disconnect()
    }, [])

    return (
        <div ref={sceneRef} className="rocket-scene" aria-hidden="true">
            {shouldLoad && (
                <Suspense fallback={null}>
                    <RocketScene />
                </Suspense>
            )}
        </div>
    )
}

export default LazyRocketScene
