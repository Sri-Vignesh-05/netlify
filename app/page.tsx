"use client";
import { Suspense } from "react";
import HomePageContent from "./HomePageContent";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomePageContent />
    </Suspense>
  );
}
