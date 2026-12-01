import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionBand } from '@/components/ui/SectionBand';

export function ChallengeSection() {
  return (
    <SectionBand id="challenge" surface="sand" aria-labelledby="challenge-heading">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="space-y-5 lg:col-span-7">
            <Eyebrow>CHALLENGE</Eyebrow>
            <h2
              id="challenge-heading"
              className="text-display-section max-w-[18ch] font-medium text-[var(--text-on-light)]"
            >
              Your collection needs a whole team. Your budget shouldn’t have to hire one.
            </h2>
          </div>
          <p className="max-w-[54ch] text-body-lead text-[var(--text-body)] lg:col-span-5 lg:pb-1">
            Understanding your customer. Reading the market. Designing the range. Getting it made.
            That’s a lot to ask of one hire and a lot to coordinate across separate freelancers. You
            need those skills working together, with data informing the creative decisions and
            someone following every detail through to production...
          </p>
        </div>
      </Container>
    </SectionBand>
  );
}
