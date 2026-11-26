'use client';

import React, { useEffect, useRef } from 'react';
import { DotLottie } from '@lottiefiles/dotlottie-web';

let wasmConfigured = false;

interface DotLottieCanvasProps {
  src: string;
  className?: string;
  autoplay?: boolean;
  loop?: boolean;
  playing?: boolean;
  onComplete?: () => void;
  onReady?: (instance: DotLottie) => void;
  width?: number;
  height?: number;
}

export default function DotLottieCanvas({
  src,
  className = '',
  autoplay = true,
  loop = true,
  playing,
  onComplete,
  onReady,
  width,
  height,
}: DotLottieCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const playerRef = useRef<DotLottie | null>(null);
  const onCompleteRef = useRef(onComplete);
  const onReadyRef = useRef(onReady);

  onCompleteRef.current = onComplete;
  onReadyRef.current = onReady;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (!wasmConfigured && typeof window !== 'undefined') {
      DotLottie.setWasmUrl('/wasm/dotlottie-player.wasm');
      wasmConfigured = true;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const player = new DotLottie({
      canvas,
      src,
      autoplay: prefersReducedMotion ? false : autoplay,
      loop: prefersReducedMotion ? false : loop,
      renderConfig: {
        autoResize: true,
        freezeOnOffscreen: true,
      },
    });

    playerRef.current = player;

    const handleLoad = () => {
      if (prefersReducedMotion) {
        player.setFrame(Math.floor(player.totalFrames * 0.5));
      }
      onReadyRef.current?.(player);
    };

    const handleComplete = () => {
      onCompleteRef.current?.();
    };

    player.addEventListener('load', handleLoad);
    player.addEventListener('complete', handleComplete);

    return () => {
      player.removeEventListener('load', handleLoad);
      player.removeEventListener('complete', handleComplete);
      player.destroy();
      playerRef.current = null;
    };
  }, [src, autoplay, loop]);

  useEffect(() => {
    const player = playerRef.current;
    if (!player || playing === undefined) return;
    if (playing) {
      player.setFrame(0);
      player.play();
    } else {
      player.pause();
    }
  }, [playing]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className={className}
      aria-hidden="true"
    />
  );
}
