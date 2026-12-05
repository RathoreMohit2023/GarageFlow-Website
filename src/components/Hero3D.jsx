import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
  RoundedBox,
  Sparkles,
} from '@react-three/drei';
import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';

function CameraRig() {
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const targetX = 0.35 + Math.sin(t * 0.18) * 0.22;
    const targetY = 0.55 + Math.cos(t * 0.22) * 0.1;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.03);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.03);
    state.camera.lookAt(0.55, 0.15, 0);
  });
  return null;
}

function GlowCore() {
  const core = useRef();
  const halo = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (core.current) {
      core.current.rotation.y = t * 0.35;
      core.current.rotation.x = Math.sin(t * 0.4) * 0.15;
    }
    if (halo.current) {
      halo.current.rotation.z = -t * 0.2;
      halo.current.rotation.x = t * 0.12;
    }
  });

  return (
    <group position={[0.7, 0.15, 0]}>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshPhysicalMaterial
          color="#0f172a"
          metalness={0.9}
          roughness={0.15}
          clearcoat={1}
          clearcoatRoughness={0.1}
          emissive="#00adb5"
          emissiveIntensity={0.35}
        />
      </mesh>

      <mesh scale={1.08}>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshPhysicalMaterial
          color="#5eead4"
          transmission={0.92}
          thickness={0.6}
          roughness={0.05}
          metalness={0}
          ior={1.4}
          transparent
          opacity={0.9}
        />
      </mesh>

      <mesh ref={halo}>
        <torusGeometry args={[1.05, 0.012, 32, 180]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#fbbf24"
          emissiveIntensity={1.4}
          toneMapped={false}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2.6, 0.4, 0]}>
        <torusGeometry args={[1.28, 0.008, 24, 160]} />
        <meshStandardMaterial
          color="#00adb5"
          emissive="#00adb5"
          emissiveIntensity={1.1}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function OrbitSystem() {
  const outer = useRef();
  const mid = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (outer.current) outer.current.rotation.y = t * 0.18;
    if (mid.current) mid.current.rotation.y = -t * 0.28;
  });

  return (
    <group position={[0.7, 0.15, 0]}>
      <group ref={outer}>
        <mesh rotation={[Math.PI / 2.1, 0.15, 0]}>
          <torusGeometry args={[2.05, 0.01, 16, 200]} />
          <meshStandardMaterial
            color="#94a3b8"
            emissive="#64748b"
            emissiveIntensity={0.35}
            metalness={1}
            roughness={0.25}
          />
        </mesh>
        {[0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 2.05, 0, Math.sin(a) * 2.05]}>
              <sphereGeometry args={[0.045, 24, 24]} />
              <meshStandardMaterial
                color={i % 2 ? '#fbbf24' : '#5eead4'}
                emissive={i % 2 ? '#fbbf24' : '#5eead4'}
                emissiveIntensity={1.6}
                toneMapped={false}
              />
            </mesh>
          );
        })}
      </group>

      <group ref={mid} rotation={[0.55, 0, 0.25]}>
        <mesh>
          <torusGeometry args={[1.55, 0.007, 16, 180]} />
          <meshStandardMaterial
            color="#5eead4"
            emissive="#00adb5"
            emissiveIntensity={0.7}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </group>
    </group>
  );
}

function HoloPanel({ position, rotation, accent = '#00adb5', width = 1.15, height = 1.55 }) {
  const lines = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => ({
        y: height * 0.32 - i * 0.18,
        w: 0.35 + ((i * 17) % 5) * 0.08,
        opacity: 0.35 + (i % 3) * 0.15,
      })),
    [height],
  );

  return (
    <Float speed={1.15} rotationIntensity={0.18} floatIntensity={0.45}>
      <group position={position} rotation={rotation}>
        <RoundedBox args={[width, height, 0.04]} radius={0.06} smoothness={4}>
          <MeshTransmissionMaterial
            backside
            samples={6}
            resolution={256}
            transmission={0.88}
            roughness={0.18}
            thickness={0.35}
            ior={1.35}
            chromaticAberration={0.03}
            anisotropicBlur={0.2}
            color="#132033"
            attenuationColor="#5eead4"
            attenuationDistance={1.2}
          />
        </RoundedBox>

        <mesh position={[0, 0, 0.025]}>
          <planeGeometry args={[width * 0.86, height * 0.86]} />
          <meshBasicMaterial color="#0b1220" transparent opacity={0.55} />
        </mesh>

        {/* Accent header bar */}
        <mesh position={[0, height * 0.36, 0.028]}>
          <planeGeometry args={[width * 0.72, 0.05]} />
          <meshStandardMaterial
            color={accent}
            emissive={accent}
            emissiveIntensity={1.2}
            toneMapped={false}
          />
        </mesh>

        {lines.map((line, i) => (
          <mesh key={i} position={[-width * 0.18 + (i % 2) * 0.08, line.y, 0.029]}>
            <planeGeometry args={[line.w, 0.028]} />
            <meshBasicMaterial color="#e2e8f0" transparent opacity={line.opacity} />
          </mesh>
        ))}

        {/* Status pill */}
        <mesh position={[width * 0.28, height * 0.36, 0.03]}>
          <circleGeometry args={[0.035, 20]} />
          <meshStandardMaterial
            color={accent}
            emissive={accent}
            emissiveIntensity={2}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Float>
  );
}

