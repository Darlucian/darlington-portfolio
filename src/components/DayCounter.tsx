"use client";

import { useEffect, useState } from "react";

export function DayCounter({
  startDate,
  totalDays,
}: {
  startDate: string;
  totalDays: number;
}) {
  const [day, setDay] = useState(1);

  useEffect(() => {
    const start = new Date(`${startDate}T00:00:00Z`);
    const today = new Date();
    const elapsedDays = Math.floor(
      (Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()) - start.getTime()) /
        86400000,
    );
    setDay(Math.min(totalDays, Math.max(1, elapsedDays + 1)));
  }, [startDate, totalDays]);

  return <>{`Day ${day} / ${totalDays}`}</>;
}
