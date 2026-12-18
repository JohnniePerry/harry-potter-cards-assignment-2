import { Goblin_One, Irish_Grover } from "next/font/google";
import Sidebar from "../components/Sidebar";
import CardList from "../components/CardList";

export const dynamic = "force-dynamic";

const irishGrover = Irish_Grover({
  weight: "400",
  subsets: ["latin"],
});

const goblinOne = Goblin_One({
  weight: "400",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div
      id="archive-home"
      className="grid flex-1 bg-[#605D88] text-[#F6EDDC] lg:grid-cols-[220px_minmax(0,1fr)]"
    >
      <Sidebar />

      <main className="min-w-0 px-5 py-10 sm:px-8 sm:py-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em]">
              The Wizarding World of Harry Potter
            </p>

            <h1
              className={`${irishGrover.className} grain-title text-4xl uppercase leading-tight sm:text-6xl xl:text-[96px]`}
            >
              Perry’s Wizarding Archive
            </h1>

            <p className="mt-4">
              Explore the characters, houses, and creatures of the Harry Potter
              universe.
            </p>
          </div>

          <section
            id="character-collection"
            aria-labelledby="collection-title"
          >
            <h2
              id="collection-title"
              className={`${goblinOne.className} grain-title mb-4 text-xl sm:text-2xl`}
            >
              Character Collection
            </h2>

            <CardList />
          </section>
        </div>
      </main>
    </div>
  );
}