import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, MeshTransmissionMaterial, Sparkles, Environment, Lightformer } from '@react-three/drei'
const mobile = window.matchMedia('(max-width: 768px)').matches
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const RING = ['#38bdf8', '#8b5cf6', '#7dd3fc']
function Orbiter({ r, s, o, c }) {
  const m = useRef()
  useFrame(({ clock }) => { if (still) return; const t = clock.elapsedTime * s + o; m.current.position.set(Math.cos(t) * r, Math.sin(t) * r * 0.45, Math.sin(t) * r * 0.8) })
  return <mesh ref={m}><sphereGeometry args={[0.13, 24, 24]} /><meshStandardMaterial color={c} emissive={c} emissiveIntensity={1.6} metalness={0.5} roughness={0.2} /></mesh>
}
function World() {
  const g = useRef(), r0 = useRef(), r1 = useRef(), r2 = useRef(), rings = [r0, r1, r2]
  useFrame(({ pointer, camera }, d) => {
    if (still) return
    g.current.rotation.y += (pointer.x * 0.8 + window.scrollY * 0.0015 - g.current.rotation.y) * 0.05
    g.current.rotation.x += (-pointer.y * 0.5 - g.current.rotation.x) * 0.05
    rings.forEach((r, i) => { r.current.rotation.z += d * (0.25 + i * 0.12) })
    camera.position.x += (pointer.x * 0.6 - camera.position.x) * 0.03
    camera.position.y += (pointer.y * 0.35 - camera.position.y) * 0.03
    camera.lookAt(0, 0, 0)
  })
  return (
    <group ref={g} scale={mobile ? 0.8 : 1}>
      <Float speed={still ? 0 : 1.4} floatIntensity={1} rotationIntensity={0.4}>
        <mesh><sphereGeometry args={[mobile ? 1.5 : 1.15, 64, 64]} /><MeshDistortMaterial color="#9a9aab" metalness={1} roughness={0.12} distort={0.3} speed={still ? 0 : 1.6} /></mesh>
        {!mobile && <mesh><sphereGeometry args={[1.75, 64, 64]} /><MeshTransmissionMaterial samples={4} resolution={512} thickness={0.6} roughness={0.04} transmission={1} ior={1.25} chromaticAberration={0.08} anisotropicBlur={0.2} distortion={0.25} distortionScale={0.4} temporalDistortion={0.1} color="#dfe6ff" backside={false} /></mesh>}
        {rings.map((r, i) => <group key={i} rotation={[i * 1.05, i * 0.6, 0]}><mesh ref={r}><torusGeometry args={[2.5 + i * 0.25, 0.018, 16, 160]} /><meshBasicMaterial color={RING[i]} toneMapped={false} /></mesh></group>)}
      </Float>
      <Orbiter r={2.5} s={0.8} o={0} c="#38bdf8" /><Orbiter r={2.8} s={-0.6} o={2} c="#8b5cf6" /><Orbiter r={3.1} s={0.5} o={4} c="#e0f2fe" />
      <Float speed={2} rotationIntensity={2}><mesh position={[-3.1, 1.4, -1]} scale={0.5}><icosahedronGeometry args={[1, 0]} /><meshStandardMaterial color="#8b5cf6" wireframe /></mesh></Float>
      <Float speed={2.4} rotationIntensity={2}><mesh position={[3.1, -1.3, 0.5]} scale={0.38}><octahedronGeometry args={[1]} /><meshStandardMaterial color="#7dd3fc" metalness={1} roughness={0.2} /></mesh></Float>
      <Float speed={1.8} rotationIntensity={2}><mesh position={[-2.7, -1.7, 0.6]} scale={0.3}><torusKnotGeometry args={[1, 0.3, 120, 16]} /><meshStandardMaterial color="#c4b5fd" metalness={1} roughness={0.15} /></mesh></Float>
    </group>
  )
}
export default function Stage({ footer = false, active = true }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} camera={{ position: [0, 0, footer ? 7.5 : 7], fov: 45 }} dpr={[1, mobile ? 1.25 : 1.75]} eventSource={document.getElementById('root')} eventPrefix="client">
      <ambientLight intensity={0.35} /><pointLight position={[4, 3, 4]} color="#8b5cf6" intensity={70} /><pointLight position={[-4, -2, 3]} color="#38bdf8" intensity={50} />
      <Environment resolution={128}>
        <Lightformer intensity={3} position={[3, 3, 3]} scale={[4, 4, 1]} color="#8b5cf6" />
        <Lightformer intensity={3} position={[-4, -1, 2]} scale={[4, 4, 1]} color="#38bdf8" />
        <Lightformer intensity={2} position={[0, 5, -3]} scale={[6, 2, 1]} color="#ffffff" />
      </Environment>
      <World /><Sparkles count={mobile ? 35 : 110} scale={[12, 7, 7]} size={2.4} speed={still ? 0 : 0.45} color="#a78bfa" />
    </Canvas>
  )
}
