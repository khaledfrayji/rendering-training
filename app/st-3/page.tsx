import { cacheLife } from "next/cache";

export default async function Page() {
  "use cache";
  cacheLife("max");

  const time = new Date().toLocaleTimeString();

  return (
    <main>
      <h1>Strategy 3</h1>
      <p>Time: {time}</p>
    </main>
  );
}
