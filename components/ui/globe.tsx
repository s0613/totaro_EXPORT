"use client"

import { useRef, Suspense } from "react"
import { Canvas, useFrame, useLoader } from "@react-three/fiber"
import { TextureLoader } from "three"
import * as THREE from "three"
import { OrbitControls } from "@react-three/drei"

function RealEarth() {
    const earthRef = useRef<THREE.Mesh>(null!)
    const cloudsRef = useRef<THREE.Mesh>(null!)

    // Load High-Res Earth Textures (Reliable sources from Three.js repo)
    const [colorMap, specularMap, cloudsMap] = useLoader(TextureLoader, [
        "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg",
        "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg",
        "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png",
    ])

    useFrame((state, delta) => {
        if (earthRef.current) {
            earthRef.current.rotation.y += delta * 0.05 // Slow rotation for the earth
        }
        if (cloudsRef.current) {
            cloudsRef.current.rotation.y += delta * 0.07 // Slightly faster for clouds
        }
    })

    return (
        <group rotation={[0, 0, 0.4]}> {/* Tilt axis */}
            {/* Earth Sphere */}
            <mesh ref={earthRef}>
                <sphereGeometry args={[2.5, 64, 64]} />
                <meshPhongMaterial
                    map={colorMap}
                    specularMap={specularMap}
                    specular={new THREE.Color("grey")}
                    shininess={5}
                />
            </mesh>

            {/* Clouds Sphere (Creating a slightly larger sphere) */}
            <mesh ref={cloudsRef}>
                <sphereGeometry args={[2.53, 64, 64]} />
                <meshPhongMaterial
                    map={cloudsMap}
                    transparent={true}
                    opacity={0.4}
                    blending={THREE.AdditiveBlending}
                    side={THREE.DoubleSide}
                    depthWrite={false}
                />
            </mesh>

            {/* Atmosphere Glow (Fake) */}
            <mesh scale={[1.1, 1.1, 1.1]}>
                <sphereGeometry args={[2.5, 64, 64]} />
                <meshBasicMaterial
                    color="#4fa1c0"
                    transparent
                    opacity={0.1}
                    side={THREE.BackSide}
                />
            </mesh>
        </group>
    )
}

function Loading() {
    return (
        <mesh>
            <sphereGeometry args={[2.5, 32, 32]} />
            <meshBasicMaterial color="#1a1a1a" wireframe />
        </mesh>
    )
}

export function Globe() {
    return (
        <div className="absolute inset-0 w-full h-full">
            <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
                <fog attach="fog" args={["black", 5, 20]} />
                <ambientLight intensity={1.5} />
                <directionalLight position={[10, 10, 5]} intensity={2} />
                <pointLight position={[-10, -10, -5]} color="#4fa1c0" intensity={1} />

                <Suspense fallback={<Loading />}>
                    <RealEarth />
                </Suspense>

                <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
            </Canvas>
        </div>
    )
}
