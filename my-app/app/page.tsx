import { ImpostorGame } from "./components/ImpostorGame";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <ImpostorGame />
    </main>
  );
}
