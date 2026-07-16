import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Icosahedron, Torus, OrbitControls } from '@react-three/drei'
import { Suspense, useRef } from 'react'
import * as THREE from 'three'

function Knot() {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime
    ref.current.rotation.x = t * 0.15
    ref.current.rotation.y = t * 0.2
  })
  return (
    <mesh ref={ref} position={[0, 0, 0]}>
      <icosahedronGeometry args={[1.6, 4]} />
      <MeshDistortMaterial
        color="#7B61FF"
        emissive="#00F5FF"
        emissiveIntensity={0.15}
        roughness={0.2}
        metalness={0.8}
        distort={0.35}
        speed={2}
      />
    </mesh>
  )
}

function Ring({ position, color, scale = 1 }) {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime
    ref.current.rotation.x = t * 0.3
    ref.current.rotation.z = t * 0.2
  })
  return (
    <Torus ref={ref} args={[1, 0.04, 16, 80]} position={position} scale={scale}>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} roughness={0.3} metalness={0.7} />
    </Torus>
  )
}

function SmallSphere({ position, color }) {
  return (
    <Float speed={2} rotationIntensity={2} floatIntensity={2}>
      <Icosahedron args={[0.18, 1]} position={position}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} roughness={0.2} metalness={0.8} />
      </Icosahedron>
    </Float>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1.2} color="#00F5FF" />
      <pointLight position={[-10, -10, 5]} intensity={1} color="#7B61FF" />
      <pointLight position={[0, 5, -10]} intensity={0.8} color="#00FFB3" />

      <Knot />
      <Ring position={[2.5, 1, -2]} color="#00F5FF" scale={0.8} />
      <Ring position={[-2.8, -0.5, -1]} color="#00FFB3" scale={0.6} />
      <SmallSphere position={[2.2, -1.5, 1]} color="#00F5FF" />
      <SmallSphere position={[-2.4, 1.8, 0.5]} color="#7B61FF" />
      <SmallSphere position={[0, 2.4, -1]} color="#00FFB3" />
      <SmallSphere position={[-1.8, -2, 1.5]} color="#00F5FF" />

      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} enableDamping />
    </>
  )
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  )
}
