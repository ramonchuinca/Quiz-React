import { useEffect, useRef } from "react";

const CHARS = "アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789<>{}[]=;/&#";
const SIZE = 16;

// Chuva de caracteres estilo Matrix, desenhada em canvas atrás de tudo
const MatrixRain = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let drops = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drops = Array.from({ length: Math.ceil(canvas.width / SIZE) }, () =>
        Math.floor((Math.random() * canvas.height) / SIZE)
      );
    };

    const draw = () => {
      ctx.fillStyle = "rgba(15, 11, 26, 0.08)"; // apaga devagar e deixa o rastro
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${SIZE}px monospace`;

      drops.forEach((y, i) => {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)];
        ctx.fillStyle = "#f5d0fe"; // ponta clara
        ctx.fillText(char, i * SIZE, y * SIZE);
        ctx.fillStyle = "rgba(190, 100, 240, 0.9)"; // letra anterior, roxa
        ctx.fillText(char, i * SIZE, (y - 1) * SIZE);

        if (y * SIZE > canvas.height && Math.random() > 0.975) drops[i] = 0;
        else drops[i] = y + 1;
      });
    };

    resize();
    window.addEventListener("resize", resize);

    // quem pede menos movimento vê o fundo parado
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = reduce ? null : setInterval(draw, 55);
    if (reduce) for (let i = 0; i < 30; i++) draw();

    return () => {
      clearInterval(timer);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="matrix" aria-hidden="true" />;
};

export default MatrixRain;
