import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'
import { palette as C } from '../theme'

// -------------------- Parallax camera rig (soft) --------------------
function ParallaxRig({ factor = 0.15 }) {
  const { camera, pointer } = useThree()
  useFrame(() => {
    // pointer.x/y ∈ [-1, 1]; ease camera towards target
    const targetX = pointer.x * factor
    const targetY = pointer.y * factor
    camera.position.x += (targetX - camera.position.x) * 0.05
    camera.position.y += (targetY - camera.position.y) * 0.05
    camera.lookAt(0, 0, 0)
  })
  return null
}

// -------------------- GPU-friendly particle cloud --------------------
function Particles({ count = 520 }) {
  const points = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 20
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12
      arr[i * 3 + 2] = (Math.random() - 0.5) * 16
    }
    return arr
  }, [count])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.08
    points.current.rotation.y = t
    points.current.rotation.x = Math.sin(t * 0.6) * 0.08
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        transparent
        depthWrite={false}
        color={C.accentCyan}
        opacity={0.65}
      />
    </points>
  )
}

// -------------------- Wireframe torus ring --------------------
function WireRing() {
  const geo = useMemo(() => new THREE.TorusGeometry(6.2, 0.028, 8, 260), [])
  const mat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        wireframe: true,
        transparent: true,
        opacity: 0.28,
        color: C.accentMagenta,
      }),
    []
  )
  const mesh = useRef()
  useFrame(({ clock }) => {
    mesh.current.rotation.z = clock.getElapsedTime() * 0.1
  })
  return <mesh ref={mesh} geometry={geo} material={mat} position={[0, -0.2, -0.6]} />
}

// -------------------- Technical 3D grid (infinite scroll) --------------------
function TechGrid({ size = 40, gap = 1.2, speed = 0.06, opacity = 0.25 }) {
  // Build a line grid in the XZ plane and move it forward; wrap by modulo gap
  const group = useRef()

  // build geometry once
  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const half = size / 2
    const lines = []
    for (let i = -half; i <= half; i += gap) {
      // vertical (z) lines along x axis
      lines.push(-half, 0, i, half, 0, i)
      // horizontal (x) lines along z axis
      lines.push(i, 0, -half, i, 0, half)
    }
    const arr = new Float32Array(lines)
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3))
    return g
  }, [size, gap])

  const mat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: new THREE.Color(C.accentCyan),
        transparent: true,
        opacity,
      }),
    []
  )

  // animate forward motion
  useFrame((_, delta) => {
    group.current.position.z += speed
    if (group.current.position.z >= gap) group.current.position.z = 0
  })

  return (
    <group ref={group} rotation={[-Math.PI / 2.4, 0, 0]} position={[0, -2.2, -2]}>
      <lineSegments geometry={geom} material={mat} />
    </group>
  )
}

// -------------------- Background3D root --------------------
export default function Background3D() {
  return (
    <div className="fixed inset-0 -z-10">
        
      {/* soft branded gradient behind the canvas */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(900px 500px at 12% -10%, ${C.accentMagenta}22, transparent),
            radial-gradient(900px 500px at 110% 0%, ${C.accentCyan}22, transparent),
            radial-gradient(700px 400px at 50% 120%, ${C.accentAmber}18, transparent),
            linear-gradient(120deg, ${C.bgA}, ${C.bgB})
          `,
        }}
      />
      <Canvas camera={{ position: [0, 0.4, 5], fov: 50 }} dpr={[1, 1.75]}>
        <ambientLight intensity={0.45} />
        <directionalLight position={[2, 2, 2]} intensity={0.6} />
        <Suspense fallback={null}>
          {/* distant starfield */}
          <Stars radius={85} depth={45} count={2600} factor={4} fade speed={0.65} />
          {/* new tech grid, subtle */}
          <TechGrid size={48} gap={1.2} speed={0.06} opacity={0.22} />
          {/* your existing bits */}
          <Particles count={520} />
          <WireRing />
          {/* parallax camera */}
          <ParallaxRig factor={0.15} />
        </Suspense>
      </Canvas>
    </div>
  )
}
