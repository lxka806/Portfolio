import { lazy, Suspense, useState } from "react"
import Intro from "./page/Intro"
import NavBar from "./components/NavBar"

const Home = lazy(() => import("./page/Home"))

function App() {
    const [introFinished, setIntroFinished] = useState(false)

    return (
        <>
            {!introFinished && (
                <Intro onComplete={() => setIntroFinished(true)} />
            )}

            <div
                className={`transition-opacity duration-1000 ${
                    introFinished
                        ? "opacity-100"
                        : "opacity-0"
                }`}
            >
                <NavBar />
                {introFinished && (
                    <Suspense fallback={null}>
                        <Home />
                    </Suspense>
                )}
            </div>
        </>
    )
}

export default App