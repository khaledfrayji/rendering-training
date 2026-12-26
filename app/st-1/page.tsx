import { cacheLife } from "next/cache";

export default async function Page() {
  "use cache";
  cacheLife({ revalidate: 10 });

  const time = new Date().toLocaleTimeString();

  return (
    <main>
      <h1>Strategy 1</h1>
      <p>Time: {time}</p>
    </main>
  );
}
