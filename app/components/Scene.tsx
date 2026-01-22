"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function Geometry() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.1;
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
        }
    });

    return (
        <mesh ref={meshRef} scale={3} position={[2, 0, 0]}>
            <icosahedronGeometry args={[1, 1]} />
            <meshBasicMaterial
                color="black"
                wireframe={true}
                transparent={true}
                opacity={0.03}
            />
        </mesh>
    );
}

export default function Scene() {
    // We only run this on client, and we can make it a fixed background
    return (
        <div className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
            <Canvas
                camera={{ position: [0, 0, 5] }}
                dpr={[1, 2]}
                gl={{ alpha: true, antialias: true }}
            >
                <Geometry />
            </Canvas>
        </div>
    );
}
