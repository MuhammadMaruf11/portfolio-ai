'use client';

import React, { useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  glareColor?: string;
}

/**
 * Interactive 3D perspective card wrapper with spring-damped pointer tilt
 * and subtle dynamic specular glare tracking across the surface.
 */
export function Tilt3DCard({
  children,
  className = '',
  intensity = 7,
  glareColor = 'rgba(56, 189, 248, 0.16)',
}: Tilt3DCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springX = useSpring(mouseX, { stiffness: 200, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 200, damping: 24 });

  const rotateX = useTransform(springY, [0, 1], [intensity, -intensity]);
  const rotateY = useTransform(springX, [0, 1], [-intensity, intensity]);
  const glarePos = useTransform(
    [springX, springY],
    ([x, y]: number[]) =>
      `radial-gradient(circle at ${Math.round(x * 100)}% ${Math.round(y * 100)}%, ${glareColor}, transparent 62%)`
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div className="[perspective:1100px]">
      <motion.div
        onPointerEnter={() => setHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={`relative will-change-transform ${className}`}
      >
        {children}

        {/* Dynamic Specular Sheen Overlay */}
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-20"
            style={{
              background: glarePos,
              opacity: hovered ? 1 : 0,
            }}
          />
        )}
      </motion.div>
    </div>
  );
}
