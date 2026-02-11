// components/brand/BrandChatSection.tsx
"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BRANDS, type Brand } from "@/data/brands";
import BrandCard from "@/components/brand/BrandCard";

export default function BrandChatSection() {
  const [step, setStep] = React.useState(0);
  const [query, setQuery] = React.useState("");

  // 순차 등장 (SSR 안전)
  React.useEffect(() => {
    const tids = [
      setTimeout(() => setStep(1), 800),
      setTimeout(() => setStep(2), 1800),
      setTimeout(() => setStep(3), 2800),
    ];
    return () => tids.forEach(clearTimeout);
  }, []);

  const filtered: Brand[] = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BRANDS;
    return BRANDS.filter((b) => {
      const withinText =
        [b.name, b.description].some((t) =>
          t.toLowerCase().includes(q)
        ) ||
        (b.tags ?? []).some((t) => t.toLowerCase().includes(q));
      return withinText;
    });
  }, [query]);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-16"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-wide">totaro portfolio</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            실제로 만들어낸 브랜드들
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            TOTARO와 함께 탄생한 브랜드 레퍼런스를 확인해보세요.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {/* Chat Simulation */}
          <div
            className="space-y-3"
            aria-live="polite"
            aria-atomic="false"
            aria-relevant="additions"
          >
            <AnimatePresence mode="sync">
              {step >= 1 && (
                <motion.div
                  key="totaro-q"
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.5,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  className="w-fit max-w-full rounded-2xl bg-gray-100 px-4 py-3 text-gray-900 shadow-sm"
                >
                  <span className="block text-sm font-semibold text-gray-700">TOTARO</span>
                  <p className="mt-1">어떤 브랜드가 궁금하신가요? 😊</p>
                </motion.div>
              )}

              {step >= 2 && (
                <motion.div
                  key="user-q"
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.5,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  className="ml-auto w-fit max-w-full rounded-2xl bg-emerald-100 px-4 py-3 text-gray-900 shadow-sm"
                >
                  <span className="block text-right text-sm font-semibold text-gray-700">User</span>
                  <p className="mt-1">TOTARO가 만든 브랜드를 보여줘</p>
                </motion.div>
              )}

              {step >= 3 && (
                <motion.div
                  key="totaro-a"
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.5,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  className="w-fit max-w-full rounded-2xl bg-gray-100 px-4 py-3 text-gray-900 shadow-sm"
                >
                  <span className="block text-sm font-semibold text-gray-700">TOTARO</span>
                  <p className="mt-1">아래는 TOTARO가 함께 만든 브랜드들이에요 👇</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Search */}
          {step >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8"
            >
              <label htmlFor="brand-search" className="sr-only">
                브랜드 검색
              </label>
              <input
                id="brand-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="브랜드명, 설명, 태그로 검색…"
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none ring-0 transition focus:border-gray-900"
                aria-label="브랜드 검색"
              />
              <p className="mt-2 text-xs text-gray-500">
                총 {filtered.length}개 결과
              </p>
            </motion.div>
          )}

          {/* Cards */}
          {step >= 3 && (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    delayChildren: 0.5,
                    staggerChildren: 0.1,
                  },
                },
              }}
              className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((b, index) => (
                <motion.div
                  key={b.id}
                  variants={{
                    hidden: { opacity: 0, y: 30, scale: 0.9 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: {
                        duration: 0.5,
                        ease: [0.25, 0.1, 0.25, 1],
                      },
                    },
                  }}
                >
                  <BrandCard brand={b} />
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* No result */}
          {step >= 3 && filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="mt-10 rounded-xl border bg-white p-8 text-center"
            >
              <p className="font-medium text-gray-900">검색 결과가 없어요.</p>
              <p className="mt-1 text-sm text-gray-600">다른 키워드로 시도해 보세요.</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
