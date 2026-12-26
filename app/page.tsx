import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Guess the Rendering Strategy</h1>
      <p>Open a page, refresh it a few times, and watch the time.</p>
      <ul>
        <li><Link href="/st-1">Strategy 1</Link></li>
        <li><Link href="/st-2">Strategy 2</Link></li>
        <li><Link href="/st-3">Strategy 3</Link></li>
        <li><Link href="/st-4">Strategy 4</Link></li>
        <li><Link href="/st-5">Strategy 5</Link></li>
      </ul>
    </main>
  );
}
