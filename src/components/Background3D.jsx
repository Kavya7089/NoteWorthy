import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Environment } from '@react-three/drei';

const FloatingShape = ({ position, color, speed, factor }) => {
    const meshRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
            meshRef.current.rotation.y = Math.cos(state.clock.elapsedTime * 0.2) * 0.2;
        }
    });

    return (
        <Float
            speed={speed} // Animation speed
            rotationIntensity={1} // XYZ rotation intensity
            floatIntensity={1} // Up/down float intensity
            floatingRange={[-0.5, 0.5]} // Range of y-axis values the object will float within
        >
            <mesh ref={meshRef} position={position}>
                <icosahedronGeometry args={[1, 0]} />
                <MeshDistortMaterial
                    color={color}
                    envMapIntensity={0.4}
                    clearcoat={0.8}
                    clearcoatRoughness={0}
                    metalness={0.1}
                />
            </mesh>
        </Float>
    );
};

const Background3D = () => {
    return (
        <div className="fixed inset-0 z-[-1] pointer-events-none opacity-60">
            <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />

                {/* Floating Neon Shapes */}
                <FloatingShape position={[-3, 2, 0]} color="#a855f7" speed={1.5} factor={0.6} /> {/* Purple */}
                <FloatingShape position={[3, -1, -2]} color="#06b6d4" speed={2} factor={1} /> {/* Cyan */}
                <FloatingShape position={[-2, -3, 2]} color="#6366f1" speed={1} factor={0.4} /> {/* Indigo */}
                <FloatingShape position={[2, 3, -4]} color="#ec4899" speed={0.8} factor={0.5} /> {/* Pink */}

                <Environment preset="night" />
            </Canvas>
        </div>
    );
};

export default Background3D;
