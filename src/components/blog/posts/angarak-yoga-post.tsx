'use client';

import { Link } from '@/i18n/navigation';
import { Flame, Shield, Target, AlertTriangle, Users, Zap, Scale, CircleDot } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  BlogImage,
  RelatedToolCard,
  StatsCard,
  ComparisonTable,
} from '../blog-content';

interface AngarakYogaPostProps {
  locale: string;
}

const link = 'text-warmaccent-600 underline hover:text-warmaccent-800';

function Heading({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <h2 className="text-2xl md:text-3xl font-bold text-deepteal-800 mb-6 flex items-center gap-3">
      <span className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-full bg-warmaccent-100 text-warmaccent-600">
        {icon}
      </span>
      {children}
    </h2>
  );
}

function Text({ children }: { children: React.ReactNode }) {
  return <p className="text-gray-700 mb-6 leading-relaxed">{children}</p>;
}

/*
 * The meaning used here is the one the Yoga Calculator tests: Mars in the same house as Rahu or Ketu.
 * src/__tests__/angarak-definition.test.ts keeps the two together.
 */
export default function AngarakYogaPost({ locale: _locale }: AngarakYogaPostProps) {
  return (
    <div className="space-y-8">
      <HighlightBox type="important">
        <p>
          Angarak Yoga forms when <strong>Mars and Rahu</strong> sit in the same house of a birth chart. Many astrologers
          also count Mars with <strong>Ketu</strong>. It is read as strong, fast-burning energy: courage and drive on one
          side, anger and haste on the other.
        </p>
      </HighlightBox>

      <StatsCard
        stats={[
          { label: 'Main Form', value: 'Mars + Rahu' },
          { label: 'Second Form', value: 'Mars + Ketu' },
          { label: 'Nature', value: 'Fiery' },
          { label: 'Cost to Check', value: 'Free' },
        ]}
      />

      {/* Section 1 */}
      <section id="what-is-angarak">
        <Heading icon={<Flame className="w-5 h-5" />}>What Is Angarak Yoga?</Heading>

        <Text>
          <strong className="text-deepteal-700">Angaraka</strong> is a Sanskrit word for a burning coal, and it is also one
          of the old names of Mars. The yoga takes its name from that picture: an ember that gives heat when it is looked
          after, and burns when it is not.
        </Text>

        <BlogImage
          src="/images/blog/angarak-yoga/hero.webp"
          alt="A dark shadow meeting the red planet Mars in a burst of fire"
          caption="Angarak Yoga: the shadow of Rahu falls on fiery Mars"
        />

        <Text>
          Mars stands for courage, energy, anger and the will to act. Rahu is not a physical planet. It is the point where
          the Moon&apos;s path crosses the Sun&apos;s path going north, and tradition calls it a shadow planet that enlarges
          whatever it touches and makes it restless. Put the two together in one house of your{' '}
          <Link href="/tools/kundli" className={link}>birth chart</Link> and the fire of Mars is fanned. That is the whole idea
          behind Angarak Yoga.
        </Text>

        <InfoCard title="How common is it?" variant="highlight">
          Not rare at all. A chart has twelve signs, so Mars shares a sign with Rahu in roughly one chart out of twelve, and
          with either Rahu or Ketu in roughly one out of six. Having it does not make a chart unlucky.
        </InfoCard>
      </section>

      <SectionDivider />

      {/* Section 2 */}
      <section id="how-to-check">
        <Heading icon={<Target className="w-5 h-5" />}>How to Check If You Have Angarak</Heading>

        <Text>
          Find Mars in your chart, then see which planets share its house. Our calculator counts one zodiac sign as one
          house, the traditional way, so the same house and the same sign mean the same thing here.
        </Text>

        <ComparisonTable
          headers={['Where Mars sits', 'Angarak Yoga?', 'Why']}
          rows={[
            ['In the same house as Rahu', 'Yes', 'This is the main form that astrologers agree on'],
            ['In the same house as Ketu', 'Yes, second form', 'Counted by many astrologers, though some keep the name for Rahu only'],
            ['Directly opposite Rahu', 'Yes, second form', 'Rahu and Ketu always face each other, so Mars is then with Ketu'],
            ['Close to Rahu, but in the next sign', 'No', 'They do not share a house'],
            ['With Saturn only', 'No', 'This is another combination, explained below'],
          ]}
        />

        <RelatedToolCard
          title="Check Your Angarak Yoga"
          description="Enter your birth details to see whether Mars is with Rahu or Ketu in your chart, and in which house"
          href="/tools/yoga-calculator"
        />

        <h3 className="font-bold text-deepteal-800 text-lg mt-8 mb-2">What makes it stronger or softer</h3>
        <BlogImage
          src="/images/blog/angarak-yoga/concept.webp"
          alt="Birth chart wheel on an old scroll with fiery planets in one line"
          caption="The house, the sign and the other planets decide how strongly it is felt"
        />
        <div className="grid md:grid-cols-2 gap-4">
          <InfoCard title="Felt more strongly" variant="warmaccent">
            <ul className="list-disc pl-5 space-y-1">
              <li>Mars and Rahu are only a few degrees apart</li>
              <li>They sit in the 1st, 4th, 7th or 10th house</li>
              <li>Mars is in Cancer, its weakest sign</li>
              <li>A Mars or Rahu period is running</li>
            </ul>
          </InfoCard>
          <InfoCard title="Felt more gently" variant="deepteal">
            <ul className="list-disc pl-5 space-y-1">
              <li>Jupiter looks at the pair or sits with it</li>
              <li>Mars is in Aries, Scorpio or Capricorn, where it is strong and steady</li>
              <li>They sit in the 3rd, 6th, 10th or 11th house, where fighting spirit is useful</li>
              <li>No Mars or Rahu period is running</li>
            </ul>
          </InfoCard>
        </div>
        <Text>
          You can see which period you are in with the{' '}
          <Link href="/tools/mahadasha" className={link}>Mahadasha Calculator</Link>. A 10th house placement appears on both
          sides for a reason: it is powerful there, and usually shows as ambition at work.
        </Text>
      </section>

      <SectionDivider />

      {/* Section 3 */}
      <section id="rahu-or-ketu">
        <Heading icon={<CircleDot className="w-5 h-5" />}>Mars with Rahu, Mars with Ketu</Heading>

        <Text>
          The two forms share the same fire but it moves in different directions. Rahu pushes outward and wants more. Ketu
          pulls inward and cuts away.
        </Text>

        <ComparisonTable
          headers={['', 'Mars with Rahu', 'Mars with Ketu']}
          rows={[
            ['Direction', 'Outward, hungry for results', 'Inward, sudden and sharp'],
            ['Anger', 'Loud, quick to flare', 'Held in, then released at once'],
            ['Gift', 'Daring, bold ideas, big ambition', 'Focus, precision, little fear of loss'],
            ['Watch for', 'Risks taken to prove a point', 'Walking away too quickly'],
          ]}
        />
      </section>

      <SectionDivider />

      {/* Section 4 */}
      <section id="mars-with-saturn">
        <Heading icon={<Scale className="w-5 h-5" />}>Mars with Saturn Is Different</Heading>

        <Text>
          Mars with Saturn is a different combination, and it is not Angarak Yoga. Saturn slows and tests, so it presses on
          the brake while Mars presses on the accelerator. Rahu does the reverse and adds speed. The two are easy to mix up
          because both involve Mars and both are called difficult.
        </Text>

        <ComparisonTable
          headers={['', 'Angarak Yoga', 'Mars with Saturn']}
          rows={[
            ['Planets', 'Mars with Rahu or Ketu', 'Mars with Saturn'],
            ['Feels like', 'Too much, too fast', 'Wanting to move and being held back'],
            ['Common lesson', 'Pause before acting', 'Patience, and steady effort'],
          ]}
        />

        <HighlightBox type="note">
          <p>
            An earlier version of this guide described Angarak Yoga as Mars with Saturn. That was a mistake, and we have
            corrected it. If you read it before, please check your chart again.
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 5 */}
      <section id="impact">
        <Heading icon={<Users className="w-5 h-5" />}>How It Can Show Up in Life</Heading>

        <BlogImage
          src="/images/blog/angarak-yoga/analysis.webp"
          alt="Close view of a birth chart wheel with a glowing centre"
          caption="The house that holds the pair shows where the energy goes"
        />

        <div className="grid md:grid-cols-2 gap-4">
          <InfoCard title="At work" variant="deepteal">
            Quick decisions, courage under pressure and a taste for competition. It suits sport, surgery, engineering,
            defence and starting a business. The risk is quarrels with seniors and leaving in anger.
          </InfoCard>
          <InfoCard title="In relationships" variant="warmaccent">
            Warmth and passion, along with sharp words that are regretted later. Small matters can turn into arguments when
            both people are tired.
          </InfoCard>
          <InfoCard title="With money" variant="amber">
            A readiness to take risks. Gains can come quickly, and so can losses, when a choice is made in excitement.
          </InfoCard>
          <InfoCard title="Body and safety" variant="highlight">
            Tradition links the pair with heat, cuts and accidents, so it advises care with driving, tools and fire. This is
            traditional guidance and not medical advice. For any health worry, please see a doctor.
          </InfoCard>
        </div>
      </section>

      <SectionDivider />

      {/* Section 6 */}
      <section id="patterns">
        <Heading icon={<AlertTriangle className="w-5 h-5" />}>Recognizing Angarak Patterns</Heading>

        <Text>People with a strong Angarak Yoga often recognise some of these:</Text>
        <FeatureList
          variant="number"
          items={[
            'You act first and think about it afterwards',
            'Your anger rises fast, and often passes just as fast',
            'You find it hard to back down, even over something small',
            'You feel restless when life is calm',
            'You are at your best in a crisis, when others freeze',
          ]}
        />
        <Text>
          Everyone feels these at times, so they do not prove anything on their own. Only the positions in the birth chart can
          tell you whether the yoga is there.
        </Text>
      </section>

      <SectionDivider />

      {/* Section 7 */}
      <section id="remedies">
        <Heading icon={<Shield className="w-5 h-5" />}>Angarak Yoga Remedies</Heading>

        <BlogImage
          src="/images/blog/angarak-yoga/remedy.webp"
          alt="A glowing lamp-lit deity symbol with offering bowls and a red stone"
          caption="Traditional remedies aim to steady the fire, not to put it out"
        />

        <Text>
          These are the remedies tradition gives most often. They are matters of faith and habit, and nobody can honestly
          promise how much they will change.
        </Text>

        <InfoCard title="1. Worship of Hanuman" variant="warmaccent">
          Hanuman is the picture of strength under control. Many people read the Hanuman Chalisa on Tuesdays, the day of Mars.
        </InfoCard>
        <InfoCard title="2. Mantras for the two planets" variant="deepteal">
          <ul className="space-y-2">
            <li><strong>Mars, on Tuesday:</strong> Om Kram Kreem Kraum Sah Bhaumaya Namah</li>
            <li><strong>Rahu, on Saturday:</strong> Om Bhram Bhreem Bhroum Sah Rahave Namah</li>
            <li><strong>Ketu, if Mars is with Ketu:</strong> Om Stram Streem Stroum Sah Ketave Namah</li>
          </ul>
          <p className="mt-2">Each is usually repeated 108 times.</p>
        </InfoCard>
        <InfoCard title="3. Giving on Tuesday" variant="amber">
          Red lentils, jaggery or red cloth, given quietly to someone who needs them.
        </InfoCard>
        <InfoCard title="4. Daily physical effort" variant="deepteal">
          Running, strength training, yoga or a martial art. Mars needs somewhere to go, and hard exercise is the simplest
          healthy outlet.
        </InfoCard>
        <InfoCard title="5. A pause before acting" variant="warmaccent">
          Wait a day before sending an angry message, signing something large or leaving a job. If it is still right tomorrow,
          nothing is lost.
        </InfoCard>

        <HighlightBox type="warning">
          <p>
            Do not wear red coral or hessonite (gomed) for this yoga on your own. A gemstone is said to strengthen its
            planet, and here that may mean adding fuel to the fire. Ask an astrologer who has seen your whole chart first.
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <Heading icon={<Zap className="w-5 h-5" />}>Channel Your Power</Heading>

        <BlogImage
          src="/images/blog/angarak-yoga/warning.webp"
          alt="A golden shield beside a birth chart wheel"
          caption="Guided well, the same fire protects"
        />

        <Text>
          Angarak Yoga is heat, and heat is useful. With a goal, a routine and a short pause before big decisions, it becomes
          courage that others rely on. Look at the whole chart before you judge it: one combination never tells the full
          story.
        </Text>

        <RelatedToolCard
          title="See All the Yogas in Your Chart"
          description="Check Angarak Yoga together with the helpful yogas that may balance it"
          href="/tools/yoga-calculator"
        />

        <p className="text-gray-700 mt-6 leading-relaxed">
          You may also like the <Link href="/tools/raj-yoga" className={link}>Raj Yoga Calculator</Link>, the{' '}
          <Link href="/tools/lagna" className={link}>Lagna Calculator</Link>, and our guide to{' '}
          <Link href="/blog/guru-chandal-yoga-calculator-jupiter-rahu" className={link}>Guru Chandal Yoga</Link>, which forms
          when Rahu or Ketu joins Jupiter.
        </p>
      </section>
    </div>
  );
}
