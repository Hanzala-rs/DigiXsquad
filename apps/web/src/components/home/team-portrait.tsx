import type { TeamMember } from '@digixsquad/api-client';
import Image from 'next/image';

/** "Jane Doe Khan" → "JD". */
export function teamInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join('');
}

export function TeamPortrait({ member }: { member: TeamMember }) {
  const alt = `${member.name}, ${member.title}`;
  const external = member.photo_url ? /^https?:\/\//.test(member.photo_url) : false;

  return (
    <div className="relative mx-auto aspect-[4/4.3] w-full max-w-[28rem] overflow-hidden rounded-3xl bg-[#e7dcc6] group-data-showcase/showcase:rounded-none">
      {member.photo_url ? (
        <Image
          src={member.photo_url}
          alt={alt}
          fill
          sizes="(min-width: 820px) min(28rem, 58svh), 90vw"
          unoptimized={external}
          className="object-contain object-bottom pt-5"
        />
      ) : (
        <div role="img" aria-label={alt} className="absolute inset-0 grid place-items-center">
          <span
            aria-hidden="true"
            className="font-sans text-[clamp(3rem,9vw,7rem)] font-semibold tracking-tight text-[#364635]"
          >
            {teamInitials(member.name)}
          </span>
        </div>
      )}
    </div>
  );
}
