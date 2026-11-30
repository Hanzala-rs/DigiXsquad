import type { SiteContent } from '@digixsquad/api-client';
import { Reveal } from '@/components/motion/Reveal';
import { Container, Eyebrow } from '@/components/sections/primitives';
import { founderPortraitSrc, homeAnchors, homeSections } from '@/content/home';
import { TeamPortrait } from './team-portrait';
import { TeamShowcase } from './TeamShowcase';

export function TeamSection({ content }: { content: SiteContent }) {
  const copy = homeSections.team;
  const members = (content.team ?? []).map((member) => {
    if (member.name === 'Director Name' && member.title === 'Director') {
      return { ...member, ...copy.firstDirector };
    }
    if (member.photo_url === '/brand/founder-portrait.webp') {
      return { ...member, photo_url: founderPortraitSrc };
    }
    return member;
  });
  if (members.length === 0) return null;

  const needsDirectorSlot =
    members.length === 2 &&
    members.some(({ title }) => /\bfounder\b/i.test(title)) &&
    members.filter(({ title }) => /\bdirector\b/i.test(title)).length === 1;
  const team: typeof members = needsDirectorSlot ? [...members, copy.pendingDirector] : members;
  const headingId = `${homeAnchors.team}-title`;
  const portraits = team.map((member) => <TeamPortrait key={member.name} member={member} />);

  return (
    <section
      id={homeAnchors.team}
      aria-labelledby={headingId}
      className="border-y border-border bg-[#101510] py-20 md:py-24"
    >
      <Container>
        <Reveal className="mb-10 space-y-3 border-b border-border pb-6 md:mb-12">
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h2 id={headingId} className="text-fluid-h1 font-sans font-semibold tracking-tight">
            {copy.title}
          </h2>
        </Reveal>

        <TeamShowcase portraits={portraits} names={team.map((member) => member.name)}>
          {team.map((member, i) => (
            <li
              key={`${member.name}-${member.title}`}
              className="border-b border-border pb-10 group-data-showcase/showcase:flex group-data-showcase/showcase:min-h-[58svh] group-data-showcase/showcase:flex-col group-data-showcase/showcase:justify-center group-data-showcase/showcase:py-12"
            >
              <div className="mb-8 group-data-showcase/showcase:hidden">{portraits[i]}</div>
              <p className="mb-4 text-sm font-medium text-[var(--site-contrast,var(--glow))]">
                {member.title}
              </p>
              <h3 className="max-w-[16ch] font-sans text-[clamp(2rem,1.25rem+3vw,4rem)] leading-[1.06] font-semibold tracking-tight text-balance">
                {member.name}
              </h3>
              {member.bio && (
                <p className="mt-6 max-w-[44ch] text-base leading-relaxed text-muted-foreground md:text-lg">
                  {member.bio}
                </p>
              )}
            </li>
          ))}
        </TeamShowcase>
      </Container>
    </section>
  );
}
