"use client";

import dynamic from "next/dynamic";

const CategorySection = dynamic(
  () => import("../../../src/modules/client/home/components/CategorySection"),
  { ssr: false }
);

export default function HomeClientComponents() {
  return (
    <>
      <CategorySection />
    </>
  );
} 