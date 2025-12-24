"use client";
import { ToggleButton } from "@/components/Ui/Buttons/ToggleButton";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Home() {
  const [motorMode, setMotorMode] = useState("ON");
  const [pumpMode, setPumpMode] = useState("AUTO");
  const [motorSpeed, setMotorSpeed] = useState("LOW");
  const [pumpPower, setPumpPower] = useState("MEDIUM");

  return (
    <div className="w-full min-h-screen p-4 flex flex-col gap-6">
      {/* Status Cards */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-neutral-800 rounded-2xl p-4 text-white flex flex-col items-center gap-2 shadow-lg">
          <span className="text-xs text-gray-400">Cooler Motor</span>
          <span className="text-sm font-semibold text-green-400">
            {motorMode}
          </span>
        </div>
        <div className="bg-neutral-800 rounded-2xl p-4 text-white flex flex-col items-center gap-2 shadow-lg">
          <span className="text-xs text-gray-400">Motor Speed</span>
          <span className="text-sm font-semibold text-yellow-400">
            {motorSpeed}
          </span>
        </div>
        <div className="bg-neutral-800 rounded-2xl p-4 text-white flex flex-col items-center gap-2 shadow-lg">
          <span className="text-xs text-gray-400">Pump Status</span>
          <span className="text-sm font-semibold text-green-400">
            {pumpMode}
          </span>
        </div>
      </div>

      {/* Motor Control */}
      <div className="bg-neutral-800 rounded-2xl p-4 text-white space-y-4 shadow-lg">
        <h2 className="text-base font-semibold">Motor Control</h2>
        <div className="grid grid-cols-3 gap-3">
          {["ON", "OFF", "AUTO"].map((item) => (
            <ToggleButton
              key={item}
              value={item}
              active={motorMode === item}
              onClick={() => setMotorMode(item)}
            />
          ))}
        </div>
      </div>

      {/* Pump Control */}
      <div className="bg-neutral-800 rounded-2xl p-4 text-white space-y-4 shadow-lg">
        <h2 className="text-base font-semibold">Pump Control</h2>
        <div className="grid grid-cols-3 gap-3">
          {["ON", "OFF", "AUTO"].map((item) => (
            <ToggleButton
              key={item}
              value={item}
              active={pumpMode === item}
              onClick={() => setPumpMode(item)}
            />
          ))}
        </div>
      </div>

      {/* Motor Speed */}
      <div className="bg-neutral-800 rounded-2xl p-4 text-white space-y-4 shadow-lg">
        <h2 className="text-base font-semibold">Motor Speed</h2>
        <div className="grid grid-cols-4 gap-3">
          {["LOW", "MEDIUM", "HIGH", "FAST"].map((item) => (
            <ToggleButton
              key={item}
              value={item}
              active={motorSpeed === item}
              onClick={() => setMotorSpeed(item)}
            />
          ))}
        </div>
      </div>

      {/* Pump Power */}
      <div className="bg-neutral-800 rounded-2xl p-4 text-white space-y-4 shadow-lg">
        <h2 className="text-base font-semibold">Pump Power</h2>
        <div className="grid grid-cols-3 gap-3">
          {["LOW", "MEDIUM", "HIGH"].map((item) => (
            <ToggleButton
              key={item}
              value={item}
              active={pumpPower === item}
              onClick={() => setPumpPower(item)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
