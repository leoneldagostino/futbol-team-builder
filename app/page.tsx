"use client";
import { useState } from "react";
import FootballField from "@/app/components/footballField";

export default function HomePage() {
  const [mode, setMode] = useState(5);
  const [team1, setTeam1] = useState<string[]>([]);
  const [team2, setTeam2] = useState<string[]>([]);
  const [isConfigured, setIsConfigured] = useState(false);

  const handleStart = () => {
    setTeam1(Array(mode).fill(""));
    setTeam2(Array(mode).fill(""));
    setIsConfigured(true);
  };

  const handleChange = (
    team: "team1" | "team2",
    idx: number,
    value: string
  ) => {
    if (team === "team1") {
      const newT = [...team1];
      newT[idx] = value;
      setTeam1(newT);
    } else {
      const newT = [...team2];
      newT[idx] = value;
      setTeam2(newT);
    }
  };

  return (
    <main className="flex flex-col items-center p-6">
      <h1 className="text-2xl font-bold mb-4">Armador de Equipos</h1>
      {!isConfigured ? (
        <div className="flex flex-col gap-4">
          <label>
            Modo de juego:
            <select
              className="ml-2 border rounded"
              value={mode}
              onChange={(e) => setMode(Number(e.target.value))}
            >
              <option value={5}>5 vs 5</option>
              <option value={8}>8 vs 8</option>
              <option value={9}>9 vs 9</option>
            </select>
          </label>
          <button
            onClick={handleStart}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Configurar Jugadores
          </button>
        </div>
      ) : (
        <div className="w-full max-w-3xl">
          <h2 className="font-bold">Equipo 1</h2>
          {team1.map((p, idx) => (
            <input
              key={idx}
              className="w-full border rounded my-1 px-2"
              placeholder={`Jugador ${idx + 1}`}
              value={p}
              onChange={(e) => handleChange("team1", idx, e.target.value)}
            />
          ))}
          <h2 className="font-bold mt-4">Equipo 2</h2>
          {team2.map((p, idx) => (
            <input
              key={idx}
              className="w-full border rounded my-1 px-2"
              placeholder={`Jugador ${idx + 1}`}
              value={p}
              onChange={(e) => handleChange("team2", idx, e.target.value)}
            />
          ))}
          <FootballField team1={team1} team2={team2} />
        </div>
      )}
    </main>
  );
}
