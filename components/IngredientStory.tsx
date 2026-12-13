"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import type { IngredientItem } from "@/lib/data";
import { cn } from "@/lib/utils";

interface IngredientStoryProps {
  ingredients: IngredientItem[];
  note: string;
}

export function IngredientStory({ ingredients, note }: IngredientStoryProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ingredients.map((item, idx) => {
          const isOpen = expandedIndex === idx;
          return (
            <div
              key={item.name}
              className={cn(
                "ingredient-card group rounded-xl border transition-colors duration-200",
                isOpen
                  ? "border-primary/40 bg-surface-elevated shadow-sm"
                  : "border-border bg-surface-elevated/70 hover:border-primary/30"
              )}
            >
              <button
                type="button"
                onClick={() => setExpandedIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full flex-col items-start p-5 text-left focus-visible:outline-2 focus-visible:outline-ring rounded-xl"
              >
                <div className="flex w-full items-start justify-between gap-3">
                  <span className="font-mono text-xs font-medium tracking-wide text-accent-text bg-secondary px-2.5 py-1 rounded-full tabular-nums">
                    {item.quantity}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-muted-foreground transition-transform duration-200",
                      isOpen && "rotate-180 text-primary"
                    )}
                  />
                </div>

                <h3 className="mt-4 font-serif text-xl font-medium text-foreground">
                  {item.name}
                </h3>
                <p className="mt-0.5 text-xs italic text-muted-foreground">
                  {item.botanicalName}
                </p>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 pt-3 border-t border-border text-sm leading-relaxed text-muted-foreground">
                        {item.role}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          );
        })}
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground max-w-3xl">{note}</p>
    </div>
  );
}
