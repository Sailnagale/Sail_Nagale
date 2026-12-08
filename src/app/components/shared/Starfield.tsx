"use client";

import { useEffect, useRef } from "react";

interface ShootingStar {
  active: boolean;
  x: number;
  y: number;
  dx: number;
  dy: number;
  length: number;
  speed: number;
  thickness: number;
  glowColor: string;
  nextLaunchTime: number;
}

interface StaticStar {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
  twinkleDirection: number;
  color: string;
}

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    // Static ambient starry sky
    let staticStars: StaticStar[] = [];

    // Independent shooting stars
    const SHOOTING_STARS_POOL_SIZE = 4;
    const shootingStars: ShootingStar[] = [];

    const cyanTones = [
      "rgba(6, 182, 212, 0.9)",
      "rgba(34, 211, 238, 0.95)",
      "rgba(56, 189, 248, 0.9)",
      "rgba(165, 243, 252, 1)",
    ];

    const initShootingStar = (star: ShootingStar, isInitial: boolean = false) => {
      // Direction: strictly top-left to bottom-right (~36deg to ~46deg)
      const angle = (36 + Math.random() * 10) * (Math.PI / 180);
      const speed = 14 + Math.random() * 10; // 14 to 24 px per frame

      star.active = false;
      star.speed = speed;
      star.dx = Math.cos(angle) * speed;
      star.dy = Math.sin(angle) * speed;
      star.length = 110 + Math.random() * 120; // 110px to 230px
      star.thickness = 1.2 + Math.random() * 1.2;
      star.glowColor = cyanTones[Math.floor(Math.random() * cyanTones.length)];

      // Irregular, genuinely random delays for each star
      // Initial stagger so they don't fire simultaneously on load
      const delay = isInitial
        ? 800 + Math.random() * 4500
        : 2200 + Math.random() * 5500;
      star.nextLaunchTime = performance.now() + delay;
    };

    const spawnStar = (star: ShootingStar) => {
      star.active = true;

      // Spawn either along top edge or left edge
      if (Math.random() < 0.65) {
        // From top: x between -100 and width * 0.75, y above screen
        star.x = -80 + Math.random() * (width * 0.8 + 80);
        star.y = -60 - Math.random() * 80;
      } else {
        // From left edge: x to the left, y between -50 and height * 0.5
        star.x = -80 - Math.random() * 60;
        star.y = -40 + Math.random() * (height * 0.5 + 40);
      }
    };

    const initStaticStars = () => {
      staticStars = [];
      const count = Math.floor((width * height) / 9000); // comfortable density
      const starColors = [
        "rgba(255, 255, 255, ",
        "rgba(207, 250, 254, ", // light cyan
        "rgba(224, 231, 255, ", // indigo
        "rgba(243, 232, 255, ", // light purple
      ];

      for (let i = 0; i < count; i++) {
        staticStars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.2 + 0.4,
          alpha: Math.random() * 0.7 + 0.2,
          twinkleSpeed: 0.003 + Math.random() * 0.008,
          twinkleDirection: Math.random() > 0.5 ? 1 : -1,
          color: starColors[Math.floor(Math.random() * starColors.length)],
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initStaticStars();
    };

    // Initialize shooting stars pool
    for (let i = 0; i < SHOOTING_STARS_POOL_SIZE; i++) {
      const star: ShootingStar = {
        active: false,
        x: 0,
        y: 0,
        dx: 0,
        dy: 0,
        length: 0,
        speed: 0,
        thickness: 0,
        glowColor: cyanTones[0],
        nextLaunchTime: 0,
      };
      // Stagger each star's first launch with genuine randomness
      initShootingStar(star, true);
      // Give each a different initial offset
      star.nextLaunchTime += i * 1400;
      shootingStars.push(star);
    }

    window.addEventListener("resize", resize);
    resize();

    // Render loop
    const animate = (currentTime: number) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw static twinkling stars
      for (let i = 0; i < staticStars.length; i++) {
        const star = staticStars[i];
        star.alpha += star.twinkleSpeed * star.twinkleDirection;
        if (star.alpha > 0.9) {
          star.alpha = 0.9;
          star.twinkleDirection = -1;
        } else if (star.alpha < 0.2) {
          star.alpha = 0.2;
          star.twinkleDirection = 1;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${star.color}${star.alpha})`;
        ctx.fill();
      }

      // 2. Update & Draw shooting stars
      for (let i = 0; i < shootingStars.length; i++) {
        const star = shootingStars[i];

        // Check if ready to spawn
        if (!star.active && currentTime >= star.nextLaunchTime) {
          spawnStar(star);
        }

        if (star.active) {
          // Normalize unit vector for length offset
          const lengthX = (star.dx / star.speed) * star.length;
          const lengthY = (star.dy / star.speed) * star.length;

          const tailX = star.x - lengthX;
          const tailY = star.y - lengthY;

          // Gradient: transparent tail -> vibrant cyan -> bright white head
          const gradient = ctx.createLinearGradient(tailX, tailY, star.x, star.y);
          gradient.addColorStop(0, "rgba(6, 182, 212, 0)");
          gradient.addColorStop(0.6, "rgba(34, 211, 238, 0.45)");
          gradient.addColorStop(0.85, star.glowColor);
          gradient.addColorStop(1, "#ffffff");

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(star.x, star.y);
          ctx.lineWidth = star.thickness;
          ctx.lineCap = "round";
          ctx.strokeStyle = gradient;

          // Subtle cyan glow
          ctx.shadowColor = star.glowColor;
          ctx.shadowBlur = 10;
          ctx.stroke();

          // Bright glowing head point
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.thickness * 0.9, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.shadowColor = "#ffffff";
          ctx.shadowBlur = 12;
          ctx.fill();
          ctx.restore();

          // Advance position diagonally
          star.x += star.dx;
          star.y += star.dy;

          // Off-screen check: fully exited beyond right or bottom edge
          if (tailX > width + 50 || tailY > height + 50) {
            initShootingStar(star, false);
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-20"
      style={{
        width: "100vw",
        height: "100vh",
        background: "transparent",
      }}
    />
  );
}
