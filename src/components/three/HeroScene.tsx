"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Sparkles, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

/* ─── Core metallic icosahedron ─────────────────────────────────── */
function CoreObject() {
  const meshRef  = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    if (!meshRef.current || !groupRef.current) return;
    const t = clock.getElapsedTime();

    meshRef.current.rotation.y = t * 0.12;
    meshRef.current.rotation.x = Math.sin(t * 0.07) * 0.15;

    groupRef.current.rotation.y += (pointer.x * 0.4 - groupRef.current.rotation.y) * 0.06;
    groupRef.current.rotation.x += (-pointer.y * 0.25 - groupRef.current.rotation.x) * 0.06;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.6}>
        <mesh ref={meshRef} castShadow>
          <icosahedronGeometry args={[1.6, 1]} />
          <MeshDistortMaterial
            color="#b0b0c0"
            metalness={0.95}
            roughness={0.06}
            distort={0.14}
            speed={1.5}
            envMapIntensity={3.0}
          />
        </mesh>

        {/* Small orbiting spheres */}
        <mesh position={[2.05, 0.3, 0]}>
          <sphereGeometry args={[0.13, 16, 16]} />
          <meshStandardMaterial color="#e8001d" emissive="#e8001d" emissiveIntensity={1.2} roughness={0.1} toneMapped={false} />
        </mesh>
        <mesh position={[-1.7, -1.1, 0.4]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#0055ff" emissive="#0055ff" emissiveIntensity={1.0} roughness={0.1} toneMapped={false} />
        </mesh>
        <mesh position={[0.6, 2.1, -0.3]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color="#cc00ff" emissive="#cc00ff" emissiveIntensity={1.0} roughness={0.1} toneMapped={false} />
        </mesh>
      </Float>
    </group>
  );
}

/* ─── Orbit rings ────────────────────────────────────────────────── */
function OrbitRing({ radius, tube, tilt, rotTilt, color, speed }: {
  radius: number; tube: number; tilt: number; rotTilt: number; color: string; speed: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.z = clock.getElapsedTime() * speed;
  });

  return (
    <mesh ref={ref} rotation={[tilt, 0, rotTilt]}>
      <torusGeometry args={[radius, tube, 12, 100]} />
      <meshStandardMaterial
        color={color} emissive={color} emissiveIntensity={0.6}
        metalness={0.7} roughness={0.15} toneMapped={false}
      />
    </mesh>
  );
}

/* ─── Particles on a sphere shell ────────────────────────────────── */
function ShellParticles() {
  const count = 70;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi   = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const r     = 3.0 + (((i * 1.618033) % 1) - 0.5) * 1.2;
      arr[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  const ref = useRef<THREE.Points>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.05;
    ref.current.rotation.x = clock.getElapsedTime() * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute args={[positions, 3]} attach="attributes-position" />
      </bufferGeometry>
      <pointsMaterial color="#e8001d" size={0.045} sizeAttenuation transparent opacity={0.65} toneMapped={false} />
    </points>
  );
}

/* ─── Dynamic colored lights ─────────────────────────────────────── */
function Lights() {
  const redRef  = useRef<THREE.PointLight>(null);
  const blueRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (redRef.current) {
      redRef.current.position.set(Math.sin(t * 0.5) * 4, Math.cos(t * 0.4) * 3, 3);
    }
    if (blueRef.current) {
      blueRef.current.position.set(Math.cos(t * 0.45) * 4, Math.sin(t * 0.35) * 3, 3);
    }
  });

  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight ref={redRef}  color="#e8001d" intensity={70}  distance={14} />
      <pointLight ref={blueRef} color="#0055ff" intensity={55}  distance={14} />
      <pointLight position={[0, 0, 7]} color="#ffffff" intensity={10} />
    </>
  );
}

/* ─── Full scene ─────────────────────────────────────────────────── */
function Scene() {
  return (
    <>
      <Lights />
      <Environment preset="city" />

      <CoreObject />

      <OrbitRing radius={2.2}  tube={0.032} tilt={Math.PI / 7}    rotTilt={0}           color="#e8001d" speed={0.35}  />
      <OrbitRing radius={2.85} tube={0.018} tilt={-Math.PI / 4}   rotTilt={0.3}         color="#0055ff" speed={-0.22} />
      <OrbitRing radius={2.05} tube={0.012} tilt={Math.PI / 2.4}  rotTilt={-0.2}        color="#9900cc" speed={0.18}  />

      <ShellParticles />

      <Sparkles count={90}  scale={8} size={1.6} speed={0.4} color="#e8001d" opacity={0.45} />
      <Sparkles count={60}  scale={7} size={1.0} speed={0.3} color="#0055ff" opacity={0.35} />
    </>
  );
}

/* ─── Canvas export ──────────────────────────────────────────────── */
export default function HeroScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 42 }}
        gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
