import { Suspense } from "react";
import { connection } from "next/server";

async function Time() {
  await connection();
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return <p>Time: {new Date().toLocaleTimeString()}</p>;
}

export default function Page() {
  return (
    <main>
      <h1>Strategy 5</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <Time />
      </Suspense>
    </main>
  );
}
