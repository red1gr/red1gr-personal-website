import { useEffect } from "react";

export function useTabIcon(url) {
  useEffect(() => {
    if (!url) return;
    let stale = false;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (stale) return;
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 64;
      const ctx = canvas.getContext("2d");
      ctx.arc(32, 32, 32, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(img, 0, 0, 64, 64);
      const link = document.querySelector('link[rel="icon"]');
      link.type = "image/png";
      link.href = canvas.toDataURL();
    };
    img.src = `${url}${url.includes("?") ? "&" : "?"}circle`; // separate cache entry from the non-CORS <img>
    return () => {
      stale = true;
    };
  }, [url]);
}
