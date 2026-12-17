const links = [
  { label: "Archive Home", href: "#archive-home" },
  { label: "Character Collection", href: "#character-collection" },
];

export default function Sidebar() {
  return (
    <aside className="border-b border-[#E4BB70]/40 bg-[#27243B] p-5 lg:border-r lg:border-b-0">
      <p className="grain-title mb-3 text-xs font-semibold uppercase tracking-widest">
        Explore the Archive
      </p>

      <nav aria-label="Archive navigation">
        <ul className="flex flex-wrap gap-2 lg:flex-col">
          {links.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="archive-grain block rounded-full border border-[#E4BB70]/40 px-3 py-2 text-sm font-medium text-[#F6EDDC] transition-colors hover:bg-[#494465] hover:text-[#E4BB70] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4BB70]"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}