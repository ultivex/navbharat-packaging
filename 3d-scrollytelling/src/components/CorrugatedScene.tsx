import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment } from '@react-three/drei';
import * as THREE from 'three';
import type { BoardFinish, BoxStyle, PlyOption } from '../data/companyData';

interface SceneProps {
  scrollProgress: number;
  boxStyle: BoxStyle;
  boardFinish: BoardFinish;
  ply: PlyOption;
  flapsOpen: boolean;
}

function getFinishColor(finish: BoardFinish): { base: string; inner: string; roughness: number } {
  if (finish === 'duplex') {
    return { base: '#EAE4DA', inner: '#C4915C', roughness: 0.45 };
  }
  if (finish === 'waterproof') {
    return { base: '#8B5E36', inner: '#734B28', roughness: 0.35 };
  }
  return { base: '#C6925C', inner: '#A87544', roughness: 0.78 };
}

function FluteWaveMesh({
  width = 2.4,
  depth = 1.6,
  amplitude = 0.075,
  cycles = 14,
  color = '#A6713F',
  yPos = 0,
  opacity = 1,
}: {
  width?: number;
  depth?: number;
  amplitude?: number;
  cycles?: number;
  color?: string;
  yPos?: number;
  opacity?: number;
}) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    const steps = cycles * 12;
    const thickness = 0.018;

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = -width / 2 + t * width;
      const y = Math.sin(t * cycles * Math.PI * 2) * amplitude;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    for (let i = steps; i >= 0; i--) {
      const t = i / steps;
      const x = -width / 2 + t * width;
      const y = Math.sin(t * cycles * Math.PI * 2) * amplitude - thickness;
      shape.lineTo(x, y);
    }
    shape.closePath();

    const extrude = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
    extrude.translate(0, 0, -depth / 2);
    return extrude;
  }, [width, depth, amplitude, cycles]);

  return (
    <mesh geometry={geometry} position={[0, yPos, 0]} castShadow receiveShadow>
      <meshStandardMaterial
        color={color}
        roughness={0.8}
        metalness={0.04}
        transparent={opacity < 1}
        opacity={opacity}
      />
    </mesh>
  );
}

