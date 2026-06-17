/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from "react";
import { Sparkles, Compass } from "lucide-react";

interface OverlayContainerProps {
  campaignType: "back_to_school" | "summer_playhouse" | "mystery_gift";
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotSpeed: number;
  color: string;
  type: "pencil" | "airplane" | "bubble" | "beachball" | "confetti" | "star";
}

export const OverlayContainer: React.FC<OverlayContainerProps> = ({ campaignType }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    
    const handleResize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      canvas.width = rect?.width || 380;
      canvas.height = rect?.height || 700;
    };
    
    handleResize();
    window.addEventListener("resize", handleResize);

    // Initialize campaign-specific particle presets
    const createParticle = (initTop = false): Particle => {
      const w = canvas.width;
      const h = canvas.height;
      const x = Math.random() * w;
      const y = initTop ? -20 : Math.random() * h;
      
      let type: Particle["type"] = "confetti";
      let color = "#ef4444";
      let size = Math.random() * 8 + 4;
      let speedY = Math.random() * 1.5 + 0.8;
      let speedX = (Math.random() - 0.5) * 0.6;
      let rotation = Math.random() * Math.PI * 2;
      let rotSpeed = (Math.random() - 0.5) * 0.03;

      if (campaignType === "back_to_school") {
        type = Math.random() > 0.5 ? "pencil" : "airplane";
        color = type === "pencil" ? "#F59E0B" : "#3B82F6"; // High contrast yellow & primary blue
        size = type === "pencil" ? 14 : 18;
        speedY = Math.random() * 1.0 + 0.7; // Gentle falling speed
      } else if (campaignType === "summer_playhouse") {
        type = Math.random() > 0.1 ? "bubble" : "beachball";
        color = type === "bubble" ? `rgba(6, 182, 212, ${Math.random() * 0.4 + 0.2})` : "#FF5A5F";
        size = type === "bubble" ? Math.random() * 10 + 6 : 22;
        speedY = -(Math.random() * 0.8 + 0.4); // Bubbles float upwards!
        speedX = (Math.random() - 0.5) * 0.4;
      } else if (campaignType === "mystery_gift") {
        type = Math.random() > 0.4 ? "confetti" : "star";
        const colors = ["#DC2626", "#FBBF24", "#F43F5E", "#E11D48", "#10B981"];
        color = colors[Math.floor(Math.random() * colors.length)];
        size = Math.random() * 6 + 4;
        speedY = Math.random() * 2.2 + 1.2; // Quick falling festival confetti
      }

      return { x, y, size, speedY, speedX, rotation, rotSpeed, color, type };
    };

    // Pre-populate particles in viewport
    const particleCount = campaignType === "mystery_gift" ? 60 : 25;
    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle(false));
    }

    // Animation Render Loop
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;

      particles.forEach((p, idx) => {
        // Update physics
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotSpeed;

        // Reset boundaries depending on falling vs floating directions
        if (campaignType === "summer_playhouse") {
          // Bubbles float UP, reset when reaching the top
          if (p.y < -30 || p.x < -20 || p.x > w + 20) {
            particles[idx] = createParticle(true);
            particles[idx].y = h + 20; // Start at the bottom
          }
        } else {
          // Pencils & Confetti fall DOWN
          if (p.y > h + 30 || p.x < -20 || p.x > w + 20) {
            particles[idx] = createParticle(true);
          }
        }

        // Draw particle based on type
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.type === "pencil") {
          // Tiny falling yellow pencils
          ctx.fillStyle = "#EAB308"; // Wood yellow
          ctx.fillRect(-p.size / 2, -p.size * 0.8, p.size, p.size * 1.6);
          // Pencil lead tip
          ctx.fillStyle = "#1E293B"; // Dark graphite
          ctx.beginPath();
          ctx.moveTo(-p.size / 2, -p.size * 0.8);
          ctx.lineTo(p.size / 2, -p.size * 0.8);
          ctx.lineTo(0, -p.size * 1.3);
          ctx.closePath();
          ctx.fill();
        } else if (p.type === "airplane") {
          // Cute folded blue paper airplanes
          ctx.strokeStyle = "#2563EB";
          ctx.lineWidth = 1.5;
          ctx.fillStyle = "rgba(147, 197, 253, 0.4)";
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 0.8);
          ctx.lineTo(p.size * 0.6, p.size * 0.6);
          ctx.lineTo(0, p.size * 0.2);
          ctx.lineTo(-p.size * 0.6, p.size * 0.6);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (p.type === "bubble") {
          // Bubbles with glossy glare
          ctx.strokeStyle = "rgba(6, 182, 212, 0.4)";
          ctx.lineWidth = 1;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          // Mini flare
          ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
          ctx.beginPath();
          ctx.arc(-p.size * 0.35, -p.size * 0.35, p.size * 0.18, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === "beachball") {
          // Striped beach balls
          ctx.fillStyle = "#FFDD53"; 
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#FFFFFF";
          ctx.lineWidth = 2;
          ctx.stroke();
          // Red stripes
          ctx.fillStyle = "#FF5A5F";
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, p.size, Math.PI * 0.2, Math.PI * 0.6);
          ctx.closePath();
          ctx.fill();
          // Blue stripes
          ctx.fillStyle = "#00A699";
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, p.size, Math.PI * 1.1, Math.PI * 1.4);
          ctx.closePath();
          ctx.fill();
        } else if (p.type === "confetti") {
          // Confetti rectangles
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size / 1.5);
        } else if (p.type === "star") {
          // Golden sparkle stars
          ctx.fillStyle = "#FBBF24";
          ctx.beginPath();
          const spikes = 5;
          const outerRadius = p.size;
          const innerRadius = p.size / 2;
          let rot = (Math.PI / 2) * 3;
          let cx = 0, cy = 0;
          const step = Math.PI / spikes;

          for (let i = 0; i < spikes; i++) {
            cx = Math.cos(rot) * outerRadius;
            cy = Math.sin(rot) * outerRadius;
            ctx.lineTo(cx, cy);
            rot += step;

            cx = Math.cos(rot) * innerRadius;
            cy = Math.sin(rot) * innerRadius;
            ctx.lineTo(cx, cy);
            rot += step;
          }
          ctx.closePath();
          ctx.fill();
        }

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [campaignType]);

  // Decoded campaign details panel inside overlay container
  const getBannerText = () => {
    switch (campaignType) {
      case "back_to_school":
        return {
          title: "Back to School! 🎒",
          pill: "Yellow/Blue Accent Skin Active",
          desc: "Live Lottie Paper Airplanes & falling yellow graphite pencils active."
        };
      case "summer_playhouse":
        return {
          title: "Summer Playhouse! 🐬",
          pill: "Sky Water Aqua Skin Active",
          desc: "Floating water bubbles rising upwards under screen boundaries safely."
        };
      case "mystery_gift":
        return {
          title: "Mystery Gift Carnival! 🎁",
          pill: "Carnival Crimson Active",
          desc: "Overlapping bursting confetti stars executing on pointer-events layers."
        };
    }
  };

  const banner = getBannerText();

  return (
    <div className="absolute inset-0 pointer-events-none z-10 select-none flex flex-col justify-between overflow-hidden">
      {/* Absolute canvas context rendering the rich interactive effects */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none w-full h-full" />
      
      {/* Interactive Micro Campaign Overlay Banner */}
      <div className="absolute top-16 left-4 right-4 bg-gray-900/90 text-white p-3 rounded-2xl border border-gray-100/10 pointer-events-auto backdrop-blur-md flex items-center justify-between gap-3 shadow-md animate-fade-in">
        <div className="flex items-center gap-2.5">
          <div 
            className={`w-8 h-8 rounded-xl flex items-center justify-center ${
              campaignType === "mystery_gift" ? "bg-rose-600 animate-bounce" : "bg-sky-600"
            }`}
          >
            {campaignType === "mystery_gift" ? (
              <span className="text-sm">🎁</span>
            ) : campaignType === "back_to_school" ? (
              <span className="text-sm">🎒</span>
            ) : (
              <span className="text-sm">🐬</span>
            )}
          </div>
          <div>
            <h5 className="text-[11px] font-black tracking-wide uppercase text-yellow-400">Campaign Active</h5>
            <h4 className="text-xs font-black">{banner.title}</h4>
          </div>
        </div>

        <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-mono font-bold text-white/90 shrink-0">
          Pointer-Events: None Layer
        </span>
      </div>
    </div>
  );
};
