import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './BlackHoleTransition.css';

interface BlackHoleTransitionProps {
  active: boolean;
  onSingularity: () => void;
  onComplete: () => void;
}

interface VacuumStar {
  x: number;
  y: number;
  r: number;
  angle: number;
  speed: number;
  size: number;
  prevX: number;
  prevY: number;
  alpha: number;
}

export const BlackHoleTransition: React.FC<BlackHoleTransitionProps> = ({
  active,
  onSingularity,
  onComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    const overlay = overlayRef.current;
    const siteWrapper = document.querySelector('.site-content-wrapper') as HTMLElement | null;
    if (!canvas || !overlay) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const cx = width / 2;
    const cy = height / 2;
    const maxRadius = Math.hypot(width, height) / 2 + 50;

    // Timeline state
    const state = {
      // 1. Ponto de luz inicial
      lightPointRadius: 0,
      lightPointGlow: 0,

      // 2. Vácuo / Buraco negro central
      vacuumRadius: 0,
      vacuumRimAlpha: 0,
      rotation: 0,

      // 3. Sucção das estrelas
      suctionSpeed: 1,
      mode: 'suck' as 'suck' | 'release',

      // 4. Pulso de reabertura
      pulseRadius: 0,
      pulseAlpha: 0,
      whiteFlash: 0,
    };

    // Estrelas brancas puxadas para o vácuo (estritamente preto e branco)
    const starCount = width < 768 ? 90 : 160;
    const stars: VacuumStar[] = [];
    for (let i = 0; i < starCount; i++) {
      const r = Math.random() * (maxRadius - 30) + 30;
      const angle = Math.random() * Math.PI * 2;
      stars.push({
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r,
        r,
        angle,
        speed: Math.random() * 0.9 + 0.6,
        size: Math.random() * 1.5 + 0.6,
        prevX: cx + Math.cos(angle) * r,
        prevY: cy + Math.sin(angle) * r,
        alpha: Math.random() * 0.7 + 0.3,
      });
    }

    let animationId: number;

    const render = () => {
      // Limpeza suave com rastro preto
      ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
      ctx.fillRect(0, 0, width, height);

      state.rotation += 0.05 * state.suctionSpeed;

      // 1. Ponto de luz central inicial
      if (state.lightPointRadius > 0.5) {
        ctx.save();
        ctx.translate(cx, cy);

        // Halo de luz branca
        const glowGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, state.lightPointRadius * 4.5);
        glowGrad.addColorStop(0, `rgba(255, 255, 255, ${state.lightPointGlow})`);
        glowGrad.addColorStop(0.35, `rgba(255, 255, 255, ${state.lightPointGlow * 0.5})`);
        glowGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(0, 0, state.lightPointRadius * 4.5, 0, Math.PI * 2);
        ctx.fill();

        // Núcleo brilhante
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, state.lightPointRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      // 2. Vácuo (Buraco negro central com anel branco puro)
      if (state.vacuumRadius > 1) {
        ctx.save();
        ctx.translate(cx, cy);

        // Anel de distorção gravitacional (branco e translúcido)
        if (state.vacuumRimAlpha > 0.01) {
          ctx.save();
          ctx.rotate(state.rotation * 0.5);
          ctx.scale(1, 0.4);

          const rimGrad = ctx.createRadialGradient(
            0,
            0,
            state.vacuumRadius * 0.95,
            0,
            0,
            state.vacuumRadius * 1.8
          );
          rimGrad.addColorStop(0, `rgba(255, 255, 255, ${state.vacuumRimAlpha})`);
          rimGrad.addColorStop(0.5, `rgba(255, 255, 255, ${state.vacuumRimAlpha * 0.35})`);
          rimGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

          ctx.fillStyle = rimGrad;
          ctx.beginPath();
          ctx.arc(0, 0, state.vacuumRadius * 1.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Vácuo absoluto: núcleo 100% preto
        ctx.beginPath();
        ctx.arc(0, 0, state.vacuumRadius, 0, Math.PI * 2);
        ctx.fillStyle = '#000000';
        ctx.fill();

        // Borda fina de luz branca do horizonte de eventos
        ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(1, state.vacuumRimAlpha * 1.2)})`;
        ctx.lineWidth = Math.max(1, state.vacuumRadius * 0.04);
        ctx.stroke();

        ctx.restore();
      }

      // 3. Estrelas brancas espiralando para o vácuo / sendo liberadas
      stars.forEach((star) => {
        star.prevX = star.x;
        star.prevY = star.y;

        if (state.mode === 'suck') {
          // Sucção gravitacional para o centro
          const pull = (160 + 2000 / (star.r + 20)) * 0.016 * state.suctionSpeed;
          star.r -= pull * star.speed;
          star.angle += (100 / (star.r + 20)) * 0.02 * state.suctionSpeed;

          // Se chegou ao núcleo, reinicia na borda externa durante a sucção
          if (star.r <= Math.max(8, state.vacuumRadius * 0.75)) {
            star.r = maxRadius + Math.random() * 60;
            star.angle = Math.random() * Math.PI * 2;
          }
        } else {
          // Expansão de volta
          const push = (350 + star.r * 2) * 0.016 * state.suctionSpeed;
          star.r += push * star.speed;
          star.angle += (60 / (star.r + 20)) * 0.01;
        }

        star.x = cx + Math.cos(star.angle) * star.r;
        star.y = cy + Math.sin(star.angle) * star.r;

        // Desenhar rastro de luz branca
        ctx.beginPath();
        ctx.moveTo(star.prevX, star.prevY);
        ctx.lineTo(star.x, star.y);
        ctx.strokeStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.lineWidth = star.size;
        ctx.lineCap = 'round';
        ctx.stroke();
      });

      // 4. Pulso de reabertura (onda de luz branca)
      if (state.pulseRadius > 0 && state.pulseAlpha > 0.01) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, state.pulseRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${state.pulseAlpha})`;
        ctx.lineWidth = Math.max(1.5, 14 * (1 - state.pulseRadius / maxRadius));
        ctx.stroke();
        ctx.restore();
      }

      // 5. Flash branco suave no momento da transição
      if (state.whiteFlash > 0.01) {
        ctx.fillStyle = `rgba(255, 255, 255, ${state.whiteFlash})`;
        ctx.fillRect(0, 0, width, height);
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    // GSAP Master Timeline — Sequência exata pedida:
    // 1. Ponto de luz no centro
    // 2. Vácuo se abre e suga todo o site
    // 3. Singularidade (muda idioma, volta ao topo)
    // 4. Site sai do centro com o novo idioma
    const tl = gsap.timeline({
      onComplete: () => {
        cancelAnimationFrame(animationId);
        onComplete();
      },
    });

    const targetHoleRadius = Math.min(width, height) * 0.12 + 25;

    // --- ETAPA 1: Ponto de luz no centro (0.0s -> 0.3s) ---
    tl.to(overlay, { opacity: 1, duration: 0.15, ease: 'power2.out' }, 0);

    tl.to(
      state,
      {
        lightPointRadius: 8,
        lightPointGlow: 1,
        duration: 0.3,
        ease: 'power2.out',
      },
      0
    );

    // --- ETAPA 2: O ponto vira vácuo e suga o site para dentro (0.3s -> 0.85s) ---
    // O ponto de luz colapsa e abre o vácuo central
    tl.to(
      state,
      {
        lightPointRadius: 0,
        lightPointGlow: 0,
        vacuumRadius: targetHoleRadius,
        vacuumRimAlpha: 0.85,
        suctionSpeed: 4,
        duration: 0.55,
        ease: 'power3.in',
      },
      0.3
    );

    // O site inteiro é sugado para dentro do ponto central (do centro do viewport)
    if (siteWrapper) {
      const currentCenterY = window.scrollY + window.innerHeight / 2;
      tl.to(
        siteWrapper,
        {
          scale: 0.001,
          opacity: 0,
          filter: 'blur(10px) brightness(1.4)',
          transformOrigin: `50% ${currentCenterY}px`,
          duration: 0.55,
          ease: 'power3.in',
        },
        0.3
      );
    }

    // --- ETAPA 3: Singularidade (0.85s) — Troca de idioma e retorno ao topo ---
    tl.call(() => {
      state.mode = 'release';
      state.suctionSpeed = 5;
      onSingularity();
    }, undefined, 0.85);

    // Pequeno pulso de luz de libertação
    tl.to(
      state,
      {
        vacuumRadius: 0,
        vacuumRimAlpha: 0,
        whiteFlash: 0.35,
        lightPointRadius: 14,
        lightPointGlow: 1,
        duration: 0.08,
        ease: 'power4.in',
      },
      0.85
    );

    tl.to(
      state,
      {
        whiteFlash: 0,
        lightPointRadius: 0,
        lightPointGlow: 0,
        pulseRadius: maxRadius,
        pulseAlpha: 0.7,
        duration: 0.45,
        ease: 'power2.out',
      },
      0.93
    );

    tl.to(
      state,
      {
        pulseAlpha: 0,
        duration: 0.25,
        ease: 'power1.out',
      },
      1.1
    );

    // --- ETAPA 4: Retirar o site do centro para frente (zoom frontal puro, sem rotação) ---
    if (siteWrapper) {
      tl.fromTo(
        siteWrapper,
        {
          scale: 0.02,
          opacity: 0,
          filter: 'blur(12px) brightness(1.5)',
          transformOrigin: '50% 50vh',
        },
        {
          scale: 1,
          opacity: 1,
          filter: 'blur(0px) brightness(1)',
          duration: 0.62,
          ease: 'power2.out',
          clearProps: 'all',
        },
        0.93
      );
    }

    // Finalizar overlay
    tl.to(
      overlay,
      {
        opacity: 0,
        duration: 0.2,
        ease: 'power2.out',
      },
      1.35
    );

    return () => {
      tl.kill();
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [active, onSingularity, onComplete]);

  if (!active) return null;

  return (
    <div ref={overlayRef} className="blackhole-overlay" aria-hidden="true">
      <canvas ref={canvasRef} className="blackhole-canvas" />
    </div>
  );
};
