// 'use client';

// import React, { useRef, useState } from 'react';
// import { motion } from 'framer-motion';

// interface ImageHoverRevealProps {
//   image: string;
//   title?: string;
//   description?: string;
//   width?: number;
//   height?: number;
// }

// export default function ImageHoverReveal({
//   image,
//   title = 'Hover to Reveal',
//   description = 'F1 Style Speed & Motion',
//   width = 600,
//   height = 400,
// }: ImageHoverRevealProps) {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
//   const [isHovering, setIsHovering] = useState(false);

//   const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
//     if (!containerRef.current) return;

//     const rect = containerRef.current.getBoundingClientRect();
//     const x = e.clientX - rect.left;
//     const y = e.clientY - rect.top;

//     setMousePos({ x, y });
//   };

//   const handleMouseEnter = () => {
//     setIsHovering(true);
//   };

//   const handleMouseLeave = () => {
//     setIsHovering(false);
//     setMousePos({ x: width / 2, y: height / 2 });
//   };

//   // Calculate radial gradient position based on mouse
//   const gradientX = (mousePos.x / width) * 100;
//   const gradientY = (mousePos.y / height) * 100;

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black p-8">
//       <div className="flex flex-col gap-12">
//         {/* Component Container */}
//         <motion.div
//           ref={containerRef}
//           className="relative overflow-hidden rounded-2xl cursor-none"
//           style={{
//             width: `${width}px`,
//             height: `${height}px`,
//           }}
//           onMouseMove={handleMouseMove}
//           onMouseEnter={handleMouseEnter}
//           onMouseLeave={handleMouseLeave}
//           initial={{ opacity: 0, scale: 0.95 }}
//           animate={{ opacity: 1, scale: 1 }}
'use client';

import React from 'react';

type ImageHoverRevealProps = {
	title?: string;
	description?: string;
};

export default function ImageHoverReveal({
	title = 'Explore Categories',
	description = 'Discover curated collections built around how people actually shop.',
}: ImageHoverRevealProps) {
	return (
		<section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden bg-black px-6 py-20">
			<div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(249,115,22,0.14),transparent_32%),linear-gradient(180deg,rgba(15,23,42,0.35),rgba(0,0,0,0.94))]" />
			<div className="relative mx-auto max-w-3xl text-center">
				<p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-white/45">Categories</p>
				<h1 className="text-5xl font-black tracking-tight text-white md:text-7xl">{title}</h1>
				<p className="mx-auto mt-6 max-w-2xl text-base text-slate-300 md:text-lg">{description}</p>
			</div>
		</section>
	);
}