import { motion } from "framer-motion";

interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = "", size = 32 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block align-middle ${className}`}
    >
      <defs>
        <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff7c4d" />
          <stop offset="100%" stopColor="#ff4d4d" />
        </linearGradient>
      </defs>
      
      {/* Outer concentric ripple 3 with slow rotation */}
      <motion.circle
        cx="100"
        cy="100"
        r="85"
        stroke="url(#logoGrad)"
        strokeWidth="3"
        strokeDasharray="8 8"
        opacity="0.35"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "center" }}
      />

      {/* Middle concentric ripple 2 with subtle breathing scale */}
      <motion.circle
        cx="100"
        cy="100"
        r="62"
        stroke="url(#logoGrad)"
        strokeWidth="5"
        opacity="0.6"
        animate={{ scale: [0.96, 1.04, 0.96] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "center" }}
      />

      {/* Inner concentric ripple 1 */}
      <circle
        cx="100"
        cy="100"
        r="42"
        stroke="url(#logoGrad)"
        strokeWidth="7"
        opacity="0.8"
      />

      {/* Central heart/droplet care mark */}
      <path
        d="M100 135C100 135 125 110 125 90C125 76.1929 113.807 65 100 78.5C86.1929 65 75 76.1929 75 90C75 110 100 135 100 135Z"
        fill="url(#logoGrad)"
      />
    </svg>
  );
}
