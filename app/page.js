import { Irish_Grover } from "next/font/google";
import Sidebar from "../components/Sidebar";

const irishGrover = Irish_Grover({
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
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em]">
              The Wizarding World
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
            className="archive-grain rounded-xl border border-[#E4BB70] bg-[#E7DDC8] p-5 text-[#241C17] shadow-lg sm:p-8"
          >
            <h2 id="collection-title" className="font-serif text-2xl font-bold">
              Character Collection
            </h2>

            <div className="mt-5 grid min-h-56 place-items-center rounded-lg border-2 border-dashed border-[#E4BB70] bg-[#F6EDDC] px-5 py-10 text-center">
              <p className="max-w-md">
                Harry Potter character cards will be displayed here in
                Assignment 2.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}