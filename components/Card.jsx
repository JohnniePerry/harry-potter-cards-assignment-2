import { Goblin_One } from "next/font/google";

const goblinOne = Goblin_One({
  weight: "400",
  subsets: ["latin"],
});

export default function Card({ character }) {
  const { name, image, house, gender, species } = character;

  const details = [
    { label: "House", value: house },
    { label: "Gender", value: gender },
    { label: "Species", value: species },
  ];

  return (
    <article className="card-grain grid min-h-[236px] grid-cols-2 overflow-hidden rounded-xl border border-[#E4BB70]/60 bg-[#E7DDC8] text-[#241C17] shadow-[0_3px_5px_rgba(0,0,0,0.45)] transition-shadow hover:shadow-lg">
      <div className="relative bg-[#35314D]">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center px-2 text-center text-xs text-[#F6EDDC]">
            No portrait available
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-col bg-[#E7DDC8] px-2.5 py-4 sm:px-3">
        <h3
          className={`${goblinOne.className} min-h-[2.4em] text-center text-sm leading-tight [overflow-wrap:anywhere] min-[1440px]:text-base`}
        >
          {name}
        </h3>

        <dl className="mt-4 flex flex-1 flex-col justify-evenly gap-3 text-xs leading-relaxed">
          {details.map(({ label, value }) => (
            <div key={label} className="[overflow-wrap:anywhere]">
              <dt className="inline font-bold">{label}: </dt>
              <dd className="inline capitalize">{value || "Not listed"}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}