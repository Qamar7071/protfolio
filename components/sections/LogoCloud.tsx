import BrandLogo from "@/components/ui/BrandLogo";
import { Reveal } from "@/components/fx/Reveal";

const ISSUERS = [
  { logo: "IBM", name: "IBM" },
  { logo: "DeepLearning.AI", name: "DeepLearning.AI" },
  { logo: "University of Michigan", name: "University of Michigan" },
  { logo: "Vanderbilt University", name: "Vanderbilt" },
  { logo: "Microsoft", name: "Microsoft" },
  { logo: "University of California, Irvine", name: "UC Irvine" },
];

/* "Trusted by"-style strip: the organisations behind the verified certificates */
export default function LogoCloud() {
  return (
    <section aria-label="Certified by" className="border-y border-line bg-subtle/60">
      <div className="container-custom py-10">
        <Reveal y={12}>
          <p className="text-center text-sm font-medium text-muted">
            Verified courses from teams at
          </p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
            {ISSUERS.map((i) => (
              <li key={i.name} className="flex items-center gap-2.5 opacity-80 transition-opacity hover:opacity-100">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-white ring-1 ring-line">
                  <BrandLogo name={i.logo} size={22} square />
                </span>
                <span className="text-sm font-semibold text-fg/80">{i.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
