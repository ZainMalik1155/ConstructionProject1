import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import { useRef, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import * as THREE from "three";

const House = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.08;
    }
  });

  // Premium Materials
  const whiteSidingMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#e8e4df", metalness: 0.05, roughness: 0.85 }),
    []
  );

  const roofMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#5a5550", metalness: 0.2, roughness: 0.9 }),
    []
  );

  const goldTrimMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#c6a75e", metalness: 0.95, roughness: 0.15 }),
    []
  );

  const darkAccentMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#2a2d35", metalness: 0.3, roughness: 0.6 }),
    []
  );

  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#a8cce8",
        metalness: 0.1,
        roughness: 0,
        transmission: 0.7,
        thickness: 0.3,
        transparent: true,
        opacity: 0.5,
      }),
    []
  );

  const woodDoorMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#4a3520", roughness: 0.5, metalness: 0.1 }),
    []
  );

  const porchFloorMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#c4b8a8", roughness: 0.7, metalness: 0.05 }),
    []
  );

  const shutterMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#3a4a5a", roughness: 0.7 }),
    []
  );

  const grassMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#2d5a1e", roughness: 0.95 }),
    []
  );

  const pathMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#9a8e7e", roughness: 0.8 }),
    []
  );

  const chimneyMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#8a7060", roughness: 0.85 }),
    []
  );

  return (
    <Float speed={0.8} rotationIntensity={0.08} floatIntensity={0.25}>
      <group ref={groupRef} position={[0, -1.2, 0]}>

        {/* Ground / Lawn */}
        <mesh position={[0, -0.05, 0]} material={grassMat} receiveShadow>
          <boxGeometry args={[10, 0.1, 8]} />
        </mesh>

        {/* Walkway */}
        <mesh position={[0, 0.01, 3.5]} material={pathMat}>
          <boxGeometry args={[1.2, 0.05, 3]} />
        </mesh>

        {/* Foundation */}
        <mesh position={[0, 0.2, 0]} material={darkAccentMat}>
          <boxGeometry args={[6.5, 0.3, 5]} />
        </mesh>

        {/* === MAIN FIRST FLOOR === */}
        <mesh position={[0, 1.15, 0]} material={whiteSidingMat} castShadow>
          <boxGeometry args={[6.2, 1.6, 4.6]} />
        </mesh>
{/* === MAIN ROOF - Properly Aligned === */}
<mesh
  position={[0, 3.95, 0]}  // Correct vertical position
  rotation={[0, Math.PI / 4, 0]} // Align pyramid to square
  material={roofMat}
  castShadow
>
  {/* Wider radius so it covers house properly */}
  <coneGeometry args={[4.4, 1.6, 4]} />
</mesh>

{/* Roof edge trim (aligned to second floor top) */}
<mesh position={[0, 3.15, 0]} material={goldTrimMat}>
  <boxGeometry args={[6.1, 0.06, 4.5]} />
</mesh>
        {/* === SECOND FLOOR === */}
        <mesh position={[0, 2.55, 0]} material={whiteSidingMat} castShadow>
          <boxGeometry args={[5.8, 1.2, 4.2]} />
        </mesh>

       

        {/* === FRONT PORCH === */}
        {/* Porch Floor */}
        <mesh position={[0, 0.38, 2.8]} material={porchFloorMat}>
          <boxGeometry args={[5.5, 0.08, 1.8]} />
        </mesh>

        {/* Porch Roof */}
        <mesh position={[0, 2, 2.8]} material={roofMat}>
          <boxGeometry args={[5.8, 0.12, 2]} />
        </mesh>

        {/* Porch Roof Trim */}
        <mesh position={[0, 1.93, 2.8]} material={goldTrimMat}>
          <boxGeometry args={[5.9, 0.04, 2.1]} />
        </mesh>

        {/* Porch Columns - Classic American Colonial */}
        {[-2.4, -1.2, 0, 1.2, 2.4].map((x, i) => (
          <group key={`col-${i}`}>
            <mesh position={[x, 1.2, 3.6]} material={whiteSidingMat} castShadow>
              <cylinderGeometry args={[0.1, 0.12, 1.6, 16]} />
            </mesh>
            {/* Column base */}
            <mesh position={[x, 0.38, 3.6]} material={whiteSidingMat}>
              <boxGeometry args={[0.3, 0.1, 0.3]} />
            </mesh>
            {/* Column capital */}
            <mesh position={[x, 1.98, 3.6]} material={whiteSidingMat}>
              <boxGeometry args={[0.28, 0.08, 0.28]} />
            </mesh>
          </group>
        ))}

        {/* Porch Railing */}
        {[-2.4, -1.8, -1.2, -0.6, 0.6, 1.2, 1.8, 2.4].map((x, i) => (
          <mesh key={`rail-${i}`} position={[x, 0.7, 3.65]} material={whiteSidingMat}>
            <boxGeometry args={[0.04, 0.6, 0.04]} />
          </mesh>
        ))}
        {/* Top rail */}
        <mesh position={[-1.8, 1, 3.65]} material={whiteSidingMat}>
          <boxGeometry args={[1.2, 0.05, 0.06]} />
        </mesh>
        <mesh position={[1.8, 1, 3.65]} material={whiteSidingMat}>
          <boxGeometry args={[1.2, 0.05, 0.06]} />
        </mesh>

        {/* === FRONT DOOR - Grand Double Door === */}
        <mesh position={[0, 1, 2.32]} material={woodDoorMat}>
          <boxGeometry args={[0.9, 1.4, 0.08]} />
        </mesh>
        {/* Door frame */}
        <mesh position={[0, 1, 2.34]} material={goldTrimMat}>
          <boxGeometry args={[1, 1.5, 0.02]} />
        </mesh>
        {/* Door handles */}
        <mesh position={[0.2, 0.95, 2.38]} material={goldTrimMat}>
          <sphereGeometry args={[0.04, 16, 16]} />
        </mesh>
        <mesh position={[-0.2, 0.95, 2.38]} material={goldTrimMat}>
          <sphereGeometry args={[0.04, 16, 16]} />
        </mesh>

        {/* Transom window above door */}
        <mesh position={[0, 1.8, 2.32]} material={glassMat}>
          <boxGeometry args={[0.9, 0.3, 0.04]} />
        </mesh>

        {/* === FIRST FLOOR WINDOWS === */}
        {[-2, -1, 1, 2].map((x, i) => (
          <group key={`win1-${i}`}>
            <mesh position={[x, 1.2, 2.32]} material={glassMat}>
              <boxGeometry args={[0.55, 0.8, 0.04]} />
            </mesh>
            {/* Window frame */}
            <mesh position={[x, 1.2, 2.33]} material={whiteSidingMat}>
              <boxGeometry args={[0.6, 0.85, 0.02]} />
            </mesh>
            {/* Window cross */}
            <mesh position={[x, 1.2, 2.35]} material={whiteSidingMat}>
              <boxGeometry args={[0.02, 0.8, 0.02]} />
            </mesh>
            <mesh position={[x, 1.2, 2.35]} material={whiteSidingMat}>
              <boxGeometry args={[0.55, 0.02, 0.02]} />
            </mesh>
            {/* Shutters */}
            <mesh position={[x - 0.35, 1.2, 2.33]} material={shutterMat}>
              <boxGeometry args={[0.12, 0.85, 0.03]} />
            </mesh>
            <mesh position={[x + 0.35, 1.2, 2.33]} material={shutterMat}>
              <boxGeometry args={[0.12, 0.85, 0.03]} />
            </mesh>
          </group>
        ))}

        {/* === SECOND FLOOR WINDOWS === */}
        {[-1.8, -0.6, 0.6, 1.8].map((x, i) => (
          <group key={`win2-${i}`}>
            <mesh position={[x, 2.6, 2.12]} material={glassMat}>
              <boxGeometry args={[0.5, 0.7, 0.04]} />
            </mesh>
            <mesh position={[x, 2.6, 2.13]} material={whiteSidingMat}>
              <boxGeometry args={[0.55, 0.75, 0.02]} />
            </mesh>
            <mesh position={[x, 2.6, 2.15]} material={whiteSidingMat}>
              <boxGeometry args={[0.02, 0.7, 0.02]} />
            </mesh>
            <mesh position={[x, 2.6, 2.15]} material={whiteSidingMat}>
              <boxGeometry args={[0.5, 0.02, 0.02]} />
            </mesh>
            {/* Shutters */}
            <mesh position={[x - 0.32, 2.6, 2.13]} material={shutterMat}>
              <boxGeometry args={[0.1, 0.75, 0.03]} />
            </mesh>
            <mesh position={[x + 0.32, 2.6, 2.13]} material={shutterMat}>
              <boxGeometry args={[0.1, 0.75, 0.03]} />
            </mesh>
          </group>
        ))}

        {/* Side windows */}
        {[-1.5, 0, 1.5].map((z, i) => (
          <group key={`side-win-${i}`}>
            <mesh position={[3.12, 1.2, z]} material={glassMat}>
              <boxGeometry args={[0.04, 0.7, 0.45]} />
            </mesh>
            <mesh position={[-3.12, 1.2, z]} material={glassMat}>
              <boxGeometry args={[0.04, 0.7, 0.45]} />
            </mesh>
          </group>
        ))}

        {/* === CHIMNEY === */}
        <mesh position={[2.2, 3.6, -0.5]} material={chimneyMat} castShadow>
          <boxGeometry args={[0.5, 1.8, 0.5]} />
        </mesh>
        <mesh position={[2.2, 4.5, -0.5]} material={chimneyMat}>
          <boxGeometry args={[0.6, 0.08, 0.6]} />
        </mesh>

        {/* === DORMER WINDOW === */}
        <mesh position={[0, 3.3, 1.8]} material={whiteSidingMat}>
          <boxGeometry args={[1, 0.7, 0.6]} />
        </mesh>
        <mesh position={[0, 3.75, 1.8]} material={roofMat}>
          <coneGeometry args={[0.7, 0.5, 4]} />
        </mesh>
        <mesh position={[0, 3.3, 2.12]} material={glassMat}>
          <boxGeometry args={[0.6, 0.5, 0.04]} />
        </mesh>

        {/* === LANDSCAPING === */}
        {/* Bushes along the front */}
        {[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((x, i) => (
          <mesh key={`bush-${i}`} position={[x, 0.35, 1.9]}>
            <sphereGeometry args={[0.2, 12, 12]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#1a4a12" : "#2a5a1e"} roughness={0.95} />
          </mesh>
        ))}

        {/* Trees */}
        {[[-4, 0.8, 2.5], [4, 0.8, 2.5], [-3.8, 0.8, -2]].map((pos, i) => (
          <group key={`tree-${i}`}>
            <mesh position={[pos[0], 0.4, pos[2]]} material={darkAccentMat}>
              <cylinderGeometry args={[0.08, 0.1, 0.8, 8]} />
            </mesh>
            <mesh position={pos as [number, number, number]}>
              <sphereGeometry args={[0.55, 16, 16]} />
              <meshStandardMaterial color="#1f4a15" roughness={0.9} />
            </mesh>
          </group>
        ))}

        {/* Front Steps */}
        {[0, 0.12, 0.24].map((y, i) => (
          <mesh key={`step-${i}`} position={[0, 0.1 + y, 3.8 + i * 0.35]} material={porchFloorMat}>
            <boxGeometry args={[1.6, 0.12, 0.35]} />
          </mesh>
        ))}

        {/* Gold accent strip at foundation */}
        <mesh position={[0, 0.36, 2.31]} material={goldTrimMat}>
          <boxGeometry args={[6.3, 0.03, 0.01]} />
        </mesh>

        {/* Flower beds */}
        {[-2.8, 2.8].map((x, i) => (
          <group key={`flower-${i}`}>
            <mesh position={[x, 0.15, 2.2]}>
              <boxGeometry args={[0.8, 0.15, 0.6]} />
              <meshStandardMaterial color="#3a2a18" roughness={0.95} />
            </mesh>
            {[0, 0.2, -0.2].map((dx, j) => (
              <mesh key={j} position={[x + dx, 0.3, 2.2]}>
                <sphereGeometry args={[0.08, 8, 8]} />
                <meshStandardMaterial
                  color={["#d44", "#e86", "#c4d"][j]}
                  roughness={0.8}
                />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </Float>
  );
};

const HouseModelSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rotateProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-dark" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-4"
            >
              Interactive Experience
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-4xl md:text-6xl font-bold mb-6"
            >
              Visualize Your{" "}
              <span className="text-gradient-gold">Dream Home</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-muted-foreground font-body text-lg leading-relaxed mb-8"
            >
              Explore our interactive 3D model to see the level of detail and craftsmanship
              we bring to every project. From foundation to finish, we build with precision.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex gap-8"
            >
              {[
                { num: "500+", label: "Projects Completed" },
                { num: "25+", label: "Years Experience" },
                { num: "98%", label: "Client Satisfaction" },
              ].map((stat, i) => (
                <div key={i}>
                  <p className="font-display text-3xl font-bold text-primary">{stat.num}</p>
                  <p className="text-muted-foreground text-sm font-body">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="h-[400px] md:h-[500px] rounded-lg overflow-hidden border border-border bg-card"
          >
            <Canvas
              camera={{ position: [5, 3, 5], fov: 45 }}
              gl={{ antialias: true }}
            >
              <ambientLight intensity={0.4} />
              <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />
              <pointLight position={[-3, 4, -3]} intensity={0.5} color="#c4943a" />
              <House />
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.5}
                maxPolarAngle={Math.PI / 2.2}
                minPolarAngle={Math.PI / 4}
              />
            </Canvas>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HouseModelSection;
