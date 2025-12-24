import { motion } from "framer-motion";

interface ToggleButtonProps {
  value: string;
  active: boolean;
  onClick: () => void;
}

export const ToggleButton: React.FC<ToggleButtonProps> = ({
  value,
  active,
  onClick,
}) => (
  <motion.button
    whileTap={{ scale: 0.94 }}
    onClick={onClick}
    className={`py-3 rounded-xl text-sm font-medium transition-all
      ${
        active
          ? "bg-blue-600 text-white shadow-md"
          : "bg-neutral-700 text-gray-300"
      }`}
  >
    {value}
  </motion.button>
);
