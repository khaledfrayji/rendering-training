"use client";

import { useEffect, useState } from "react";

export default function Page() {
  const [time, setTime] = useState("Loading...");

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <main>
      <h1>Strategy 4</h1>
      <p>Time: {time}</p>
    </main>
  );
}
