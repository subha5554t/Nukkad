import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DEPARTMENT_TILES } from "@/data/categories";

export function DepartmentsSection() {
  return (
    <section id="departments" aria-labelledby="dept-heading" className="scroll-mt-[88px]">
      <SectionHeader
        id="dept-heading"
        eyebrow="Shop by department"
        title="Everything for everyday life"
        description="Eight curated departments, thousands of genuine products, one dependable nukkad."
        href="/deals"
        linkLabel="Browse all deals"
      />
      <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4 lg:grid-cols-8 lg:gap-4">
        {DEPARTMENT_TILES.map((tile, index) => (
          <Reveal key={tile.slug} delay={index * 0.035}>
            <Link
              href={tile.href}
              className="group flex flex-col items-center gap-2.5 text-center"
            >
              <span className="relative block aspect-square w-full max-w-[150px] overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_3px_12px_rgba(11,27,77,0.06)] transition-shadow duration-300 group-hover:shadow-[0_12px_26px_rgba(11,27,77,0.14)]">
                <Image
                  src={tile.image}
                  alt={tile.label}
                  fill
                  sizes="(min-width: 1024px) 150px, (min-width: 640px) 22vw, 44vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
              </span>
              <span className="text-label-lg font-semibold text-ink transition-colors group-hover:text-primary">
                {tile.label}
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
