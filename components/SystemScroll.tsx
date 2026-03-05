"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, useMotionValueEvent } from "framer-motion";
import TypewriterText from "./TypewriterText";

const FRAME_COUNT = 150;

export default function SystemScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [loadProgress, setLoadProgress] = useState(0);
    const [scrollFraction, setScrollFraction] = useState(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        setScrollFraction(latest);
    });

    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);
    const opacity0 = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

    useEffect(() => {
        // Load frames
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            let loadedCount = 0;
            setLoadProgress(0);

            for (let i = 1; i <= FRAME_COUNT; i++) {
                const img = new Image();
                const num = i.toString().padStart(3, "0");
                img.src = `/frames/frame-${num}.jpg`;

                await new Promise<void>((resolve) => {
                    img.onload = () => {
                        loadedImages.push(img);
                        loadedCount++;

                        // Extract color from first frame to match background
                        if (i === 1) {
                            const tempCanvas = document.createElement("canvas");
                            tempCanvas.width = 1;
                            tempCanvas.height = 1;
                            const ctx = tempCanvas.getContext("2d");
                            if (ctx) {
                                ctx.drawImage(img, 0, 0, 1, 1);
                                const data = ctx.getImageData(0, 0, 1, 1).data;
                                const r = data[0], g = data[1], b = data[2];
                                const rgb = `rgb(${r}, ${g}, ${b})`;
                                document.body.style.backgroundColor = rgb;
                            }
                        }

                        setLoadProgress(Math.round((loadedCount / FRAME_COUNT) * 100));
                        if (loadedCount === FRAME_COUNT) {
                            setImages(loadedImages);
                            setIsLoaded(true);
                        }
                        resolve();
                    };
                    img.onerror = () => {
                        console.error(`Failed to load frame ${num}`);
                        resolve(); // prevent hanging
                    }
                });
            }
        };

        loadImages();
    }, []);

    useEffect(() => {
        if (!isLoaded || images.length === 0 || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d", { alpha: false });
        if (!ctx) return;

        let animationFrameId: number;

        const render = (index: number) => {
            const img = images[Math.floor(index)];
            if (!img) return;

            // Ensure canvas matches window resolution, accounting for High-DPI/Retina displays
            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;

            // Draw aspect fill (object-fit: cover equivalent)
            const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
            const x = (canvas.width / 2) - (img.width / 2) * scale;
            const y = (canvas.height / 2) - (img.height / 2) * scale;

            ctx.fillStyle = "black";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
        };

        // Initial render
        render(0);

        const unsubscribe = frameIndex.on("change", (latest) => {
            if (animationFrameId) cancelAnimationFrame(animationFrameId);
            animationFrameId = requestAnimationFrame(() => render(latest));
        });

        const handleResize = () => {
            if (animationFrameId) cancelAnimationFrame(animationFrameId);
            animationFrameId = requestAnimationFrame(() => render(frameIndex.get()));
        }
        window.addEventListener("resize", handleResize);

        return () => {
            unsubscribe();
            window.removeEventListener("resize", handleResize);
            if (animationFrameId) cancelAnimationFrame(animationFrameId);
        };
    }, [isLoaded, images, frameIndex]);

    return (
        <div ref={containerRef} className="relative w-full h-[500vh] bg-black">
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
                <canvas
                    ref={canvasRef}
                    className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                    style={{ objectFit: "cover" }}
                />

                {!isLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black z-50 gap-6">
                        <div className="text-cyan-400 font-syncopate uppercase tracking-widest text-sm glitch-text" data-text="SYSTEM INITIALIZING...">
                            SYSTEM INITIALIZING...
                        </div>
                        <div className="w-64 flex flex-col items-center gap-2">
                            <div className="w-full h-[2px] bg-cyan-900/50 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-cyan-400 transition-all duration-150 ease-out"
                                    style={{ width: `${loadProgress}%` }}
                                />
                            </div>
                            <span className="text-cyan-400/70 font-inter text-xs tracking-[0.3em]">
                                {loadProgress}%
                            </span>
                        </div>
                    </div>
                )}

                {/* Overlay gradient for better text legibility */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80 pointer-events-none z-10" />

                {/* Typewriter Text Console Layer */}
                <div className="absolute bottom-28 left-0 right-0 flex justify-center z-20 pointer-events-none">
                    <motion.div
                        className="bg-black/60 border border-cyan-500/30 p-4 rounded-sm backdrop-blur-sm min-w-[300px] text-center"
                        style={{
                            opacity: useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0])
                        }}
                    >
                        <TypewriterText
                            text={
                                scrollFraction < 0.35 ? "WELCOME\nENTER THE SYSTEM" :
                                    scrollFraction < 0.70 ? "SYSTEM INITIALIZING\nACTIVATING NETWORK" :
                                        "CORE ONLINE\nEXPLORE MY WORK"
                            }
                            speed={35}
                            className="text-cyan-400 font-inter uppercase tracking-[0.2em] text-sm md:text-base leading-relaxed glitch-text"
                        />
                    </motion.div>
                </div>

                {/* Scroll Down Indicator */}
                <motion.div
                    className="absolute bottom-10 flex flex-col items-center justify-center pointer-events-none z-20"
                    style={{ opacity: opacity0 }}
                >
                    <p className="text-white/50 font-inter uppercase tracking-[0.2em] text-xs mb-4">
                        SCROLL TO EXPLORE
                    </p>
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                        className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
                    >
                        <motion.div
                            className="w-1 h-2 bg-cyan-400 rounded-full mt-2"
                        />
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}
