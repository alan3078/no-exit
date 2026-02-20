"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGame } from "@/lib/zoo/game-context";

const CHAR_SPEED = 35; // ms per character

export default function NarrativePanel() {
  const { state, currentScene, availableChoices, makeChoice, setTyping } =
    useGame();
  const [displayedParagraphs, setDisplayedParagraphs] = useState<string[]>([]);
  const [currentParagraphIndex, setCurrentParagraphIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef(false);

  const narratives = currentScene?.narratives ?? [];

  // Reset when scene changes
  useEffect(() => {
    setDisplayedParagraphs([]);
    setCurrentParagraphIndex(0);
    setCurrentCharIndex(0);
    setIsComplete(false);
    skipRef.current = false;
    setTyping(true);
  }, [state.currentScene, setTyping]);

  // Typing effect
  useEffect(() => {
    if (currentParagraphIndex >= narratives.length) {
      setIsComplete(true);
      setTyping(false);
      return;
    }

    const text = narratives[currentParagraphIndex];

    if (skipRef.current) {
      // Skip mode: show all remaining text at once
      const remaining = narratives.slice(currentParagraphIndex);
      setDisplayedParagraphs((prev) => {
        const base = prev.slice(0, currentParagraphIndex);
        return [...base, ...remaining];
      });
      setCurrentParagraphIndex(narratives.length);
      setCurrentCharIndex(0);
      setIsComplete(true);
      setTyping(false);
      return;
    }

    if (currentCharIndex >= text.length) {
      // Paragraph complete, move to next
      setTimeout(() => {
        setCurrentParagraphIndex((p) => p + 1);
        setCurrentCharIndex(0);
      }, 200);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayedParagraphs((prev) => {
        const copy = [...prev];
        copy[currentParagraphIndex] = text.slice(0, currentCharIndex + 1);
        return copy;
      });
      setCurrentCharIndex((c) => c + 1);
    }, CHAR_SPEED);

    return () => clearTimeout(timer);
  }, [
    currentParagraphIndex,
    currentCharIndex,
    narratives,
    setTyping,
  ]);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [displayedParagraphs, isComplete]);

  const handleSkip = useCallback(() => {
    if (!isComplete) {
      skipRef.current = true;
      const all = narratives.slice(0);
      setDisplayedParagraphs(all);
      setCurrentParagraphIndex(narratives.length);
      setCurrentCharIndex(0);
      setIsComplete(true);
      setTyping(false);
    }
  }, [isComplete, narratives, setTyping]);

  const atmosphereClass = currentScene?.atmosphere ?? "normal";

  // Title screen
  if (state.currentScene === "title") {
    return (
      <div className="flex-1 flex flex-col items-center justify-center relative overflow-hidden pt-14">
        <div
          className={`fog-overlay atmosphere-${atmosphereClass}`}
          aria-hidden
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-center z-10"
        >
          <h1 className="text-4xl md:text-6xl font-narrative text-zoo-text mb-4 tracking-widest">
            ■■市動物園
          </h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            <p className="text-zoo-muted text-lg mb-2">規則怪談</p>
            <p className="text-zoo-muted/60 text-sm mb-12">
              「遵守規則，注意安全」
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
          >
            {availableChoices.map((choice, i) => (
              <button
                key={i}
                onClick={() => makeChoice(choice)}
                className="choice-btn choice-normal px-10 py-3.5 text-lg
                           bg-zoo-panel border border-zoo-border text-zoo-text
                           hover:bg-zoo-accent/20 hover:border-zoo-accent/60
                           transition-all rounded-md"
              >
                {choice.text}
              </button>
            ))}
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col relative overflow-hidden">
      {/* Atmosphere fog overlay */}
      <div
        className={`fog-overlay atmosphere-${atmosphereClass}`}
        aria-hidden
      />

      {/* location bar */}
      <div className="flex items-center justify-between pr-5 pl-28 py-3 border-b border-zoo-border bg-zoo-panel/80 backdrop-blur-sm z-10">
        <div className="flex items-center gap-2">
          <span className="text-lg">
            {currentScene?.locationIcon ??
              "🏛️"}
          </span>
          <span className="text-zoo-text font-sans text-sm">
            {currentScene?.locationName ??
              "未知位置"}
          </span>
        </div>
        {!isComplete && (
          <button
            onClick={handleSkip}
            className="text-zoo-muted text-xs hover:text-zoo-text transition-colors"
          >
            跳過 ▸▸
          </button>
        )}
      </div>

      {/* Narrative text */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-5 md:p-8 z-10 scrollbar-thin"
        onClick={handleSkip}
      >
        <div className="max-w-2xl mx-auto space-y-4">
          <AnimatePresence mode="wait">
            {displayedParagraphs.map((p, i) => (
              <motion.p
                key={`${state.currentScene}-${i}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="font-narrative text-zoo-text/90 leading-relaxed text-base md:text-lg"
              >
                {p}
                {i === currentParagraphIndex &&
                  !isComplete && (
                    <span className="typing-cursor" />
                  )}
              </motion.p>
            ))}
          </AnimatePresence>

          {/* Choices */}
          <AnimatePresence>
            {isComplete && availableChoices.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="pt-6 space-y-3"
              >
                {availableChoices.map((choice, i) => {
                  const styleClass =
                    choice.style === "danger"
                      ? "choice-danger"
                      : choice.style === "safe"
                        ? "choice-safe"
                        : choice.style === "warning"
                          ? "choice-warning"
                          : "choice-normal";

                  return (
                    <motion.button
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.12 }}
                      onClick={() => makeChoice(choice)}
                      className={`choice-btn ${styleClass} w-full text-left px-5 py-3.5
                                  bg-zoo-panel border border-zoo-border text-zoo-text
                                  hover:bg-zoo-accent/10 hover:border-zoo-accent/50
                                  transition-all duration-200 rounded-md
                                  font-sans text-sm md:text-base`}
                    >
                      {choice.text}
                    </motion.button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
