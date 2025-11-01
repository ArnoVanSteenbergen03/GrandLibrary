"use client";

export function ShimmerEffect() {
  const styleTag = `
    @keyframes shimmer {
      0% { background-position: 100% 0; }
      100% { background-position: -100% 0; }
    }
  `;

  if (typeof document !== "undefined") {
    const existingStyle = document.getElementById("shimmer-style");
    if (!existingStyle) {
      const style = document.createElement("style");
      style.id = "shimmer-style";
      style.textContent = styleTag;
      document.head.appendChild(style);
    }
  }

  return null;
}