function ExplodedFluteAssembly({
  scrollProgress,
  ply,
  finish,
}: {
  scrollProgress: number;
  ply: PlyOption;
  finish: BoardFinish;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const { base, inner } = getFinishColor(finish);

  // Active during Chapter 2 (0.16..0.38)
  const weight = useMemo(() => {
    if (scrollProgress < 0.14 || scrollProgress > 0.4) return 0;
    if (scrollProgress < 0.2) return (scrollProgress - 0.14) / 0.06;
    if (scrollProgress > 0.34) return (0.4 - scrollProgress) / 0.06;
    return 1;
  }, [scrollProgress]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.25;
    const targetScale = weight > 0.02 ? 0.92 : 0.001;
    groupRef.current.scale.setScalar(
      THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 8, delta)
    );
  });

  if (weight <= 0.01) return null;

  const spread = 0.24 * weight + 0.05;
  const layerCount = ply;
  const indices = Array.from({ length: layerCount }, (_, i) => i - (layerCount - 1) / 2);

  return (
    <group ref={groupRef} position={[0, 0, 0]} rotation={[0.28, -0.45, 0]}>
      {indices.map((offsetIdx, idx) => {
        const y = offsetIdx * spread;
        const isFlute = idx % 2 === 1;
        if (isFlute) {
          const isBroadA = idx === 1 || idx === 5;
          return (
            <FluteWaveMesh
              key={idx}
              yPos={y}
              amplitude={isBroadA ? 0.08 : 0.05}
              cycles={isBroadA ? 11 : 18}
              color={isBroadA ? '#B37B47' : '#966334'}
              opacity={weight}
            />
          );
        }
        return (
          <mesh key={idx} position={[0, y, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.4, 0.026, 1.6]} />
            <meshStandardMaterial
              color={idx === 0 ? base : inner}
              roughness={0.7}
              transparent={weight < 1}
              opacity={weight}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function CorrugatedBoxHero({
  scrollProgress,
  boxStyle,
  boardFinish,
  ply,
  flapsOpen,
}: SceneProps) {
  const boxGroupRef = useRef<THREE.Group>(null);
  const flapFrontRef = useRef<THREE.Group>(null);
  const flapBackRef = useRef<THREE.Group>(null);
  const flapLeftRef = useRef<THREE.Group>(null);
  const flapRightRef = useRef<THREE.Group>(null);
  const capGroupRef = useRef<THREE.Group>(null);
  const stressPlateRef = useRef<THREE.Mesh>(null);
  const ecoRingRef = useRef<THREE.Mesh>(null);

  const { base, inner, roughness } = getFinishColor(boardFinish);

  const boxScaleTarget = useMemo(() => {
    if (scrollProgress > 0.16 && scrollProgress < 0.38) {
      if (scrollProgress < 0.21) return 1 - (scrollProgress - 0.16) / 0.05;
      if (scrollProgress > 0.33) return (scrollProgress - 0.33) / 0.05;
      return 0.001;
    }
    return 1;
  }, [scrollProgress]);

  const isTray = boxStyle === 'tray';
  const isCap = boxStyle === 'cap';
  const isFol = boxStyle === 'fol';

  const W = 2.0;
  const D = 1.4;
  const H = isTray ? 0.55 : 1.35;
  const t = ply === 3 ? 0.036 : ply === 5 ? 0.052 : ply === 7 ? 0.068 : 0.084;
  const flapLen = isFol ? D * 0.94 : D * 0.49;

  const isLab = scrollProgress >= 0.55 && scrollProgress <= 0.76;
  const isEco = scrollProgress >= 0.74 && scrollProgress <= 0.92;

  useFrame((state, delta) => {
    if (!boxGroupRef.current) return;

    const s = THREE.MathUtils.damp(boxGroupRef.current.scale.x, boxScaleTarget, 7, delta);
    boxGroupRef.current.scale.setScalar(s);
    boxGroupRef.current.rotation.y += delta * 0.22;

    // Clean, flush flap hinges
    const openAngle = flapsOpen ? 1.75 : 0;
    if (flapFrontRef.current) {
      flapFrontRef.current.rotation.x = THREE.MathUtils.damp(flapFrontRef.current.rotation.x, openAngle, 7, delta);
    }
    if (flapBackRef.current) {
      flapBackRef.current.rotation.x = THREE.MathUtils.damp(flapBackRef.current.rotation.x, -openAngle, 7, delta);
    }
    if (flapLeftRef.current) {
      flapLeftRef.current.rotation.z = THREE.MathUtils.damp(flapLeftRef.current.rotation.z, openAngle * 0.9, 7, delta);
    }
    if (flapRightRef.current) {
      flapRightRef.current.rotation.z = THREE.MathUtils.damp(flapRightRef.current.rotation.z, -openAngle * 0.9, 7, delta);
    }

    if (capGroupRef.current) {
      const capY = flapsOpen ? H / 2 + 0.45 : H / 2 + 0.02;
      capGroupRef.current.position.y = THREE.MathUtils.damp(capGroupRef.current.position.y, capY, 6, delta);
    }

    if (stressPlateRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 2.4) * 0.1;
      stressPlateRef.current.position.y = H / 2 + 0.35 + pulse;
    }

    if (ecoRingRef.current) {
      ecoRingRef.current.rotation.z += delta * 0.4;
    }
  });

  return (
    <group ref={boxGroupRef} position={[0, -0.05, 0]}>
      {/* Bottom Panel (flush inside walls) */}
      <mesh position={[0, -H / 2 + t / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[W - t * 2, t, D - t * 2]} />
        <meshStandardMaterial color={inner} roughness={roughness} />
      </mesh>

      {/* Front Wall */}
      <mesh position={[0, 0, D / 2 - t / 2]} castShadow receiveShadow>
        <boxGeometry args={[W, H, t]} />
        <meshStandardMaterial color={base} roughness={roughness} />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 0, -D / 2 + t / 2]} castShadow receiveShadow>
        <boxGeometry args={[W, H, t]} />
        <meshStandardMaterial color={base} roughness={roughness} />
      </mesh>

      {/* Left Wall */}
      <mesh position={[-W / 2 + t / 2, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[t, H, D - t * 2]} />
        <meshStandardMaterial color={base} roughness={roughness} />
      </mesh>

      {/* Right Wall */}
      <mesh position={[W / 2 - t / 2, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[t, H, D - t * 2]} />
        <meshStandardMaterial color={base} roughness={roughness} />
      </mesh>

      {/* Subtle Brand Band */}
      {!isTray && (
        <mesh position={[0, -0.1, D / 2 + 0.004]}>
          <boxGeometry args={[W * 0.65, 0.16, 0.006]} />
          <meshStandardMaterial color="#C88D55" roughness={0.4} metalness={0.2} />
        </mesh>
      )}

      {/* Hinged Flaps */}
      {!isTray && !isCap && (
        <>
          <group ref={flapFrontRef} position={[0, H / 2, D / 2 - t / 2]}>
            <mesh position={[0, t / 2, -flapLen / 2]} castShadow receiveShadow>
              <boxGeometry args={[W - t * 2 - 0.02, t * 0.9, flapLen]} />
              <meshStandardMaterial color={base} roughness={roughness} />
            </mesh>
          </group>
          <group ref={flapBackRef} position={[0, H / 2, -D / 2 + t / 2]}>
            <mesh position={[0, t / 2, flapLen / 2]} castShadow receiveShadow>
              <boxGeometry args={[W - t * 2 - 0.02, t * 0.9, flapLen]} />
              <meshStandardMaterial color={base} roughness={roughness} />
            </mesh>
          </group>
          <group ref={flapLeftRef} position={[-W / 2 + t / 2, H / 2 - 0.01, 0]}>
            <mesh position={[D * 0.22, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[D * 0.44, t * 0.85, D - t * 2 - 0.04]} />
              <meshStandardMaterial color={inner} roughness={roughness} />
            </mesh>
          </group>
          <group ref={flapRightRef} position={[W / 2 - t / 2, H / 2 - 0.01, 0]}>
            <mesh position={[-D * 0.22, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[D * 0.44, t * 0.85, D - t * 2 - 0.04]} />
              <meshStandardMaterial color={inner} roughness={roughness} />
            </mesh>
          </group>
        </>
      )}

      {/* Telescopic Separate Cap */}
      {isCap && (
        <group ref={capGroupRef} position={[0, H / 2 + 0.05, 0]}>
          <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
            <boxGeometry args={[W + 0.1, t, D + 0.1]} />
            <meshStandardMaterial color={base} roughness={roughness} />
          </mesh>
          <mesh position={[0, 0, (D + 0.1) / 2 - t / 2]}>
            <boxGeometry args={[W + 0.1, 0.28, t]} />
            <meshStandardMaterial color={base} roughness={roughness} />
          </mesh>
          <mesh position={[0, 0, -(D + 0.1) / 2 + t / 2]}>
            <boxGeometry args={[W + 0.1, 0.28, t]} />
            <meshStandardMaterial color={base} roughness={roughness} />
          </mesh>
          <mesh position={[-(W + 0.1) / 2 + t / 2, 0, 0]}>
            <boxGeometry args={[t, 0.28, D + 0.1 - t * 2]} />
            <meshStandardMaterial color={base} roughness={roughness} />
          </mesh>
          <mesh position={[(W + 0.1) / 2 - t / 2, 0, 0]}>
            <boxGeometry args={[t, 0.28, D + 0.1 - t * 2]} />
            <meshStandardMaterial color={base} roughness={roughness} />
          </mesh>
        </group>
      )}

      {/* Lab Compression Plate */}
      {isLab && (
        <mesh ref={stressPlateRef} position={[0, H / 2 + 0.35, 0]}>
          <boxGeometry args={[W + 0.3, 0.05, D + 0.3]} />
          <meshStandardMaterial color="#D97706" transparent opacity={0.75} metalness={0.5} roughness={0.25} />
        </mesh>
      )}

      {/* Sustainability Ring */}
      {isEco && (
        <mesh ref={ecoRingRef} rotation={[Math.PI / 2.6, 0, 0]}>
          <torusGeometry args={[1.55, 0.02, 16, 80]} />
          <meshStandardMaterial color="#10B981" emissive="#059669" emissiveIntensity={0.6} />
        </mesh>
      )}
    </group>
  );
}

function CameraRig({ scrollProgress }: { scrollProgress: number }) {
  useFrame((state, delta) => {
    let target = new THREE.Vector3(0, 1.35, 4.3);
    if (scrollProgress > 0.16 && scrollProgress < 0.38) {
      target = new THREE.Vector3(-0.3, 1.15, 4.1);
    } else if (scrollProgress >= 0.38 && scrollProgress < 0.58) {
      target = new THREE.Vector3(0.2, 1.7, 4.3);
    } else if (scrollProgress >= 0.58 && scrollProgress < 0.76) {
      target = new THREE.Vector3(0, 2.0, 4.2);
    }
    state.camera.position.lerp(target, 1 - Math.exp(-4.5 * delta));
    state.camera.lookAt(0, 0, 0);
  });

  const isEco = scrollProgress >= 0.74 && scrollProgress <= 0.92;

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 4]} intensity={1.5} color={isEco ? '#A7F3D0' : '#FFF7ED'} castShadow />
      <pointLight position={[-3, 2, -2]} intensity={0.9} color={isEco ? '#10B981' : '#C88D55'} />
    </>
  );
}

export function CorrugatedScene(props: SceneProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 h-[42vh] lg:inset-y-0 lg:left-[46%] lg:right-0 lg:h-screen z-0 pointer-events-none bg-[#0D1117]/40 lg:bg-transparent">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 1.35, 4.3], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
      >
        <CameraRig scrollProgress={props.scrollProgress} />
        <Environment preset="studio" />
        <CorrugatedBoxHero {...props} />
        <ExplodedFluteAssembly
          scrollProgress={props.scrollProgress}
          ply={props.ply}
          finish={props.boardFinish}
        />
        <ContactShadows position={[0, -0.95, 0]} opacity={0.45} scale={7} blur={2.2} far={3} />
      </Canvas>
    </div>
  );
}
