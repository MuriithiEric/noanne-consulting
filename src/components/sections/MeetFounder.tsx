import Image from "next/image";
import Link from "next/link";
import hosts from "@/data/hosts.json";

type FounderCardProps = {
  name: string;
  role: string;
  image: string;
  linkedin: string;
  twitter: string;
};

function FounderCard({ name, role, image, linkedin, twitter }: FounderCardProps) {
  return (
    <div>
      <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <h3 className="font-display font-bold text-xl mt-4">{name}</h3>
      <p
        className="text-sm text-[var(--text-muted)] mt-1 truncate"
        title={role}
      >
        {role}
      </p>
      <div className="flex gap-2 mt-3">
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} LinkedIn`}
          className="text-[var(--text-muted)] hover:text-black transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect x="2" y="9" width="4" height="12" />
            <circle cx="4" cy="4" r="2" />
          </svg>
        </a>
        <a
          href={twitter}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} Twitter`}
          className="text-[var(--text-muted)] hover:text-black transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>
      </div>
    </div>
  );
}

const PLACEHOLDERS: FounderCardProps[] = [
  {
    name: "Team Member",
    role: "AI Curriculum Designer",
    image: "/images/services/career.jpg",
    linkedin: "https://linkedin.com/company/noanneconsulting",
    twitter: "https://twitter.com/noanneconsultingke",
  },
  {
    name: "Team Member",
    role: "Digital Strategy Lead",
    image: "/images/services/communication.jpg",
    linkedin: "https://linkedin.com/company/noanneconsulting",
    twitter: "https://twitter.com/noanneconsultingke",
  },
];

export default function MeetFounder() {
  const founder = hosts[0];
  const cards: FounderCardProps[] = [
    {
      name: founder.name,
      role: founder.role,
      image: founder.image,
      linkedin: founder.linkedin,
      twitter: founder.twitter,
    },
    ...PLACEHOLDERS,
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="font-display font-bold text-5xl">Meet the Founder:</h2>
          <Link
            href="/about"
            className="text-sm font-medium hover:underline hidden sm:block"
          >
            View full profile →
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <FounderCard key={i} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
