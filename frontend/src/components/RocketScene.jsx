import { Canvas } from "@react-three/fiber"
import { Float, OrbitControls } from "@react-three/drei"
import Rocket from "./Rocket"

function RocketScene() {
    return (
        <Canvas
            camera={{
                position: [0, 0, 6],
                fov: 45,
            }}
        >
            <ambientLight intensity={2} />
            <directionalLight position={[5, 5, 5]} intensity={3} />
            <directionalLight position={[-5, -5, -5]} intensity={1} />
            <Float
                speed={2}
                rotationIntensity={0.3}
                floatIntensity={0.6}
            >
                <Rocket />
            </Float>
            <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={1}
            />
        </Canvas>
    )
}

export default RocketScene
