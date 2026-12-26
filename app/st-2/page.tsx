import { connection } from "next/server";

export const instant = false;

export default async function Page() {
  await connection();
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const time = new Date().toLocaleTimeString();

  return (
    <main>
      <h1>Strategy 2</h1>
      <p>Time: {time}</p>
    </main>
  );
}
