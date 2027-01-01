import { AlertTriangle, BookOpen, Brain, Calculator, Crown, Eye, Lock, MessageCircle, Search, ShieldCheck, Sparkles, Star } from 'lucide-react';

import React from 'react';
import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
} from '../blog-content';

interface AshleshaPostProps {
  locale: string;
}

export default function AshleshaNakshatraPost({ locale }: AshleshaPostProps) {
  return (
    <article>
      {/* Opening Hook */}
      <div className="rd-card mb-10">
        <p>
          &quot;Why can I read people so easily? Why do I manipulate without trying? Why is everyone cautious around me?&quot;
        </p>
        <p>
          If you have these experiences, you might have{' '}
          <strong>Ashlesha Nakshatra</strong> influence—the serpent&apos;s powerful but misunderstood energy. Ashlesha is one of the most powerful yet feared nakshatras (lunar mansions) in Vedic astrology.
        </p>
      </div>

      {/* Key Concept */}
      <HighlightBox type="important">
        <p>Ashlesha Nakshatra = Serpent wisdom with hidden dangers</p>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div>
            <p>The Serpent Nature:</p>
            <ul className="space-y-1">
              <li><strong>Serpent:</strong> Intelligent, observant, mysterious</li>
              <li><strong>Power:</strong> Reading people, strategic thinking</li>
            </ul>
          </div>
          <div>
            <p>The Dual Path:</p>
            <ul className="space-y-1">
              <li><strong>Light:</strong> Healing, wisdom, transformation</li>
              <li><strong>Shadow:</strong> Manipulation, deception</li>
            </ul>
          </div>
        </div>
      </HighlightBox>

      <p>
        Ashlesha doesn&apos;t make you evil. It makes you <strong>powerful and perceptive, with the choice to use it for good or harm</strong>. This nakshatra produces both great spiritual leaders and brilliant strategists—but also manipulators. The choice is yours.
      </p>

      {/* Dual Nature Cards */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <div className="rd-card">
          <h4 className="flex items-center gap-2">
             Positive Manifestation
          </h4>
          <ul className="space-y-2">
            <li> Great spiritual leaders</li>
            <li> Brilliant strategists</li>
            <li> Psychological healers</li>
            <li> Transformational teachers</li>
            <li> Trusted advisors</li>
          </ul>
        </div>
        <div className="rd-card">
          <h4 className="flex items-center gap-2">
             Shadow Expression
          </h4>
          <ul className="space-y-2">
            <li> Manipulators</li>
            <li> Deceivers and schemers</li>
            <li> Lonely and isolated</li>
            <li> Feared and avoided</li>
            <li> Abusing persuasive power</li>
          </ul>
        </div>
      </div>

      {/* CTA Card */}
      <RelatedToolCard
        title="Check Your Ashlesha Nakshatra Status"
        description="Discover if serpent nakshatra flows through you and learn to channel it wisely"
        href="/tools/nakshatra"
      />

      <SectionDivider />

      {/* What Is Ashlesha Nakshatra? */}
      <section id="what-is-ashlesha">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal"><BookOpen className="w-5 h-5" aria-hidden="true" /></span>
          What Is Ashlesha Nakshatra?
        </h2>


        <InfoCard title="Ashlesha at a Glance">
          <p>
            <strong>Ashlesha = &quot;Embracing&quot; or &quot;Coiled&quot; (like a serpent)</strong>
          </p>
          <p>
            Ashlesha is the 9th nakshatra (lunar mansion), spanning 104°20&apos; to 117°20&apos; in sidereal zodiac (Cancer). It embodies the serpent&apos;s qualities—intelligence, observation, mystery, and the power of transformation through shedding old skins.
          </p>
        </InfoCard>

        {/* Core Characteristics */}
        <div className="rd-card my-8">
          <h3>Core Characteristics</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rd-card">
              <p> Ruling Planet</p>
              <p>Mercury (intellect, communication, strategy)</p>
            </div>
            <div className="rd-card">
              <p> Symbol</p>
              <p>Serpent coiled in a circle</p>
            </div>
            <div className="rd-card">
              <p> Deity</p>
              <p>Ahi (the serpent)</p>
            </div>
            <div className="rd-card">
              <p> Element</p>
              <p>Water (depth, secrecy)</p>
            </div>
            <div className="rd-card md:col-span-2">
              <p> Guna (Quality)</p>
              <p>Tamasic (hidden, mysterious, transformative)</p>
            </div>
          </div>
        </div>

        {/* Serpent Nature */}
        <h3>The Serpent Nature</h3>
        <p>
          Serpents are powerful symbols across cultures. Ashlesha people inherit these serpentine qualities:
        </p>
        <FeatureList
          items={[
            'Highly intelligent and observant—missing nothing',
            'Strategic and calculating—thinking multiple moves ahead',
            'Mysterious and secretive—difficult to read',
            'Powerful and dangerous—commanding respect',
            'Capable of transformation—shedding old patterns like snake skin',
          ]}
          variant="check"
        />

        <HighlightBox type="note">
          <p>Hindi Understanding:</p>
          <p>
            &quot;Ashlesha nakshatra wale log serpent jaise hote hain. Samajh, strategy, observation—sab kuch sharp. Lekin yeh power do tarike se use ho sakta hai: Healing ke liye, ya manipulation ke liye. Ashlesha wale ko apna power samjhna zaroori hai—aur acha use karna zaroori hai.&quot;
          </p>
          <p className="rd-small mt-2">
            (Translation: Ashlesha people are like serpents. Understanding, strategy, observation—all sharp. But this power can be used two ways: for healing or for manipulation. Ashlesha people need to understand their power and use it well.)
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* How to Check Your Nakshatra */}
      <section id="how-to-check">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal"><Search className="w-5 h-5" aria-hidden="true" /></span>
          How to Check Your Ashlesha Status
        </h2>


        <InfoCard title="What You Need">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="rd-card text-center">
              <p>Exact Birth Time</p>
              <p className="rd-small">Within 2 minutes for accuracy</p>
            </div>
            <div className="rd-card text-center">
              <p>Birth Date</p>
              <p className="rd-small">For Moon&apos;s position calculation</p>
            </div>
            <div className="rd-card text-center">
              <p>Birth Location</p>
              <p className="rd-small">For astronomical calculation</p>
            </div>
          </div>
        </InfoCard>

        {/* Steps */}
        <div className="space-y-6 my-8">
          <div className="rd-card">
            <h4>Step 1: Generate Your Birth Chart</h4>
            <p>
              Use our{' '}
              <Link href="/tools/nakshatra">
                Nakshatra Calculator
              </Link>{' '}
              to find your birth nakshatra based on Moon&apos;s exact position.
            </p>
          </div>
          <div className="rd-card">
            <h4>Step 2: Verify Ashlesha Position</h4>
            <p>
              Ashlesha nakshatra = Moon (and Lagna) between <strong>104°20&apos; - 117°20&apos;</strong> in Cancer. If your birth Moon is in this range, you have Ashlesha influence.
            </p>
          </div>
          <div className="rd-card">
            <h4>Step 3: Check Strength Factors</h4>
            <p>Different planetary placements create varying levels of influence:</p>
            <div>
              <ReadingTable>
                <thead>
                  <tr>
                    <th>Factor</th>
                    <th>Influence Level</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Moon in Ashlesha</td><td>Primary (strongest)</td></tr>
                  <tr><td>Lagna in Ashlesha</td><td>Secondary (personality)</td></tr>
                  <tr><td>Venus in Ashlesha</td><td>Relationship level</td></tr>
                  <tr><td>Mercury in Ashlesha</td><td>Communication level</td></tr>
                  <tr><td>Multiple planets</td><td>Amplified effect</td></tr>
                </tbody>
              </ReadingTable>
            </div>
          </div>
        </div>

        {/* What Calculator Shows */}
        <div className="rd-card my-8">
          <h4>Our Ashlesha Calculator Shows:</h4>
          <FeatureList
            items={[
              'Is Ashlesha your nakshatra? (birth Moon position)',
              'Strength of serpent influence in your chart',
              'Which planets occupy Ashlesha nakshatra',
              'Your specific hidden powers and abilities',
              'Guidance for ethical channeling of power',
            ]}
            variant="check"
          />
        </div>

        <RelatedToolCard
          title="Check Your Ashlesha Nakshatra Now"
          description="Discover if serpent nakshatra flows through you and understand your unique abilities"
          href="/tools/nakshatra"
        />
      </section>

      <SectionDivider />

      {/* Ashlesha Characteristics */}
      <section id="characteristics">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal"><Star className="w-5 h-5" aria-hidden="true" /></span>
          Ashlesha Characteristics Explained
        </h2>

        <p>
          Ashlesha people share distinctive traits that set them apart. These characteristics are neither good nor bad—they&apos;re powerful tools that can be used constructively or destructively.
        </p>

        {/* Characteristic Cards */}
        <div className="grid gap-6">
          {/* Intellect & Strategy */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l"><Brain className="w-7 h-7" aria-hidden="true" /></div>
              <div className="flex-1">
                <h3>Intellect & Strategy</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>What you possess:</strong></p>
                  <ul className="space-y-1 ml-4">
                    <li>• Sharp, penetrating intelligence</li>
                    <li>• Ability to see through others&apos; motives</li>
                    <li>• Strategic thinking and planning ahead</li>
                    <li>• Natural chess-player mentality</li>
                  </ul>
                </div>
                <p className="rd-small mt-3">Expression: You naturally think multiple moves ahead</p>
              </div>
            </div>
          </div>

          {/* Observation & Psychology */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l"><Eye className="w-7 h-7" aria-hidden="true" /></div>
              <div className="flex-1">
                <h3>Observation & Psychology</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>What you possess:</strong></p>
                  <ul className="space-y-1 ml-4">
                    <li>• Exceptional people-reading ability</li>
                    <li>• Deep understanding of human psychology</li>
                    <li>• Reading subtle cues others miss</li>
                    <li>• Understanding hidden motivations</li>
                  </ul>
                </div>
                <p className="rd-small mt-3">Expression: You know what people are thinking before they speak</p>
              </div>
            </div>
          </div>

          {/* Secrecy & Mystery */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l"><Lock className="w-7 h-7" aria-hidden="true" /></div>
              <div className="flex-1">
                <h3>Secrecy & Mystery</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>What you possess:</strong></p>
                  <ul className="space-y-1 ml-4">
                    <li>• Natural tendency toward privacy</li>
                    <li>• Ability to keep secrets easily</li>
                    <li>• Mysterious, enigmatic demeanor</li>
                    <li>• Difficult for others to read</li>
                  </ul>
                </div>
                <p className="rd-small mt-3">Expression: People feel you&apos;re hiding something (you usually are)</p>
              </div>
            </div>
          </div>

          {/* Communication & Persuasion */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l"><MessageCircle className="w-7 h-7" aria-hidden="true" /></div>
              <div className="flex-1">
                <h3>Communication & Persuasion</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>What you possess:</strong></p>
                  <ul className="space-y-1 ml-4">
                    <li>• Excellent communication skills</li>
                    <li>• Powerful persuasive abilities</li>
                    <li>• Captivating storytelling power</li>
                    <li>• Ability to sway opinions easily</li>
                  </ul>
                </div>
                <p className="rd-small mt-3">Expression: You&apos;re naturally convincing; people believe what you say</p>
              </div>
            </div>
          </div>

          {/* Transformation & Healing */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l"><Sparkles className="w-7 h-7" aria-hidden="true" /></div>
              <div className="flex-1">
                <h3>Transformation & Healing</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>What you possess:</strong></p>
                  <ul className="space-y-1 ml-4">
                    <li>• Deep understanding of transformation</li>
                    <li>• Ability to help others evolve</li>
                    <li>• Psychological healing insight</li>
                    <li>• Ability to shed old patterns</li>
                  </ul>
                </div>
                <p className="rd-small mt-3">Expression: You help people change; they often credit you for breakthroughs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Hidden Powers */}
      <section id="powers">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal"><Eye className="w-5 h-5" aria-hidden="true" /></span>
          Hidden Powers & Abilities
        </h2>


        <p>
          These are your natural superpowers when channeled constructively. Each power has specific applications where Ashlesha natives excel.
        </p>

        {/* Powers Grid */}
        <div className="grid md:grid-cols-2 gap-6 my-8">
          <div className="rd-card rd-card--dark">
            <h4> Psychological Insight</h4>
            <p>You understand human psychology naturally without formal training.</p>
            <div className="rd-card">
              <p className="rd-small">Best Applications:</p>
              <p className="rd-small">Therapist, counselor, life coach, mentor</p>
            </div>
          </div>

          <div className="rd-card rd-card--dark">
            <h4> Strategic Thinking</h4>
            <p>You see patterns and moves that others completely miss.</p>
            <div className="rd-card">
              <p className="rd-small">Best Applications:</p>
              <p className="rd-small">Business strategy, politics, negotiation, planning</p>
            </div>
          </div>

          <div className="rd-card rd-card--dark">
            <h4> Healing Potential</h4>
            <p>You can facilitate profound transformation in others.</p>
            <div className="rd-card">
              <p className="rd-small">Best Applications:</p>
              <p className="rd-small">Healing work, counseling, teaching, mentoring</p>
            </div>
          </div>

          <div className="rd-card rd-card--dark">
            <h4> Research Ability</h4>
            <p>You naturally dig deep and uncover hidden truths.</p>
            <div className="rd-card">
              <p className="rd-small">Best Applications:</p>
              <p className="rd-small">Research, investigation, journalism, analysis</p>
            </div>
          </div>

          <div className="rd-card rd-card--dark md:col-span-2">
            <h4> Intuitive Knowing</h4>
            <p>You know things without being told—a sixth sense for truth and deception.</p>
            <div className="rd-card">
              <p className="rd-small">Best Applications:</p>
              <p className="rd-small">Intuitive guidance, spiritual teaching, counseling, advisory roles</p>
            </div>
          </div>
        </div>

        <StatsCard
          stats={[
            { label: 'Moon Stays', value: 'About 1 day' },
            { label: 'Based On', value: 'Vedic' },
            { label: 'Cost', value: 'FREE' },
          ]}
        />
      </section>

      <SectionDivider />

      {/* The Dark Side */}
      <section id="dark-side">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal"><AlertTriangle className="w-5 h-5" aria-hidden="true" /></span>
          The Dark Side: Manipulation Tendency
        </h2>


        <HighlightBox type="warning">
          <p>Ashlesha power can be misused</p>
          <p>Awareness of your shadow tendencies is your protection. Most Ashlesha manipulation is <strong>unconscious</strong>—understanding it is the first step to ethical use.</p>
        </HighlightBox>

        {/* How Manipulation Happens */}
        <div className="rd-card my-8">
          <h3>How Manipulation Happens</h3>
          <div className="space-y-3">
            <div className="rd-card flex items-center gap-4">
              <span className="rd-seal">1</span>
              <p>You observe a person&apos;s weakness or vulnerability</p>
            </div>
            <div className="rd-card flex items-center gap-4">
              <span className="rd-seal">2</span>
              <p>You understand exactly what they want or fear</p>
            </div>
            <div className="rd-card flex items-center gap-4">
              <span className="rd-seal">3</span>
              <p>You use that knowledge to influence or control them</p>
            </div>
            <div className="rd-card flex items-center gap-4">
              <span className="rd-seal">4</span>
              <p>They don&apos;t even realize they&apos;re being manipulated</p>
            </div>
          </div>
          <p className="rd-small mt-4">Why it&apos;s easy: Your natural insight makes it effortless—almost automatic.</p>
        </div>

        {/* Manipulation Patterns */}
        <div className="rd-card my-8">
          <h3>Common Manipulation Patterns</h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Pattern</th>
                  <th>Indication</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>&quot;They always agree with my ideas&quot;</td><td>Using charm to control</td></tr>
                <tr><td>&quot;People do what I suggest without questioning&quot;</td><td>Mind manipulation</td></tr>
                <tr><td>&quot;I can get anyone to do anything&quot;</td><td>Abusing persuasive power</td></tr>
                <tr><td>&quot;They&apos;re addicted to me&quot;</td><td>Creating dependency</td></tr>
                <tr><td>&quot;Nobody knows the real me&quot;</td><td>Using mystery as weapon</td></tr>
              </tbody>
            </ReadingTable>
          </div>
        </div>

        {/* Why You Might Manipulate */}
        <InfoCard title="Why You Might Manipulate (Not Always Evil)">
          <p>Understanding the root causes helps break the pattern:</p>
          <ul className="space-y-2">
            <li>• You manipulate <strong>without thinking</strong>—it&apos;s become a habit</li>
            <li>• You believe it&apos;s <strong>&quot;for their good&quot;</strong>—rationalization</li>
            <li>• You like the <strong>power feeling</strong>—ego satisfaction</li>
            <li>• You&apos;ve been <strong>hurt</strong> and use it defensively</li>
            <li>• You <strong>don&apos;t realize</strong> you&apos;re doing it—unconscious behavior</li>
          </ul>
          <p className="rd-small mt-4">Realization: Most Ashlesha manipulation is unconscious. Awareness changes everything.</p>
        </InfoCard>
      </section>

      <SectionDivider />

      {/* Ethical Use */}
      <section id="ethics">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal"><ShieldCheck className="w-5 h-5" aria-hidden="true" /></span>
          Ethical Use of Ashlesha Power
        </h2>

        <p>
          Transform your power from potential harm to genuine healing. These five rules help Ashlesha natives channel their abilities constructively.
        </p>

        {/* Five Rules */}
        <div className="space-y-6 my-8">
          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <span className="rd-seal">1</span>
              Transparency
            </h4>
            <p>Tell people what you know about them openly.</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rd-card rd-card--warn">
                <p className="rd-small rd-no"><strong>Instead of:</strong> Using their weakness against them secretly</p>
              </div>
              <div className="rd-card rd-card--good">
                <p className="rd-small rd-yes"><strong>Do:</strong> Share insights openly to help them grow</p>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <span className="rd-seal">2</span>
              Permission
            </h4>
            <p>Ask before using your knowledge to influence.</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rd-card rd-card--warn">
                <p className="rd-small rd-no"><strong>Instead of:</strong> Manipulating subtly without consent</p>
              </div>
              <div className="rd-card rd-card--good">
                <p className="rd-small rd-yes"><strong>Do:</strong> &quot;Can I offer you a perspective?&quot;</p>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <span className="rd-seal">3</span>
              Empowerment
            </h4>
            <p>Use knowledge to empower, not control.</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rd-card rd-card--warn">
                <p className="rd-small rd-no"><strong>Instead of:</strong> Making them dependent on you</p>
              </div>
              <div className="rd-card rd-card--good">
                <p className="rd-small rd-yes"><strong>Do:</strong> Teaching them to see what you see</p>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <span className="rd-seal">4</span>
              Integrity
            </h4>
            <p>Align your power with truth.</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rd-card rd-card--warn">
                <p className="rd-small rd-no"><strong>Instead of:</strong> Using psychology to deceive</p>
              </div>
              <div className="rd-card rd-card--good">
                <p className="rd-small rd-yes"><strong>Do:</strong> Using psychology to heal and guide</p>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <span className="rd-seal">5</span>
              Service
            </h4>
            <p>Use power to serve, not dominate.</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rd-card rd-card--warn">
                <p className="rd-small rd-no"><strong>Instead of:</strong> Power-over (domination)</p>
              </div>
              <div className="rd-card rd-card--good">
                <p className="rd-small rd-yes"><strong>Do:</strong> Power-with, power-for (collaboration)</p>
              </div>
            </div>
          </div>
        </div>

        <HighlightBox type="tip">
          <p>Strengthening Ethical Use</p>
          <p>Practice these daily:</p>
          <ul className="space-y-1">
            <li>• <strong>Transparency:</strong> Tell truth more, even when it&apos;s uncomfortable</li>
            <li>• <strong>Service:</strong> Help without expecting anything in return</li>
            <li>• <strong>Humility:</strong> Remember you&apos;re not all-knowing</li>
            <li>• <strong>Compassion:</strong> Feel what others feel, not just analyze</li>
          </ul>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Calculator Guide */}
      <section id="calculator-guide">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal"><Calculator className="w-5 h-5" aria-hidden="true" /></span>
          Using Our Ashlesha Calculator
        </h2>

        <InfoCard title="What You&apos;ll Discover">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p>Instant Analysis:</p>
              <ul className="space-y-1">
                <li>• Is Ashlesha your nakshatra?</li>
                <li>• Strength of serpent influence</li>
                <li>• Which planets in Ashlesha</li>
              </ul>
            </div>
            <div>
              <p>Personalized Guidance:</p>
              <ul className="space-y-1">
                <li>• Your specific hidden powers</li>
                <li>• Shadow tendencies to watch</li>
                <li>• Ethical channeling strategies</li>
              </ul>
            </div>
          </div>
        </InfoCard>

        {/* Career Recommendations */}
        <div className="rd-card my-8">
          <h4>Ideal Careers for Ashlesha</h4>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="rd-card">
              <p>Healing</p>
              <p className="rd-small">Psychology, therapy, counseling</p>
            </div>
            <div className="rd-card">
              <p>Strategy</p>
              <p className="rd-small">Business, planning, consulting</p>
            </div>
            <div className="rd-card">
              <p>Research</p>
              <p className="rd-small">Investigation, analysis, journalism</p>
            </div>
            <div className="rd-card">
              <p>Spiritual</p>
              <p className="rd-small">Teaching, mentoring, guidance</p>
            </div>
            <div className="rd-card">
              <p>Negotiation</p>
              <p className="rd-small">Mediation, diplomacy, HR</p>
            </div>
            <div className="rd-card">
              <p>Transformation</p>
              <p className="rd-small">Life coaching, mentoring</p>
            </div>
          </div>
        </div>

        <RelatedToolCard
          title="Discover Your Ashlesha Power"
          description="Check if serpent nakshatra flows through you and learn to master it wisely"
          href="/tools/nakshatra"
        />
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal"><Crown className="w-5 h-5" aria-hidden="true" /></span>
          Master Your Serpent Power
        </h2>

        <div className="rd-card">
          <p>
            Here&apos;s the truth about Ashlesha Nakshatra: You possess rare, powerful gifts. <strong>The serpent is neither evil nor good—it&apos;s powerful.</strong>
          </p>
          <p>
            What you do with that power determines your destiny.
          </p>

          {/* Outcome Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="rd-card">
              <h4>Ashlesha Masters Became:</h4>
              <ul className="space-y-2">
                <li> Greatest healers and therapists</li>
                <li> Spiritual leaders and gurus</li>
                <li> Strategic geniuses</li>
                <li> Transformational teachers</li>
                <li> Trusted advisors</li>
              </ul>
            </div>
            <div className="rd-card">
              <h4>Those Who Misused It Became:</h4>
              <ul className="space-y-2">
                <li> Manipulators and abusers</li>
                <li> Deceivers and schemers</li>
                <li> Lonely and isolated</li>
                <li> Feared and avoided</li>
                <li> Unfulfilled despite ability</li>
              </ul>
            </div>
          </div>

          <p className="text-center">
            Your choice. Your power. Your responsibility.
          </p>
        </div>

        {/* Final CTA */}
        <div className="rd-card rd-card--dark text-center mt-8">
          <h3>Discover Your Ashlesha Nakshatra Status</h3>
          <p>Check if serpent nakshatra flows through you and learn to master it wisely</p>
          <Link
            href="/tools/nakshatra"
            className="rd-btn">
            Calculate Your Ashlesha Status Now
          </Link>
        </div>
      </section>

      <SectionDivider />

      {/* Related Tools */}
      <section>
        <h2>Related Tools</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Link
            href="/tools/nakshatra"
            className="rd-card block">
            <h3>Nakshatra Calculator</h3>
            <p className="rd-small">Find your birth nakshatra and understand its influence</p>
          </Link>
          <Link
            href="/tools/kundli"
            className="rd-card block">
            <h3>Kundli Generator</h3>
            <p className="rd-small">See all planetary positions by nakshatra</p>
          </Link>
          <Link
            href="/tools/moon-sign"
            className="rd-card block">
            <h3>Moon Sign Calculator</h3>
            <p className="rd-small">Understand Moon&apos;s nakshatra and rashi</p>
          </Link>
          <Link
            href="/tools/lagna"
            className="rd-card block">
            <h3>Lagna Calculator</h3>
            <p className="rd-small">Check if your Lagna is in Ashlesha nakshatra</p>
          </Link>
        </div>

        <p className="rd-card text-center mt-8">
          Your serpent power is your gift. Use it wisely. Heal with it. Transform with it. But never abuse it.
        </p>
      </section>
    </article>
  );
}
