// components/brand/BrandCard.tsx
"use client";

import * as React from "react";
import { motion } from "framer-motion";
import type { Brand } from "@/data/brands";

// 이니셜 기반 폴백 썸네일
function makeFallbackThumb(name: string) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' width='640' height='360'>
      <defs>
        <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stop-color='#f5f7fa'/>
          <stop offset='1' stop-color='#e6eefc'/>
        </linearGradient>
      </defs>
      <rect width='100%' height='100%' fill='url(#g)'/>
      <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle'
        fill='#1f2937' font-family='system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial'
        font-size='96' font-weight='700'>${initials}</text>
    </svg>
  `;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function getHost(url: string) {
  try {
    const u = new URL(url);
    return u.host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

type Props = {
  brand: Brand;
};

/**
 * Postcard(카드-레터) 스타일 카드
 * - 상단 우측: 도장(Stamp) 느낌의 원형 뱃지(브랜드 이니셜)
 * - 상단: 썸네일(없으면 SVG 폴백)
 * - 본문: 도메인, 타이틀, 설명, 태그, 방문 버튼
 */
export default function BrandCard({ brand }: Props) {
  const thumbSrc = brand.thumbnail || makeFallbackThumb(brand.name);
  const initials = getInitials(brand.name);
  const host = getHost(brand.url);

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative overflow-hidden rounded-[20px] border bg-white shadow-sm hover:shadow-xl focus-within:shadow-xl"
      role="group"
    >
      {/* Stamp (우측 상단 원형 도장) */}
      <motion.div
        aria-hidden
        whileHover={{ rotate: 12, scale: 1.1 }}
        transition={{ duration: 0.3 }}
        className="absolute right-3 top-3 z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-dashed bg-white/80 text-[11px] font-extrabold uppercase tracking-wide backdrop-blur"
        title={brand.name}
      >
        {initials}
      </motion.div>

      {/* Thumbnail */}
      <div className="aspect-[16/9] w-full bg-gray-50 overflow-hidden">
        <motion.img
          src={thumbSrc}
          alt={`${brand.name} thumbnail`}
          className="h-full w-full object-cover"
          loading="lazy"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
        />
      </div>

      {/* Body */}
      <div className="p-5">
        <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-wider text-gray-500">
          <span className="truncate">{host}</span>
          <span className="select-none">AIR MAIL</span>
        </div>

        <h3 className="line-clamp-1 text-lg font-semibold text-gray-900">
          {brand.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-gray-600">
          {brand.description}
        </p>

        {brand.tags && brand.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {brand.tags.map((t) => (
              <motion.span
                key={t}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
                className="rounded-full border px-2 py-0.5 text-xs text-gray-700"
              >
                #{t}
              </motion.span>
            ))}
          </div>
        )}

        <div className="mt-5 border-t border-dashed pt-4">
          <motion.a
            href={brand.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="inline-flex w-full items-center justify-center rounded-lg border bg-gray-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-black focus:outline-none focus:ring-2 focus:ring-black"
          >
            홈페이지 방문
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}
