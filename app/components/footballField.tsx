/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useRef } from "react";
import Player from "./player";
import html2canvas from "html2canvas";

export default function FootballField({ team1, team2 }: any) {
  const fieldRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!fieldRef.current) return;
  
    try {
      // Asegúrate de que las imágenes de fondo estén cargadas
      const fieldElement = fieldRef.current;
      const images = fieldElement.querySelectorAll("img");
      await Promise.all(
        Array.from(images).map(
          (img) =>
            new Promise((resolve, reject) => {
              if (img.complete) {
                resolve(true);
              } else {
                img.onload = () => resolve(true);
                img.onerror = () => reject(new Error("Error al cargar la imagen"));
              }
            })
        )
      );
  
      // Capturar el canvas
      const canvas = await html2canvas(fieldElement, {
        useCORS: true, // Permite cargar imágenes externas si es necesario
      });
  
      // Descargar la imagen
      const link = document.createElement("a");
      link.download = "equipos.png";
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
      console.error("Error al generar la imagen:", error);
      alert("Ocurrió un error al generar la imagen. Revisa la consola para más detalles.");
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div
        ref={fieldRef}
        className="relative w-[1000px] h-full rounded-lg overflow-hidden"
        style={{
          backgroundColor: "hsl(141, 53%, 40%)", // VERDE EN HSL (equivalente a #16a34a)
          backgroundImage: "url('/field.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative w-[1000px] h-[500px]  rounded-lg overflow-hidden">
{/* Líneas */}
<div className="absolute top-0 left-0 w-full h-full border-4 border-white"></div>
{/* Círculo central */}
<div className="absolute top-1/2 left-1/2 w-24 h-24 border-4 border-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
{/* Línea central */}
<div className="absolute top-0 left-1/2 w-0.5 h-full bg-white -translate-x-1/2"></div>
{/* Área de arco izquierda */}
<div className="absolute top-1/4 left-0 w-24 h-1/2 border-4 border-white border-l-0"></div>
{/* Área de arco derecha */}
<div className="absolute top-1/4 right-0 w-24 h-1/2 border-4 border-white border-r-0"></div>
        {team1.map((p: string, idx: number) => (
          <Player key={idx} name={p} color="#e11d48" />
        ))}
        {team2.map((p: string, idx: number) => (
          <Player key={idx} name={p} color="#2563eb" />
        ))}
</div>

      </div>
      <button
        onClick={handleDownload}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
      >
        Descargar Imagen
      </button>
    </div>
  );
}
