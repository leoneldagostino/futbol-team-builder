"use client";
import { useEffect, useRef } from "react";

export default function FootballFieldLines() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    // Fondo
    ctx.fillStyle = "#15803d"; // Verde
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "#ffffff"; // Blanco
    ctx.lineWidth = 4;

    // Bordes
    ctx.strokeRect(0, 0, width, height);

    // Línea central
    ctx.beginPath();
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.stroke();

    // Círculo central
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, 50, 0, Math.PI * 2);
    ctx.stroke();

    // Área chica izquierda
    ctx.strokeRect(0, height / 4, 80, height / 2);

    // Área chica derecha
    ctx.strokeRect(width - 80, height / 4, 80, height / 2);
  }, []);

  return <canvas ref={canvasRef} width={800} height={500} className="rounded-lg" />;
}