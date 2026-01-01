import { Suspense } from "react";
import { HomePage } from "@/components/HomePage";

export default function Page() {
  return (
    <Suspense
      fallback={<div className="px-6 py-16 text-muted">Загрузка...</div>}
    >
      <HomePage />
    </Suspense>
  );
}
