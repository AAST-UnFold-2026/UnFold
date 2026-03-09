"use client";

import React, { useEffect, useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn, getSession } from "next-auth/react";
import { loginSchema } from "@/lib/validationSchema/auth.schema";
import { setTokenCookie } from "@/lib/cookie-token";
import {
  AlertCircle, LogIn, ArrowRight, Eye, EyeOff,
} from "lucide-react";

type LoginFormData = z.infer<typeof loginSchema>;

/* ─── Interactive Ghost Avatar Component ─────────────────────────────────────── */
function InteractiveGhost({ isTypingPassword, focused }: { isTypingPassword: boolean; focused: string | null }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [bounce, setBounce] = useState(0);
  const [headTilt, setHeadTilt] = useState({ x: 0, y: 0 });
  const [bodyBob, setBodyBob] = useState(0);
  const [floatOffset, setFloatOffset] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Calculate angle for eye tracking
      const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
      const distance = Math.min(20, 25); // Max pupil movement

      const pupilX = Math.cos(angle) * distance;
      const pupilY = Math.sin(angle) * distance;

      setMousePos({ x: pupilX, y: pupilY });

      // Head tilt based on mouse position
      const tiltX = ((e.clientX - centerX) / rect.width) * 15;
      const tiltY = ((e.clientY - centerY) / rect.height) * 15;
      setHeadTilt({ x: tiltY, y: tiltX });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Bouncing animation
  useEffect(() => {
    const bounceInterval = setInterval(() => {
      setBounce((prev) => (prev + 1) % 100);
    }, 30);
    return () => clearInterval(bounceInterval);
  }, []);

  // Body bobbing animation
  useEffect(() => {
    const bobInterval = setInterval(() => {
      setBodyBob((prev) => (prev + 1) % 100);
    }, 50);
    return () => clearInterval(bobInterval);
  }, []);

  // Floating animation
  useEffect(() => {
    const floatInterval = setInterval(() => {
      setFloatOffset((prev) => (prev + 1) % 100);
    }, 60);
    return () => clearInterval(floatInterval);
  }, []);

  // Calculate animations
  const bounceAmount = Math.sin((bounce / 100) * Math.PI * 2) * 8;
  const bobAmount = Math.sin((bodyBob / 100) * Math.PI * 2) * 6;
  const floatAmount = Math.sin((floatOffset / 100) * Math.PI * 2) * 5;
  const ghostScale = isHovered ? 1.1 : 1;
  const ghostRotate = Math.sin((bounce / 100) * Math.PI * 2) * 2;

  return (
    <div
      ref={containerRef}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        position: "relative",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <svg
        width="240"
        height="300"
        viewBox="0 0 240 300"
        style={{
          filter: "drop-shadow(0 25px 50px rgba(99, 102, 241, 0.35))",
          transition: "transform 0.1s ease",
          transform: `scale(${ghostScale}) translateY(${bounceAmount + floatAmount}px) rotate(${ghostRotate}deg)`,
        }}
      >
        <defs>
          <linearGradient id="ghostGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.98)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.88)" />
          </linearGradient>
          <radialGradient id="ghostGlow" cx="50%" cy="30%" r="60%">
            <stop offset="0%" stopColor={focused === "password" ? "rgba(255, 107, 107, 0.25)" : "rgba(99, 102, 241, 0.2)"} />
            <stop offset="100%" stopColor="rgba(99, 102, 241, 0)" />
          </radialGradient>
        </defs>

        {/* Background glow - changes color */}
        <circle 
          cx="120" 
          cy="120" 
          r="115" 
          fill="url(#ghostGlow)"
          style={{
            transition: "all 0.3s ease",
          }}
        />

        {/* Ghost body with movement */}
        <g style={{
          transform: `translateY(${bobAmount}px)`,
          transition: "transform 0.1s ease",
        }}>
          {/* Main ghost shape */}
          <path
            d="M 50 70 
             L 50 170 
             Q 50 225, 85 245
             Q 100 255, 120 255
             Q 140 255, 155 245
             Q 190 225, 190 170
             L 190 70
             Q 190 30, 155 30
             L 85 30
             Q 50 30, 50 70 Z"
            fill="url(#ghostGradient)"
            opacity="0.99"
            style={{
              filter: "drop-shadow(0 8px 20px rgba(0, 0, 0, 0.12))",
            }}
          />

          {/* Wavy bottom edges with movement */}
          <circle cx="70" cy="245" r="14" fill="url(#ghostGradient)" style={{ transform: `translateY(${Math.sin((bounce / 100) * Math.PI * 2) * 3}px)` }} />
          <circle cx="97" cy="257" r="12" fill="url(#ghostGradient)" style={{ transform: `translateY(${Math.sin((bounce / 100) * Math.PI * 2 + 1) * 3}px)` }} />
          <circle cx="120" cy="262" r="11" fill="url(#ghostGradient)" style={{ transform: `translateY(${Math.sin((bounce / 100) * Math.PI * 2 + 2) * 3}px)` }} />
          <circle cx="143" cy="257" r="12" fill="url(#ghostGradient)" style={{ transform: `translateY(${Math.sin((bounce / 100) * Math.PI * 2 + 3) * 3}px)` }} />
          <circle cx="170" cy="245" r="14" fill="url(#ghostGradient)" style={{ transform: `translateY(${Math.sin((bounce / 100) * Math.PI * 2 + 4) * 3}px)` }} />

          {/* Outline/shadow for depth */}
          <path
            d="M 50 70 
             L 50 170 
             Q 50 225, 85 245
             Q 100 255, 120 255
             Q 140 255, 155 245
             Q 190 225, 190 170
             L 190 70
             Q 190 30, 155 30
             L 85 30
             Q 50 30, 50 70 Z"
            fill="none"
            stroke="rgba(0, 0, 0, 0.04)"
            strokeWidth="1"
          />
        </g>

        {/* HEAD GROUP - tilts with mouse */}
        <g style={{
          transform: `rotateX(${headTilt.x * 0.3}deg) rotateY(${headTilt.y * 0.3}deg)`,
          transformOrigin: "120px 110px",
          transition: "transform 0.1s ease-out",
        }}>
          {/* LEFT EYE */}
          <g>
            {/* Eye white */}
            <circle
              cx="85"
              cy="110"
              r="28"
              fill="#ffffff"
              opacity="0.96"
              style={{
                filter: "drop-shadow(0 3px 10px rgba(0, 0, 0, 0.1))",
              }}
            />

            {/* Iris - animated with focus effect */}
            <circle
              cx={85 + mousePos.x * 0.7}
              cy={110 + mousePos.y * 0.7}
              r="18"
              fill={focused === "password" ? "#ff6b6b" : focused === "email" ? "#fbbf24" : "#6366f1"}
              style={{
                transition: "all 0.05s ease-out",
                filter: `drop-shadow(0 2px 8px ${focused === "password" ? "rgba(255, 107, 107, 0.4)" : "rgba(99, 102, 241, 0.3)"})`,
              }}
            />

            {/* Iris pattern with pulse */}
            <circle
              cx={85 + mousePos.x * 0.7}
              cy={110 + mousePos.y * 0.7}
              r="18"
              fill="none"
              stroke="rgba(99, 102, 241, 0.2)"
              strokeWidth="2"
              opacity="0.5"
              style={{
                animation: "pulse 2s ease-in-out infinite",
              }}
            />

            {/* Pupil */}
            <circle
              cx={85 + mousePos.x * 0.55}
              cy={110 + mousePos.y * 0.55}
              r="10"
              fill="#000000"
              style={{
                transition: "all 0.05s ease-out",
              }}
            />

            {/* Pupil shine/highlight */}
            <circle
              cx={85 + mousePos.x * 0.55 - 3}
              cy={110 + mousePos.y * 0.55 - 3}
              r="4"
              fill="#ffffff"
              opacity="0.8"
              style={{
                transition: "all 0.05s ease-out",
              }}
            />

            {/* Eye blink animation */}
            <ellipse
              cx="85"
              cy="110"
              rx="28"
              ry="28"
              fill="rgba(255, 255, 255, 0.98)"
              opacity="0"
              style={{
                animation: "blink 4s ease-in-out infinite",
              }}
            />
          </g>

          {/* RIGHT EYE */}
          <g>
            {/* Eye white */}
            <circle
              cx="155"
              cy="110"
              r="28"
              fill="#ffffff"
              opacity="0.96"
              style={{
                filter: "drop-shadow(0 3px 10px rgba(0, 0, 0, 0.1))",
              }}
            />

            {/* Iris - animated with focus effect */}
            <circle
              cx={155 + mousePos.x * 0.7}
              cy={110 + mousePos.y * 0.7}
              r="18"
              fill={focused === "password" ? "#ff6b6b" : focused === "email" ? "#fbbf24" : "#6366f1"}
              style={{
                transition: "all 0.05s ease-out",
                filter: `drop-shadow(0 2px 8px ${focused === "password" ? "rgba(255, 107, 107, 0.4)" : "rgba(99, 102, 241, 0.3)"})`,
              }}
            />

            {/* Iris pattern with pulse */}
            <circle
              cx={155 + mousePos.x * 0.7}
              cy={110 + mousePos.y * 0.7}
              r="18"
              fill="none"
              stroke="rgba(99, 102, 241, 0.2)"
              strokeWidth="2"
              opacity="0.5"
              style={{
                animation: "pulse 2s ease-in-out infinite 0.3s",
              }}
            />

            {/* Pupil */}
            <circle
              cx={155 + mousePos.x * 0.55}
              cy={110 + mousePos.y * 0.55}
              r="10"
              fill="#000000"
              style={{
                transition: "all 0.05s ease-out",
              }}
            />

            {/* Pupil shine/highlight */}
            <circle
              cx={155 + mousePos.x * 0.55 - 3}
              cy={110 + mousePos.y * 0.55 - 3}
              r="4"
              fill="#ffffff"
              opacity="0.8"
              style={{
                transition: "all 0.05s ease-out",
              }}
            />

            {/* Eye blink animation */}
            <ellipse
              cx="155"
              cy="110"
              rx="28"
              ry="28"
              fill="rgba(255, 255, 255, 0.98)"
              opacity="0"
              style={{
                animation: "blink 4s ease-in-out infinite 0.1s",
              }}
            />
          </g>
        </g>

        {/* MOUTH */}
        <g style={{
          transform: `translateY(${bobAmount * 0.5}px)`,
          transition: "all 0.3s ease",
        }}>
          {/* Closed mouth (smile) - normal state */}
          {!isTypingPassword && (
            <g style={{
              animation: isHovered ? "wiggle 0.4s ease-in-out infinite" : "none",
            }}>
              <path
                d="M 95 170 Q 120 180, 145 170"
                stroke="rgba(0, 0, 0, 0.15)"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                opacity="0.7"
                style={{
                  transition: "all 0.3s ease",
                }}
              />
              {/* Tongue stick out when hovering */}
              {isHovered && (
                <ellipse
                  cx="120"
                  cy="185"
                  rx="6"
                  ry="4"
                  fill="rgba(255, 150, 150, 0.6)"
                  style={{
                    animation: "tongueWiggle 0.4s ease-in-out infinite",
                  }}
                />
              )}
            </g>
          )}

          {/* Open mouth (O shape) - password typing state */}
          {isTypingPassword && (
            <g style={{ transition: "all 0.3s ease" }}>
              {/* Mouth circle with pulse */}
              <circle
                cx="120"
                cy="175"
                r="12"
                fill="rgba(0, 0, 0, 0.2)"
                opacity="0.8"
                style={{
                  animation: "mouthPulse 0.5s ease-in-out infinite",
                }}
              />
              {/* Mouth outline */}
              <circle
                cx="120"
                cy="175"
                r="12"
                fill="none"
                stroke="rgba(0, 0, 0, 0.25)"
                strokeWidth="2"
              />
              {/* Inner darkness for depth */}
              <circle
                cx="120"
                cy="175"
                r="9"
                fill="rgba(0, 0, 0, 0.1)"
              />
            </g>
          )}
        </g>
      </svg>

      {/* Animated status text */}
      <div
        style={{
          marginTop: 20,
          textAlign: "center",
          fontSize: "12px",
          fontWeight: 600,
          color: focused === "password" ? "rgba(255, 107, 107, 0.7)" : focused === "email" ? "rgba(251, 191, 36, 0.7)" : "rgba(255, 255, 255, 0.4)",
          transition: "all 0.3s ease",
          minHeight: "20px",
          animation: isHovered ? "bounce 0.6s ease-in-out infinite" : "none",
        }}
      >
        {isTypingPassword ? "😮 Oops!" : focused === "email" ? "📧 Email time!" : "👻 Hello there!"}
      </div>

      {/* Interactive particles */}
      {isHovered && (
        <div style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "200px",
          height: "200px",
          pointerEvents: "none",
        }}>
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "rgba(99, 102, 241, 0.5)",
                left: "50%",
                top: "50%",
                animation: `float-particle ${1 + i * 0.2}s ease-in-out infinite`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Main Login Component ────────────────────────────────────────────── */
export default function Login() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const { control, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<LoginFormData>({
      resolver: zodResolver(loginSchema),
      mode: "all",
      defaultValues: { email: "", password: "" },
    });

  const onSubmit = async (data: LoginFormData) => {
    const result = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
      callbackUrl: "/",
    });
    if (result?.ok) {
      // Sync the JWT token from the next-auth session into a cookie
      // so API service helpers can attach it as a Bearer header.
      const session: any = await getSession();
      if (session?.accessToken) {
        setTokenCookie(session.accessToken);
      }
      toast.success("Welcome back!");
      router.push("/");
    } else {
      toast.error(result?.error || "Invalid credentials.");
    }
  };

  const inputBase =
    "w-full h-12 rounded-lg border text-sm font-medium transition-all duration-200 px-4 bg-white/[0.05] text-white placeholder:text-slate-500 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none";

  const inputClass = (field: string, hasErr: boolean) =>
    `${inputBase} ${
      hasErr
        ? "border-red-500/40 bg-red-950/20"
        : focused === field
          ? "border-indigo-500/60 bg-white/[0.08] shadow-[0_0_0_3px_rgba(99,102,241,0.12)]"
          : "border-white/[0.1] hover:border-white/[0.15]"
    }`;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f0f1e 0%, #1a1a2e 50%, #0f0f1e 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        fontFamily: "'DM Sans', system-ui, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated background elements */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        {/* Gradient orbs */}
        <div
          style={{
            position: "absolute",
            top: "-10%",
            left: "-5%",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%)",
            filter: "blur(80px)",
            animation: "float 20s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-10%",
            right: "-5%",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)",
            filter: "blur(80px)",
            animation: "float 25s ease-in-out infinite reverse",
          }}
        />

        {/* Grid pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Main content wrapper */}
      <div
        style={{
          width: "100%",
          maxWidth: "1200px",
          position: "relative",
          zIndex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
          alignItems: "center",
        }}
      >
        {/* LEFT: Ghost Avatar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "500px",
          }}
        >
          <InteractiveGhost isTypingPassword={focused === "password"} focused={focused} />
        </div>

        {/* RIGHT: Login Form */}
        <div
          style={{
            borderRadius: "24px",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            background:
              "linear-gradient(160deg, rgba(15, 15, 30, 0.8) 0%, rgba(26, 26, 46, 0.8) 100%)",
            padding: "60px 50px",
            backdropFilter: "blur(20px)",
            boxShadow: "0 60px 120px rgba(0, 0, 0, 0.5), inset 0 0 1px rgba(255, 255, 255, 0.05)",
          }}
        >
          {/* Top glow line */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "1px",
              background:
                "linear-gradient(90deg, transparent 0%, rgba(99, 102, 241, 0.5) 50%, transparent 100%)",
            }}
          />

          {/* Header */}
          <div style={{ marginBottom: 40 }}>
            <h1
              style={{
                fontSize: "36px",
                fontWeight: 800,
                color: "#ffffff",
                marginBottom: "12px",
                letterSpacing: "-0.03em",
              }}
            >
              Welcome Back
            </h1>
            <p
              style={{
                fontSize: "14px",
                color: "rgba(255, 255, 255, 0.4)",
                fontWeight: 500,
              }}
            >
              Sign in to continue to your account
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            {/* Email Field */}
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label
                    style={{
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "rgba(255, 255, 255, 0.4)",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    Email Address
                  </label>
                  <Input
                    {...field}
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    className={inputClass("email", !!errors.email)}
                  />
                  {errors.email && (
                    <p
                      style={{
                        fontSize: "12px",
                        color: "#f87171",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        marginTop: "4px",
                      }}
                    >
                      <AlertCircle size={14} />
                      {errors.email.message}
                    </p>
                  )}
                </div>
              )}
            />

            {/* Password Field */}
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label
                    style={{
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "rgba(255, 255, 255, 0.4)",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    Password
                  </label>
                  <div style={{ position: "relative" }}>
                    <Input
                      {...field}
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      onFocus={() => setFocused("password")}
                      onBlur={() => setFocused(null)}
                      className={inputClass("password", !!errors.password)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: "absolute",
                        right: "14px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "rgba(255, 255, 255, 0.3)",
                        display: "flex",
                        alignItems: "center",
                        padding: "4px",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.color = "rgba(255, 255, 255, 0.6)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.color = "rgba(255, 255, 255, 0.3)")
                      }
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {errors.password && (
                    <p
                      style={{
                        fontSize: "12px",
                        color: "#f87171",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        marginTop: "4px",
                      }}
                    >
                      <AlertCircle size={14} />
                      {errors.password.message}
                    </p>
                  )}
                </div>
              )}
            />

            {/* Forgot Password Link */}
            <div style={{ textAlign: "right" }}>
              <Link
                href="#"
                style={{
                  fontSize: "12px",
                  color: "rgba(99, 102, 241, 0.7)",
                  textDecoration: "none",
                  fontWeight: 600,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "#818cf8")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "rgba(99, 102, 241, 0.7)")
                }
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                width: "100%",
                height: "50px",
                marginTop: "24px",
                background: isSubmitting
                  ? "rgba(99, 102, 241, 0.4)"
                  : "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
                border: "none",
                borderRadius: "12px",
                color: "white",
                fontWeight: 700,
                fontSize: "14px",
                cursor: isSubmitting ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                letterSpacing: "0.01em",
                boxShadow: isSubmitting
                  ? "none"
                  : "0 12px 30px rgba(99, 102, 241, 0.35)",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                if (!isSubmitting) {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 16px 40px rgba(99, 102, 241, 0.45)";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 12px 30px rgba(99, 102, 241, 0.35)";
              }}
            >
              {isSubmitting ? <Spinner size={16} /> : <LogIn size={16} />}
              Sign In
            </button>

            {/* Divider */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                margin: "20px 0",
              }}
            >
              <div
                style={{
                  flex: 1,
                  height: "1px",
                  background: "rgba(255, 255, 255, 0.1)",
                }}
              />
              <span
                style={{
                  fontSize: "12px",
                  color: "rgba(255, 255, 255, 0.3)",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                New User?
              </span>
              <div
                style={{
                  flex: 1,
                  height: "1px",
                  background: "rgba(255, 255, 255, 0.1)",
                }}
              />
            </div>

            {/* Register Link */}
            <Link
              href="/register"
              style={{
                width: "100%",
                height: "48px",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "12px",
                textDecoration: "none",
                color: "rgba(255, 255, 255, 0.4)",
                fontWeight: 600,
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                background: "rgba(255, 255, 255, 0.02)",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.15)";
                e.currentTarget.style.color = "rgba(255, 255, 255, 0.6)";
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
                e.currentTarget.style.color = "rgba(255, 255, 255, 0.4)";
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.02)";
              }}
            >
              Create Account
              <ArrowRight size={14} />
            </Link>
          </form>

          {/* Footer */}
          <p
            style={{
              marginTop: "24px",
              textAlign: "center",
              fontSize: "11px",
              color: "rgba(255, 255, 255, 0.2)",
              lineHeight: 1.6,
            }}
          >
            By signing in you agree to our{" "}
            <Link
              href="#"
              style={{
                color: "rgba(255, 255, 255, 0.3)",
                textDecoration: "underline",
              }}
            >
              Terms
            </Link>{" "}
            &{" "}
            <Link
              href="#"
              style={{
                color: "rgba(255, 255, 255, 0.3)",
                textDecoration: "underline",
              }}
            >
              Privacy
            </Link>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-40px);
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.5;
            r: 18px;
          }
          50% {
            opacity: 0.8;
            r: 20px;
          }
        }

        @keyframes blink {
          0%, 3%, 8%, 11%, 100% {
            opacity: 0;
          }
          1%, 9% {
            opacity: 1;
          }
        }

        @keyframes wiggle {
          0%, 100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(-2deg);
          }
          75% {
            transform: rotate(2deg);
          }
        }

        @keyframes tongueWiggle {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(3px);
          }
        }

        @keyframes mouthPulse {
          0%, 100% {
            r: 12px;
          }
          50% {
            r: 13px;
          }
        }

        @keyframes float-particle {
          0% {
            opacity: 1;
            transform: translate(0, 0);
          }
          100% {
            opacity: 0;
            transform: translate(var(--tx), var(--ty));
          }
        }
      `}</style>
    </div>
  );
}