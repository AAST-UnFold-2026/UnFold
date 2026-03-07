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
//           transition={{ duration: 0.6, ease: 'easeOut' }}
//         >
//           {/* Base Image Container */}
//           <motion.div
//             className="absolute inset-0 w-full h-full"
//             animate={{
//               scale: isHovering ? 1.05 : 1,
//             }}
//             transition={{ duration: 0.4, ease: 'easeOut' }}
//           >
//             <img
//               src={image}
//               alt="Hover reveal"
//               className="w-full h-full object-cover"
//             />
//           </motion.div>

//           {/* Reveal Overlay with Radial Mask */}
//           <motion.div
//             className="absolute inset-0 w-full h-full"
//             style={{
//               backgroundImage: `url('${image}')`,
//               backgroundPosition: 'center',
//               backgroundSize: 'cover',
//               WebkitMaskImage: isHovering
//                 ? `radial-gradient(circle at ${gradientX}% ${gradientY}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 8%, rgba(0,0,0,0) 25%)`
//                 : 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)',
//               maskImage: isHovering
//                 ? `radial-gradient(circle at ${gradientX}% ${gradientY}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 8%, rgba(0,0,0,0) 25%)`
//                 : 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)',
//             }}
//             animate={{
//               WebkitMaskImage: isHovering
//                 ? `radial-gradient(circle at ${gradientX}% ${gradientY}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 8%, rgba(0,0,0,0) 25%)`
//                 : 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)',
//               maskImage: isHovering
//                 ? `radial-gradient(circle at ${gradientX}% ${gradientY}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 8%, rgba(0,0,0,0) 25%)`
//                 : 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)',
//             }}
//             transition={{ duration: 0.1 }}
//           />

//           {/* Glow Effect */}
//           <motion.div
//             className="absolute pointer-events-none"
//             style={{
//               width: '120px',
//               height: '120px',
//               left: `${gradientX}%`,
//               top: `${gradientY}%`,
//               transform: 'translate(-50%, -50%)',
//               background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
//               filter: 'blur(40px)',
//             }}
//             animate={{
//               opacity: isHovering ? 1 : 0,
//             }}
//             transition={{ duration: 0.2 }}
//           />

//           {/* Brightness Boost on Hover */}
//           <motion.div
//             className="absolute inset-0 pointer-events-none"
//             style={{
//               background: 'radial-gradient(circle at var(--x, 50%) var(--y, 50%), rgba(255,255,255,0.15) 0%, transparent 60%)',
//               //@ts-ignore
//               '--x': `${gradientX}%`,
//               '--y': `${gradientY}%`,
//             } as React.CSSProperties}
//             animate={{
//               opacity: isHovering ? 0.6 : 0,
//             }}
//             transition={{ duration: 0.2 }}
//           />

//           {/* Border Highlight on Hover */}
//           <motion.div
//             className="absolute inset-0 rounded-2xl pointer-events-none border-2"
//             animate={{
//               borderColor: isHovering ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0)',
//               boxShadow: isHovering
//                 ? '0 0 30px rgba(255,255,255,0.1), inset 0 0 30px rgba(255,255,255,0.05)'
//                 : '0 0 0px rgba(255,255,255,0)',
//             }}
//             transition={{ duration: 0.3 }}
//           />

//           {/* Custom Cursor Dot */}
//           <motion.div
//             className="absolute w-2 h-2 bg-white rounded-full pointer-events-none z-50"
//             animate={{
//               left: `${gradientX}%`,
//               top: `${gradientY}%`,
//               opacity: isHovering ? 1 : 0,
//               scale: isHovering ? 1 : 0.5,
//             }}
//             transition={{ duration: 0.1 }}
//             style={{
//               transform: 'translate(-50%, -50%)',
//             }}
//           />
//         </motion.div>

//         {/* Info Section */}
//         <motion.div
//           className="text-center"
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.2 }}
//         >
//           <h1 className="text-3xl font-bold text-white mb-2">{title}</h1>
//           <p className="text-slate-400 text-sm tracking-widest uppercase">
//             {description}
//           </p>
//         </motion.div>

//         {/* Interaction Hint */}
//         <motion.div
//           className="text-center"
//           animate={{ opacity: isHovering ? 0 : 0.6 }}
//           transition={{ duration: 0.3 }}
//         >
//           <p className="text-slate-500 text-xs tracking-widest uppercase">
//             Move your cursor over the image
//           </p>
//         </motion.div>
//       </div>
//     </div>
//   );
// }