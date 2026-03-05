"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface TypewriterTextProps {
    text: string;
    speed?: number;
    className?: string;
}

export default function TypewriterText({ text, speed = 50, className = "" }: TypewriterTextProps) {
    const [displayedText, setDisplayedText] = useState("");
    const [complete, setComplete] = useState(false);

    useEffect(() => {
        setDisplayedText("");
        setComplete(false);

        let currentIdx = 0;
        const interval = setInterval(() => {
            if (currentIdx < text.length) {
                setDisplayedText(text.slice(0, currentIdx + 1));
                currentIdx++;
            } else {
                setComplete(true);
                clearInterval(interval);
            }
        }, speed);

        return () => clearInterval(interval);
    }, [text, speed]);

    return (
        <div className={className}>
            {displayedText.split('\n').map((line, i) => (
                <div key={i} className="min-h-[1.5em]">{line}</div>
            ))}
            {!complete && (
                <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="inline-block w-2 h-4 bg-cyan-400 align-middle ml-1"
                />
            )}
        </div>
    );
}
