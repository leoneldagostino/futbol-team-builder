"use client";
import { useRef } from "react";
import Draggable from "react-draggable";

interface PlayerProps {
  name: string;
  color: string;
}

export default function Player({ name, color }: PlayerProps) {
    const nodeRef = useRef(null);
  return (
    <Draggable nodeRef={nodeRef}>
          <div
        ref={nodeRef}
        className="absolute w-12 h-12 flex items-center justify-center rounded-full text-white text-xs font-bold cursor-pointer shadow-lg"
        style={{ backgroundColor: color }}
      >
        <span className="text-white text-sm text-center px-1">{name}</span>
      </div>
    </Draggable>
  );
}