import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { usePerformanceMode } from "../hooks/usePerformanceMode";
import heroRibbonFallback from "../assets/liquid-glass-ribbon.jpg";

function LiquidGlassSculpture() {
  const groupRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Subtle mouse-follow parallax
      const targetX = state.pointer.x * 0.35;
      const targetY = state.pointer.y * 0.25;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetX,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -targetY,
        0.04
      );
    }

    if (knotRef.current) {
      knotRef.current.rotation.y += delta * 0.16;
      knotRef.current.rotation.z += delta * 0.08;
    }

    if (ringRef.current) {
      ringRef.current.rotation.x += delta * 0.12;
      ringRef.current.rotation.y -= delta * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[1.4, 0.1, 0]}>
      {/* Primary Iridescent Liquid Glass Ribbon / TorusKnot */}
      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh ref={knotRef} scale={1.15}>
          <torusKnotGeometry args={[1.15, 0.36, 160, 28, 2, 3]} />
          <meshPhysicalMaterial
            color="#a7c8ff"
            roughness={0.08}
            metalness={0.12}
            transmission={0.88}
            thickness={1.4}
            ior={1.45}
            iridescence={0.9}
            iridescenceIOR={1.3}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={1.6}
          />
        </mesh>
      </Float>

      {/* Reflective Chrome Orbit Ring */}
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh ref={ringRef} rotation={[Math.PI / 3, 0.4, 0]}>
          <torusGeometry args={[2.35, 0.035, 24, 120]} />
          <meshStandardMaterial
            color="#d9e6ff"
            metalness={0.96}
            roughness={0.12}
            envMapIntensity={1.8}
          />
        </mesh>
      </Float>

      {/* Floating Crystal Spheres */}
      <Float speed={2.1} floatIntensity={1.1}>
        <mesh position={[-2.4, 1.35, -0.8]}>
          <sphereGeometry args={[0.38, 32, 32]} />
          <meshPhysicalMaterial
            color="#45D9FF"
            roughness={0.05}
            metalness={0.1}
            transmission={0.92}
            thickness={0.9}
            ior={1.5}
            clearcoat={1}
          />
        </mesh>
      </Float>

      <Float speed={1.8} floatIntensity={0.9}>
        <mesh position={[2.2, -1.35, -0.5]}>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshPhysicalMaterial
            color="#8055FF"
            roughness={0.06}
            metalness={0.12}
            transmission={0.9}
            thickness={0.8}
            ior={1.48}
            clearcoat={1}
          />
        </mesh>
      </Float>

      <Float speed={1.4} floatIntensity={0.7}>
        <mesh position={[-1.4, -1.7, 0.6]}>
          <icosahedronGeometry args={[0.32, 0]} />
          <meshPhysicalMaterial
            color="#3978FF"
            roughness={0.1}
            metalness={0.2}
            transmission={0.85}
            thickness={0.8}
            ior={1.52}
            clearcoat={1}
          />
        </mesh>
      </Float>
    </group>
  );
}

class SceneErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export const HeroScene3D: React.FC = () => {
  const { enable3D } = usePerformanceMode();

  const fallbackLayer = (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <img
        src={heroRibbonFallback}
        alt=""
        aria-hidden="true"
        className="w-full h-full object-cover object-center opacity-55 scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/85 to-midnight/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-midnight/70" />
    </div>
  );

  if (!enable3D) {
    return fallbackLayer;
  }

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {/* Subtle ambient background image blended behind 3D canvas for depth */}
      <img
        src={heroRibbonFallback}
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center opacity-25 mix-blend-screen"
      />
      <SceneErrorBoundary fallback={fallbackLayer}>
        <Suspense fallback={fallbackLayer}>
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0, 6.2], fov: 45 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <ambientLight intensity={0.45} />
            <directionalLight position={[5, 5, 5]} intensity={1.8} color="#45D9FF" />
            <directionalLight position={[-5, -3, 3]} intensity={1.4} color="#8055FF" />
            <pointLight position={[0, 2, 4]} intensity={1.6} color="#3978FF" />
            <Environment preset="city" />
            <LiquidGlassSculpture />
            <Sparkles
              count={55}
              scale={[11, 7, 5]}
              size={1.8}
              speed={0.35}
              opacity={0.45}
              color="#45D9FF"
            />
          </Canvas>
        </Suspense>
      </SceneErrorBoundary>
      {/* Readability scrim on the left where hero copy sits */}
      <div className="absolute inset-0 bg-gradient-to-r from-midnight/95 via-midnight/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-midnight/60" />
    </div>
  );
};
