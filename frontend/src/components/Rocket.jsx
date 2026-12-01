import { useGLTF } from "@react-three/drei";

export default function Rocket() {
    const { scene } = useGLTF("/models/rocket.glb");

    return (
        <primitive
            object={scene}
            scale={2}
            rotation={[0, 0, 0]}
        />
    );
}

useGLTF.preload("/models/rocket.glb");