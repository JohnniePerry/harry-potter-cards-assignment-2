import { Irish_Grover } from "next/font/google";

const irishGrover = Irish_Grover({
  weight: "400",
  subsets: ["latin"],
});

const links = [
  { label: "Home", href: "#archive-home" },
  { label: "Character Collection", href: "#character-collection" },
];

function AccountButton({ label, notice, filled = false }) {
  const colors = filled
    ? "bg-[#E4BB70] text-[#27243B] hover:brightness-110"
    : "text-[#E4BB70] hover:bg-[#494465]";

  return (
    <details className="relative">
      <summary
        className={`archive-grain cursor-pointer list-none whitespace-nowrap rounded-full border border-[#E4BB70] px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4BB70] [&::-webkit-details-marker]:hidden ${colors}`}
      >
        {label}
      </summary>

      <p className="absolute right-0 top-full z-10 mt-2 w-48 rounded-lg border border-[#E4BB70] bg-[#F6EDDC] p-3 text-sm text-[#27243B] shadow-lg">
        {notice}
      </p>
    </details>
  );
}

export default function Header() {
  return (
    <header className="border-b border-[#E4BB70]/40 bg-[#27243B]">
      <div className="flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-4 px-5 py-4 sm:px-8">
        <a
          href="#archive-home"
          className={`${irishGrover.className} grain-title text-xl uppercase tracking-wide`}
        >
          Perry’s Wizarding Archive
        </a>

        <nav
          aria-label="Main navigation"
          className="order-last w-full lg:order-none lg:w-auto"
        >
          <ul className="flex flex-wrap gap-2">
            {links.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-[#F6EDDC] transition-colors hover:bg-[#494465] hover:text-[#E4BB70] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4BB70]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-wrap items-center gap-2">
          <AccountButton
            label="Log In"
            notice="Log in is not available in this prototype."
          />
          <AccountButton
            label="Sign Up"
            notice="Sign up is not available in this prototype."
            filled
          />
        </div>
      </div>
    </header>
  );
}