import { useEffect, useRef, useState } from "react"

const greetings = [
    { text: "Hello", language: "English" },
    { text: "Bonjour", language: "French" },
    { text: "გამარჯობა", language: "Georgian" },
    { text: "Hola", language: "Spanish" },
    { text: "Hallo", language: "German" },
    { text: "Ciao", language: "Italian" },
    { text: "Olá", language: "Portuguese" },
    { text: "こんにちは", language: "Japanese" },
    { text: "안녕하세요", language: "Korean" },
    { text: "你好", language: "Chinese" },
    { text: "Привет", language: "Russian" },
    { text: "مرحبا", language: "Arabic" },
    { text: "Merhaba", language: "Turkish" },
    { text: "Hallo", language: "Dutch" },
    { text: "Hej", language: "Swedish" },
    { text: "Hei", language: "Norwegian" },
    { text: "Cześć", language: "Polish" },
    { text: "नमस्ते", language: "Hindi" },
    { text: "Γεια", language: "Greek" },
    { text: "Привіт", language: "Ukrainian" }
]

const Intro = ({ onComplete }) => {
    const [current, setCurrent] = useState(0)
    const [visible, setVisible] = useState(true)
    const [exiting, setExiting] = useState(false)

    const currentRef = useRef(0)
    const completedRef = useRef(false)
    const timeoutRef = useRef(null)
    const intervalRef = useRef(null)

    const skipIntro = () => {
        if (completedRef.current) return

        completedRef.current = true

        if (intervalRef.current) {
            clearInterval(intervalRef.current)
        }

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current)
        }

        setExiting(true)

        timeoutRef.current = setTimeout(() => {
            onComplete()
        }, 400)
    }

    useEffect(() => {
        const VISIBLE_MS = 500
        const FADE_MS = 180

        intervalRef.current = setInterval(() => {
            if (completedRef.current) return

            setVisible(false)

            timeoutRef.current = setTimeout(() => {
                const next = currentRef.current + 1

                if (next >= greetings.length) {
                    skipIntro()
                    return
                }

                currentRef.current = next
                setCurrent(next)
                setVisible(true)
            }, FADE_MS)
        }, VISIBLE_MS + FADE_MS)

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current)
            }

            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current)
            }
        }
    }, [])

    return (
        <div
            className={`fixed inset-0 z-[9999] bg-[#050505] text-white flex flex-col items-center justify-center overflow-hidden transition-opacity duration-400 ${
                exiting ? "opacity-0" : "opacity-100"
            }`}
        >
            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/[0.025] rounded-full blur-[120px]" />
            </div>

            {/* Top left */}
            <div className="absolute top-8 left-8">
                <p className="text-xs tracking-[0.3em] text-white/30 uppercase">
                    Portfolio
                </p>
            </div>

            {/* Top right */}
            <div className="absolute top-8 right-8">
                <p className="text-xs tracking-[0.2em] text-white/30">
                    2026
                </p>
            </div>

            {/* Main content */}
            <div className="relative flex flex-col items-center">
                <div
                    className={`transition-all duration-150 ease-out ${
                        visible
                            ? "opacity-100 blur-0 translate-y-0"
                            : "opacity-0 blur-md translate-y-3"
                    }`}
                >
                    <h1 className="text-[clamp(4rem,10vw,9rem)] font-medium tracking-[-0.06em] leading-none text-center">
                        {greetings[current].text}
                    </h1>
                </div>

                <div
                    className={`mt-6 transition-all duration-200 ${
                        visible
                            ? "opacity-50 translate-y-0"
                            : "opacity-0 translate-y-2"
                    }`}
                >
                    <p className="text-xs md:text-sm uppercase tracking-[0.35em]">
                        {greetings[current].language}
                    </p>
                </div>
            </div>

            {/* Bottom */}
            <div className="absolute bottom-8 left-0 right-0 px-8 flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.25em] text-white/40">
                    Luka Ivanishvili
                </p>

                <div className="flex items-center gap-4">
                    <div className="hidden sm:block w-20 h-[1px] bg-white/10 overflow-hidden">
                        <div
                            className="h-full bg-white transition-all duration-300"
                            style={{
                                width: `${((current + 1) / greetings.length) * 100}%`
                            }}
                        />
                    </div>

                    <p className="text-xs tracking-[0.2em] text-white/40 tabular-nums">
                        {String(current + 1).padStart(2, "0")} /{" "}
                        {String(greetings.length).padStart(2, "0")}
                    </p>
                </div>
            </div>

            {/* Skip button */}
            <button
                onClick={skipIntro}
                className="absolute bottom-20 right-8 group flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/40 hover:text-white transition-colors duration-300"
            >
                <span>Skip Intro</span>

                <span className="w-8 h-[1px] bg-white/30 group-hover:w-12 group-hover:bg-white transition-all duration-300" />
            </button>
        </div>
    )
}

export default Intro
