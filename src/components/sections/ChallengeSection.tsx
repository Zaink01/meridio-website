import { Container } from '@/components/ui/Container';
import CardSphere from '@/components/ui/cue-interactive-card-sphere';
import { Eyebrow } from '@/components/ui/Eyebrow';

export function ChallengeSection() {
  return (
    <section
      id="challenge"
      aria-labelledby="challenge-heading"
      className="bg-[#BFE0FA] py-14 text-[var(--text-on-light)] lg:py-20"
    >
      <Container size="wide">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,4fr)] lg:gap-8">
          <div className="space-y-6 lg:self-center">
            <Eyebrow>THE CHALLENGE</Eyebrow>
            <h2 id="challenge-heading" className="text-display-section font-medium">
              One collection. How many hats?
            </h2>
            <p className="text-body-lead text-[var(--text-body)]">
              Trend reports, tech packs, factory calls, sample revisions. Extra hands? 404 not
              found. And that’s before lunch.
            </p>
          </div>
          <div className="h-[min(110vw,520px)] min-h-[360px] w-full lg:h-[min(74vh,820px)] lg:min-h-[620px]">
            <CardSphere />
          </div>
        </div>
      </Container>
    </section>
  );
}
