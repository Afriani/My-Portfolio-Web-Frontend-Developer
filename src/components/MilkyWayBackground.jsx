import React, {useRef, useState} from 'react';
import {Canvas, useFrame, useLoader} from '@react-three/fiber';
import {Points, PointMaterial} from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import {TextureLoader} from 'three';

const StarField = (props) => {
    const ref = useRef();
    const bigRef = useRef();
    const groupRef = useRef();


    // Load moon texture
    const mercuryTexture = useLoader(TextureLoader, '/textures/mercury.jpg');
    const venusTexture = useLoader(TextureLoader, '/textures/venus.jpg');
    const earthTexture = useLoader(TextureLoader, '/textures/earth.jpg');
    const marsTexture = useLoader(TextureLoader, '/textures/mars.jpg');
    const jupiterTexture = useLoader(TextureLoader, '/textures/jupiter.jpg');
    const saturnTexture = useLoader(TextureLoader, '/textures/saturn.jpg');
    const uranusTexture = useLoader(TextureLoader, '/textures/uranus.jpg');
    const neptuneTexture = useLoader(TextureLoader, '/textures/neptune.jpg');
    const plutoTexture = useLoader(TextureLoader, '/textures/pluto.jpg');

    const mercuryRef = useRef(); // This is for Mercury
    const venusRef = useRef(); // This is for venus
    const earthRef = useRef(); // This is for earth
    const marsRef = useRef(); // This is for mars
    const jupiterRef = useRef(); // This is for jupiter
    const saturnRef = useRef(); // This is for saturn
    const uranusRef = useRef(); // This is for uranus
    const neptuneRef = useRef(); // This is for neptune
    const plutoRef = useRef(); // This is for pluto

    const [smallStars] = useState(() =>
        random.inSphere(new Float32Array(1200), {radius: 1.5})
    );

    const [bigStars] = useState(() => {
        const positions = random.inSphere(new Float32Array(300), {radius: 3.5});
        for (let i = 2; i < positions.length; i += 3) {
            positions[i] = Math.abs(positions[i]);
        }
        return positions;
    });

    useFrame(({ clock }) => {
        const t = clock.getElapsedTime() * 0.1;

        if (groupRef.current) {
            groupRef.current.rotation.x -= 0.0005;
            groupRef.current.rotation.y -= 0.001;
        }

        // Helper to animate each planet: (ref, speed, radiusX, radiusY, offset)
        const animatePlanet = (ref, speed, rx, ry, offset) => {
            if (ref.current) {
                ref.current.position.x = Math.sin(t * speed + offset) * rx;
                ref.current.position.y = Math.cos(t * speed + offset) * ry;
                ref.current.rotation.y += 0.01; // Spin the planet itself
            }
        };

        // --- ANIMATE ALL PLANETS ---
        animatePlanet(mercuryRef, 1.5, 1.5, 0.8, 0);
        animatePlanet(venusRef,   1.2, 2.0, 1.1, 1);
        animatePlanet(earthRef,   1.0, 2.6, 1.4, 2);
        animatePlanet(marsRef,    0.8, 3.2, 1.8, 3);
        animatePlanet(jupiterRef, 0.5, 4.2, 2.4, 4);
        animatePlanet(saturnRef,  0.4, 5.2, 3.0, 5);
        animatePlanet(uranusRef,  0.3, 6.2, 3.6, 6);
        animatePlanet(neptuneRef, 0.2, 7.2, 4.2, 7);
        animatePlanet(plutoRef,   0.1, 8.0, 4.8, 8);
    });

    return (
        <group ref={groupRef} rotation={[0, 0, Math.PI / 4]}>
            {/* Small stars */}
            <Points ref={ref} positions={smallStars} stride={3} {...props}>
                <PointMaterial
                    transparent
                    color="#ffffff"
                    size={0.006}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.6}
                    blending={2}
                />
            </Points>

            {/* Big stars */}
            <Points ref={bigRef} positions={bigStars} stride={3} {...props}>
                <PointMaterial
                    transparent
                    color="#ffffff"
                    size={0.025}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={1.0}
                    blending={2}
                />
            </Points>

            {/* Mercury */}
            <mesh ref={mercuryRef}>
                <sphereGeometry args={[0.10, 64, 64]}/>
                {/* Smaller size */}
                <meshBasicMaterial
                map={mercuryTexture}
                transparent={true}
                opacity={1}
                />
            </mesh>

            {/* VENUS */}
            <mesh ref={venusRef}>
                <sphereGeometry args={[0.08, 32, 32]} />
                <meshBasicMaterial map={venusTexture} />
            </mesh>

            {/* EARTH */}
                <mesh ref={earthRef}>
                    <sphereGeometry args={[0.09, 32, 32]} />
                    <meshBasicMaterial map={earthTexture} />
                </mesh>

            {/* MARS */}
            <mesh ref={marsRef}>
                <sphereGeometry args={[0.07, 32, 32]} />
                <meshBasicMaterial map={marsTexture} />
            </mesh>

            {/* Jupiter Mesh */}
            <mesh ref={jupiterRef}>
                <sphereGeometry args={[0.15, 64, 64]}/>
                <meshBasicMaterial
                    map={jupiterTexture}
                    transparent={true}
                    opacity={1}
                />
            </mesh>

            {/* SATURN WITH RINGS */}
            <group ref={saturnRef}>
                <mesh>
                    <sphereGeometry args={[0.15, 64, 64]} />
                    <meshBasicMaterial map={saturnTexture} />
                </mesh>
                {/* Saturn's Ring */}
                <mesh rotation={[Math.PI / 2.5, 0, 0]}>
                    <torusGeometry args={[0.28, 0.04, 2, 64]} /> {/* Inner radius, tube thickness */}
                    <meshBasicMaterial
                        color="#d2b48c"
                        transparent={true}
                        opacity={0.7}
                        side={2} // DoubleSide so you see it from top and bottom
                    />
                </mesh>
            </group>

            {/* URANUS WITH RINGS */}
            <group ref={uranusRef}>
                <mesh>
                    <sphereGeometry args={[0.12, 64, 64]} />
                    <meshBasicMaterial map={uranusTexture} />
                </mesh>
                {/* Uranus's Ring (Vertical/Tilted) */}
                <mesh rotation={[0, 0, Math.PI / 2]}>
                    <torusGeometry args={[0.22, 0.01, 2, 64]} />
                    <meshBasicMaterial
                        color="#add8e6"
                        transparent={true}
                        opacity={0.5}
                        side={2}
                    />
                </mesh>
            </group>

            {/* NEPTUNE */}
            <mesh ref={neptuneRef}>
                <sphereGeometry args={[0.11, 64, 64]} />
                <meshBasicMaterial map={neptuneTexture} />
            </mesh>

            {/* PLUTO */}
            <mesh ref={plutoRef}>
                <sphereGeometry args={[0.04, 32, 32]} />
                <meshBasicMaterial map={plutoTexture} />
            </mesh>

        </group>
    );
};

const MilkyWayBackground = () => {
    return (
        <div style={{position: 'fixed', inset: 0, zIndex: -2, background: 'black'}}>
            <Canvas camera={{position: [0, 0, 3]}}>
                {/* Add these lights to see the colors */}
                <ambientLight intensity={2.0}/>
                <pointLight position={[10, 10, 10]} intensity={1.5}/>

                <StarField/>
            </Canvas>
        </div>
    );
};

export default MilkyWayBackground;


