"use client";
import React, { useState } from "react";
import { Home2, Buildings2, Devices, Setting2 } from "iconsax-reactjs";
import { motion } from "framer-motion";

export default function NavigationBottom() {
  const [active, setActive] = useState("home");

  const items = [
    { id: "home", label: "Home", icon: Home2 },
    { id: "rooms", label: "Rooms", icon: Buildings2 },
    { id: "device", label: "Device", icon: Devices },
    { id: "setting", label: "Setting", icon: Setting2 },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-sm px-3">
      <div className="bg-neutral-700/90 backdrop-blur-xl rounded-2xl flex justify-between p-2 shadow-lg">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;

          return (
            <motion.button
              key={item.id}
              onClick={() => setActive(item.id)}
              whileTap={{ scale: 0.9 }}
              className="relative flex flex-col items-center justify-center w-full py-2 rounded-xl"
            >
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 bg-neutral-600 rounded-xl"
                />
              )}

              <div className="relative z-10 flex flex-col items-center gap-1">
                <Icon
                  size={22}
                  variant={isActive ? "Bold" : "Linear"}
                  color={isActive ? "#ffffff" : "#9ca3af"}
                />
                <span
                  className={`text-xs transition-colors ${
                    isActive ? "text-white" : "text-gray-400"
                  }`}
                >
                  {item.label}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
