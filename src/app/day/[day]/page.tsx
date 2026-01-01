import { Suspense } from "react";
import { DayPage } from "@/components/DayPage";

type DayPageParams = {
  params: {
    day: string;
  };
};

export default function Page({ params }: DayPageParams) {
  return (
    <Suspense
      fallback={<div className="px-6 py-16 text-muted">Загрузка...</div>}
    >
      <DayPage dayParam={params.day} />
    </Suspense>
  );
}
