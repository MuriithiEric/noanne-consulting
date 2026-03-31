import Image from "next/image";
import Link from "next/link";
import { Headphones, Share2 } from "lucide-react";
import services from "@/data/services.json";

function ServiceCard({
  number,
  title,
  image,
  category,
  link,
}: {
  number: string;
  title: string;
  image: string;
  category: string;
  link: string;
}) {
  return (
    <Link href={link} className="group block">
      <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Badge */}
        <div className="absolute top-3 right-3 bg-white rounded-md p-2 shadow-sm">
          <Headphones size={16} />
        </div>
      </div>

      <p className="text-xs text-[var(--text-muted)] mt-4 uppercase tracking-wider">
        {number} &bull; {category}
      </p>
      <h3 className="font-display font-bold text-xl mt-1 leading-snug">
        {title}
      </h3>
      <div className="flex items-center gap-1 mt-3 text-sm text-[var(--text-muted)]">
        <span>Share</span>
        <Share2 size={14} />
      </div>
    </Link>
  );
}

export default function ServicesGrid() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="font-display font-bold text-5xl">Our Services:</h2>
          <Link
            href="/services"
            className="text-sm font-medium hover:underline hidden sm:block"
          >
            Explore All Services →
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc) => (
            <ServiceCard
              key={svc.id}
              number={svc.number}
              title={svc.title}
              image={svc.image}
              category={svc.title.split(" ")[0]}
              link={svc.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