function FlowRibbon() {
  const ribbon = useRef();
  const curve = useMemo(() => {
    const points = [
      new THREE.Vector3(-2.4, -0.6, 0.8),
      new THREE.Vector3(-1.2, 0.4, 0.2),
      new THREE.Vector3(0.2, -0.2, -0.4),
      new THREE.Vector3(1.6, 0.55, 0.3),
      new THREE.Vector3(2.8, 0.1, -0.2),
    ];
    return new THREE.CatmullRomCurve3(points);
  }, []);

  const geometry = useMemo(() => {
    return new THREE.TubeGeometry(curve, 120, 0.028, 12, false);
  }, [curve]);

  useFrame((state) => {
    if (!ribbon.current) return;
    const mat = ribbon.current.material;
    mat.emissiveIntensity = 0.7 + Math.sin(state.clock.elapsedTime * 1.6) * 0.35;
  });

  return (
    <mesh ref={ribbon} geometry={geometry}>
      <meshStandardMaterial
        color="#fbbf24"
        emissive="#f59e0b"
        emissiveIntensity={0.9}
        metalness={0.7}
        roughness={0.25}
        toneMapped={false}
      />
    </mesh>
  );
}

function AccentOrbs() {
  const orbs = useMemo(
    () => [
      { pos: [-1.85, 1.05, 0.35], color: '#fbbf24', size: 0.09, speed: 1.1 },
      { pos: [2.35, 0.95, -0.55], color: '#5eead4', size: 0.11, speed: 0.9 },
      { pos: [1.9, -0.55, 0.85], color: '#38bdf8', size: 0.07, speed: 1.3 },
      { pos: [-2.1, -0.25, -0.4], color: '#fcd34d', size: 0.08, speed: 1.0 },
    ],
    [],
  );

  return orbs.map((orb, i) => (
    <Float key={i} speed={orb.speed} rotationIntensity={0.4} floatIntensity={0.9}>
      <mesh position={orb.pos}>
        <sphereGeometry args={[orb.size, 32, 32]} />
        <meshPhysicalMaterial
          color={orb.color}
          emissive={orb.color}
          emissiveIntensity={0.85}
          roughness={0.15}
          metalness={0.35}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </Float>
  ));
}

function StudioFloor() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.5, -1.35, 0]} receiveShadow>
        <circleGeometry args={[4.8, 80]} />
        <meshStandardMaterial
          color="#0b1220"
          metalness={0.85}
          roughness={0.28}
          envMapIntensity={1.2}
        />
      </mesh>
      <ContactShadows
        position={[0.5, -1.34, 0]}
        opacity={0.55}
        scale={10}
        blur={2.8}
        far={5}
        color="#020617"
      />
    </>
  );
}

function SceneLights() {
  const sweep = useRef();

  useFrame((state) => {
    if (!sweep.current) return;
    const t = state.clock.elapsedTime;
    sweep.current.position.x = Math.sin(t * 0.45) * 3.2;
    sweep.current.position.z = Math.cos(t * 0.35) * 1.4;
  });

  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 7, 2]} intensity={1.1} color="#f8fafc" />
      <pointLight ref={sweep} position={[2, 2.5, 1]} intensity={2.2} color="#fbbf24" distance={8} />
      <pointLight position={[-2.5, 1.5, 2]} intensity={1.6} color="#00adb5" distance={7} />
      <spotLight
        position={[0.7, 4.5, 2]}
        angle={0.4}
        penumbra={0.7}
        intensity={1.8}
        color="#e2e8f0"
      />
      <Environment resolution={256}>
        <Lightformer
          form="ring"
          intensity={3.5}
          rotation-x={Math.PI / 2}
          position={[0, 4, 0]}
          scale={4}
          color="#5eead4"
        />
        <Lightformer
          intensity={2.2}
          position={[4, 1, -2]}
          scale={[6, 1, 1]}
          color="#fbbf24"
        />
        <Lightformer
          intensity={1.4}
          position={[-4, 0.5, 2]}
          scale={[4, 2, 1]}
          color="#38bdf8"
        />
      </Environment>
    </>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={['#0b1220']} />
      <fog attach="fog" args={['#0b1220', 7, 16]} />
      <CameraRig />
      <SceneLights />
      <StudioFloor />
      <GlowCore />
      <OrbitSystem />
      <FlowRibbon />
      <AccentOrbs />

      <HoloPanel
        position={[-1.85, 0.25, 0.15]}
        rotation={[0.08, 0.55, -0.05]}
        accent="#00adb5"
        width={1.05}
        height={1.45}
      />
      <HoloPanel
        position={[2.45, 0.35, -0.15]}
        rotation={[-0.05, -0.55, 0.04]}
        accent="#fbbf24"
        width={1.1}
        height={1.5}
      />
      <HoloPanel
        position={[0.15, 1.15, -1.1]}
        rotation={[0.2, 0.1, 0]}
        accent="#38bdf8"
        width={1.35}
        height={0.85}
      />

      <Sparkles
        count={40}
        scale={[7, 3.5, 5]}
        size={1.8}
        speed={0.25}
        opacity={0.45}
        color="#fde68a"
      />
    </>
  );
}

export default function Hero3D() {
  return (
    <div className="hero3d" aria-hidden="true">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0.2, 0.7, 5.4], fov: 38 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
      <div className="hero3d-fade" />
    </div>
  );
}
