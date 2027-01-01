import React from 'react';
import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import {
  Crown,
  Star,
  TrendingUp,
  Clock,
  Target,
  Zap,
  CheckCircle,
  XCircle,
  Sparkles,
  Users,
  DollarSign,
  Heart,
  Briefcase,
  Home,
  Award,
  Lightbulb,
  Shield,
  Moon,
  Sun,
  Gem
} from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  StatsCard
} from '../blog-content';

interface RajYogaPostProps {
  locale: string;
}

export default function RajYogaPost({ locale }: RajYogaPostProps) {
  const rajYogas = [
    {
      number: 1,
      name: 'Panch Maha Purusha Yoga',
      subtitle: 'The King of Yogas',
      description: 'When Mars, Mercury, Jupiter, Venus, or Saturn are exalted or in own signs in certain houses',
      effect: 'Makes you a leader, successful, wealthy, respected',
      example: 'Elon Musk, Warren Buffett (likely possess variations)',
      impact: 'Highest success potential, natural leadership'
    },
    {
      number: 2,
      name: 'Gaja Kesari Yoga',
      subtitle: 'Elephant-Lion Yoga',
      description: 'Jupiter and Moon in Kendra (1st, 4th, 7th, 10th houses)',
      effect: 'Great wisdom, wealth, intelligence, respect',
      example: 'Fairly common',
      impact: 'Intelligence multiplied, quick learning, respected thinker'
    },
    {
      number: 3,
      name: 'Dharmakarmadhipati Yoga',
      subtitle: 'Spiritual-Material Balance',
      description: 'When lords of 9th and 10th houses connect or combine',
      effect: 'Spiritual success + material success together',
      example: 'Common among spiritual leaders and successful professionals',
      impact: 'Balance of spiritual and material abundance'
    },
    {
      number: 4,
      name: 'Viparita Raja Yoga',
      subtitle: 'Reverse Raj Yoga',
      description: 'When lords of 6th, 8th, or 12th houses in these houses or connect',
      effect: 'Converts obstacles into success',
      example: 'More common than Panch Maha Purusha',
      impact: 'Overcoming challenges creates strength'
    },
    {
      number: 5,
      name: 'Chamara Yoga',
      subtitle: 'Whisk Yoga',
      description: 'When all planets are in the same half of the chart',
      effect: 'Concentrated power, single-minded focus',
      example: 'Moderate frequency',
      impact: 'Laser focus, complete dedication to goals'
    },
    {
      number: 6,
      name: 'Kesari Yoga',
      subtitle: 'Lion Yoga',
      description: 'Jupiter in Kendra (1st, 4th, 7th, 10th) from Moon',
      effect: 'Authority, command, respect, wealth',
      example: 'Moderately common',
      impact: 'Natural authority figure, people listen to you'
    },
    {
      number: 7,
      name: 'Amala Yoga',
      subtitle: 'Spotless Reputation',
      description: 'Benefics in 10th house',
      effect: 'Spotless reputation, success, recognition',
      example: 'Common among successful people',
      impact: 'People trust you naturally, career success'
    },
    {
      number: 8,
      name: 'Vasumati Yoga',
      subtitle: 'Wealth Yoga',
      description: 'Benefics in 2nd, 7th, 11th houses',
      effect: 'Wealth accumulation, prosperity',
      example: 'Common among wealthy people',
      impact: 'Money flows naturally, financial ease'
    },
    {
      number: 9,
      name: 'Saraswati Yoga',
      subtitle: 'Wisdom Yoga',
      description: 'Mercury, Venus, Jupiter in specific combinations',
      effect: 'Intelligence, wit, eloquence, learning',
      example: 'Common among scholars, writers, speakers',
      impact: 'Communication excellence, intellectual power'
    },
    {
      number: 10,
      name: 'Parivartan Yoga',
      subtitle: 'Exchange Yoga',
      description: 'When lords of two houses exchange positions',
      effect: 'Powerful exchange of energies, unusual success patterns',
      example: 'Rare, very powerful when present',
      impact: 'Unique advantages, unconventional success'
    },
    {
      number: 11,
      name: 'Yoga Karaka Planets',
      subtitle: 'Natural Benefics',
      description: 'Planets that rule benefic houses for your chart',
      effect: 'Automatic advantage, house-specific success',
      example: 'Everyone has at least 1-2',
      impact: 'Natural talent in specific areas'
    },
    {
      number: 12,
      name: 'Darakaraka Yoga',
      subtitle: 'Partnership Yoga',
      description: 'Specific Venus placements indicating marriage success',
      effect: 'Harmonious marriage, partnership, relationships',
      example: 'Common, varies in strength',
      impact: 'Relationship ease, partner support'
    }
  ];

  const strategies = [
    {
      number: 1,
      title: 'Understand Your Raj Yoga Timing',
      icon: Clock,
      description: 'Use Mahadasha Calculator to find when your Raj Yoga activates.',
      tip: 'Don\'t wait for it to activate accidentally—plan for it.',
      example: 'If you know Jupiter Mahadasha starts in 2 years, prepare your major goals and plans NOW so you\'re ready when it arrives.'
    },
    {
      number: 2,
      title: 'Align Your Career with Your Raj Yoga',
      icon: Briefcase,
      description: 'Different house placements indicate different success areas.',
      tip: 'Match your career path to your Raj Yoga house.',
      example: '10th house → Career success. 4th house → Real estate. 7th house → Partnerships. 1st house → Personal brand.'
    },
    {
      number: 3,
      title: 'Take Calculated Risks During Activation',
      icon: Target,
      description: 'When your Raj Yoga is active, your success rate is highest.',
      tip: 'Start businesses, change careers, launch projects during activation.',
      example: 'Ask for promotions, make investments, take the leap during your Raj Yoga period.'
    },
    {
      number: 4,
      title: 'Strengthen Your Raj Yoga Planet',
      icon: Gem,
      description: 'Amplify your advantage through gemstones and mantras.',
      tip: 'If Jupiter creates your Raj Yoga, strengthen Jupiter.',
      example: 'Wear Yellow Sapphire, chant Jupiter mantra, donate on Thursdays, perform Jupiter pujas.'
    },
    {
      number: 5,
      title: 'Don\'t Squander Through Laziness',
      icon: Shield,
      description: 'Raj Yoga is a gift, not a guarantee.',
      tip: 'Work actively during your advantage windows.',
      example: 'People who fail with Raj Yoga usually assume success will come without effort.'
    }
  ];

  return (
    <article>
      {/* Introduction */}
      <div className="rd-card mb-12">
        <p>
          <strong>&quot;Why do some people succeed effortlessly while others struggle despite hard work?&quot;</strong>
        </p>
        <p>
          The answer might be in your birth chart. Welcome to <strong>Raj Yoga</strong>—the most coveted combination in{' '}
          <a href="https://en.wikipedia.org/wiki/Hindu_astrology" target="_blank" rel="nofollow noopener noreferrer">Vedic astrology</a>.
          These powerful{' '}
          <a href="https://en.wikipedia.org/wiki/Raja_yoga_(Hindu_astrology)" target="_blank" rel="nofollow noopener noreferrer">planetary combinations</a>{' '}
          have been studied for millennia.
        </p>
        <p>
          <Link href="/tools/raj-yoga">Raj Yoga</Link> literally means &quot;Royal Yoga&quot;—a combination of planets that creates <strong>AUTOMATIC success</strong>.
        </p>
        <div className="grid md:grid-cols-3 gap-3 mt-6">
          {[
            { icon: TrendingUp, text: 'Effortless success' },
            { icon: Sparkles, text: 'Unexpected opportunities' },
            { icon: Crown, text: 'Natural leadership' },
            { icon: DollarSign, text: 'Wealth accumulation' },
            { icon: Heart, text: 'Health & longevity' },
            { icon: Award, text: 'Fame & recognition' }
          ].map((item, idx) => (
            <div key={idx} className="rd-card flex items-center gap-2">
              <item.icon className="w-5 h-5" />
              <p className="rd-small">{item.text}</p>
            </div>
          ))}
        </div>
      </div>


      {/* Stats Card */}
      <StatsCard
        stats={[
          { label: 'Effort Multiplier', value: '10X' },
          { label: 'Types of Yogas', value: '12+' },
          { label: 'Based On', value: 'Vedic' },
          { label: 'Calculator', value: 'FREE' },
        ]}
      />

      <HighlightBox type="important">
        <p>Critical Truth:</p>
        <p>
          Having Raj Yoga doesn&apos;t mean you&apos;ll sit idle and succeed. Tradition reads it as <strong>support for the effort you make</strong>, felt most in the periods of the planets that form it.
        </p>
      </HighlightBox>

      <SectionDivider />

      {/* Section 1: What Is Raj Yoga */}
      <section id="what-is-raj-yoga">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Crown className="w-5 h-5" />
          </span>
          What Is Raj Yoga?
        </h2>

        <p>
          <strong>Raj = King/Royal. Yoga = Combination/Union.</strong> Raj Yoga is a planetary combination that creates automatic success and effortless achievement.
        </p>


        <InfoCard title="How Raj Yoga Works">
          <p>Unlike doshas (negative afflictions), Raj Yogas are <strong>positive combinations</strong> that amplify your:</p>
          <FeatureList
            items={[
              'Ability to succeed',
              'Power to attract opportunities',
              'Capacity to lead',
              'Potential for wealth',
              'Natural charisma'
            ]}
            variant="check"
          />
        </InfoCard>

        <InfoCard title="The Science Behind Raj Yoga">
          <p>Raj Yoga occurs when powerful planets combine in specific ways:</p>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="rd-card">
              <p>Strong planets in power houses</p>
              <p className="rd-small">1st, 4th, 7th, 10th houses</p>
            </div>
            <div className="rd-card">
              <p>Planets in own/exalted signs</p>
              <p className="rd-small">Maximum planetary strength</p>
            </div>
            <div className="rd-card">
              <p>Benefic planets protecting chart</p>
              <p className="rd-small">Jupiter, Venus, Mercury</p>
            </div>
            <div className="rd-card">
              <p>Specific planetary partnerships</p>
              <p className="rd-small">Raja Yoga combinations</p>
            </div>
          </div>
        </InfoCard>

        <div className="rd-card rd-card--good my-8">
          <h4>Why Some People Succeed Effortlessly</h4>
          <p>People with Raj Yoga experience:</p>
          <div className="grid md:grid-cols-2 gap-2">
            {[
              'Opportunities come naturally',
              'People want to help them',
              'Right connections at right time',
              'Good health without trying',
              'Wealth accumulation despite modest effort',
              'Recognition and respect'
            ].map((item, idx) => (
              <div key={idx} className="rd-yes flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span className="rd-small">{item}</span>
              </div>
            ))}
          </div>
          <p className="rd-yes mt-4">This isn&apos;t luck—it&apos;s planetary positioning creating advantage.</p>
        </div>

        <div className="rd-card">
          <h4>Hinglish Reality</h4>
          <p>
            &quot;Raj Yoga ka matlab yeh nahi ki aap kuch nahi karoge aur sab kuch mil jayega. Matlab aapka effort, aapka work 10 baar zyada powerful hota hai. Same business jo doosre ko 100 saal mein success dilaye, woh aapko 10 saal mein de sakte hain.&quot;
          </p>
          <p className="rd-small mt-2">
            (Translation: Raj Yoga doesn&apos;t mean you do nothing and everything comes. It means your effort is 10x more powerful. Same business that takes others 100 years can give you success in 10 years.)
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* Section 2: How to Check */}
      <section id="how-to-check">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Target className="w-5 h-5" />
          </span>
          How to Check If You Have Raj Yoga
        </h2>

        <p>
          You need your complete birth chart to identify Raj Yogas.
        </p>


        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="rd-card">
            <h4>1. Your Complete Birth Chart</h4>
            <p className="rd-small">Must show all planetary positions and houses clearly.</p>
          </div>
          <div className="rd-card">
            <h4>2. Birth Date, Time, Location</h4>
            <p className="rd-small">Precision required for accurate assessment.</p>
          </div>
        </div>

        <h3>Raj Yoga Indicators</h3>

        <div className="space-y-4 mb-8">
          {[
            { title: 'Strong 10th House', desc: '10th house = career, success, achievement. Planets here act like amplifiers for ambition. Multiple benefics in 10th = strong Raj Yoga.' },
            { title: 'Benefic Planets in Power Houses', desc: '1st, 4th, 7th, 10th houses = power positions. Jupiter, Venus, Mercury here = Raj Yoga. Sun, Moon here (strong) = Raj Yoga.' },
            { title: 'Exalted/Own Sign Planets', desc: 'Planets in their strongest positions create Raj Yoga. Jupiter in Cancer (exalted) = strong Raj Yoga. Saturn in Libra (exalted) = strong Raj Yoga.' },
            { title: 'Raja Yoga Partnerships', desc: 'Specific planet combinations create Raj Yogas. Lord of 9th in 10th house = Raja Yoga. Lord of 4th with 9th lord = Raja Yoga.' }
          ].map((indicator, idx) => (
            <div key={idx} className="rd-card">
              <h4>Indicator {idx + 1}: {indicator.title}</h4>
              <p className="rd-small">{indicator.desc}</p>
            </div>
          ))}
        </div>

        <div className="rd-card">
          <h4>Our Raj Yoga Calculator Tells You:</h4>
          <FeatureList
            items={[
              'Which Raj Yogas you have (specific names)',
              'Strength of each Raj Yoga (Mild/Moderate/Strong)',
              'Which life areas benefit most',
              'When your Raj Yogas activate',
              'How to maximize them'
            ]}
            variant="check"
          />
        </div>
      </section>

      <SectionDivider />

      {/* Section 3: The 12 Major Raj Yogas */}
      <section id="twelve-yogas">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          The 12 Major Raj Yogas Explained
        </h2>

        <p>
          Here are the most common and powerful Raj Yogas in Vedic astrology.
        </p>


        <div className="grid md:grid-cols-2 gap-4 mt-8">
          {rajYogas.map((yoga) => {

            return (
              <div key={yoga.number} className="rd-card">
                <div className="flex items-start gap-3 mb-3">
                  <span className="rd-seal">
                    {yoga.number}
                  </span>
                  <div>
                    <h4>{yoga.name}</h4>
                    <p className="rd-small">{yoga.subtitle}</p>
                  </div>
                </div>
                <div className="rd-small space-y-2">
                  <p><strong>What:</strong> {yoga.description}</p>
                  <p><strong>Effect:</strong> {yoga.effect}</p>
                  <p className="rd-small"><strong>Frequency:</strong> {yoga.example}</p>
                  <div className="rd-card mt-2">
                    <p className="rd-small">Impact: {yoga.impact}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <SectionDivider />

      {/* Section 4: Activation */}
      <section id="activation">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Zap className="w-5 h-5" />
          </span>
          How Raj Yoga Activates in Your Life
        </h2>

        <p>
          Having Raj Yoga doesn&apos;t mean instant success. It means <strong>potential</strong>.
        </p>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <InfoCard title="Requirement #1: Timing">
            <p className="rd-small">Raj Yogas activate during:</p>
            <ul className="space-y-1">
              <li>• Their own <Link href="/tools/mahadasha">Mahadasha</Link></li>
              <li>• Favorable transits</li>
              <li>• During their strengths</li>
            </ul>
          </InfoCard>
          <InfoCard title="Requirement #2: Effort">
            <p className="rd-small">Raj Yoga amplifies your effort:</p>
            <div className="rd-small space-y-1">
              <p className="rd-no"> Sitting idle = wasted potential</p>
              <p className="rd-yes"> Working smart = exponential success</p>
            </div>
          </InfoCard>
          <InfoCard title="Requirement #3: Alignment">
            <p className="rd-small">Works best when you&apos;re:</p>
            <ul className="space-y-1">
              <li>• Working toward life purpose</li>
              <li>• Aligned with talents</li>
              <li>• Acting ethically</li>
            </ul>
          </InfoCard>
        </div>

        <div>
          <ReadingTable>
            <thead>
              <tr>
                <th>Stage</th>
                <th>What Happens</th>
                <th>How to Respond</th>
              </tr>
            </thead>
            <tbody>
              {[
                { stage: 'Awareness', what: 'You discover your Raj Yoga', how: 'Accept your advantage' },
                { stage: 'Activation', what: 'Mahadasha/transits trigger it', how: 'Work actively' },
                { stage: 'Amplification', what: 'Your efforts start multiplying', how: 'Sustain focus' },
                { stage: 'Manifestation', what: 'Success appears', how: 'Maintain momentum' }
              ].map((row, idx) => (
                <tr key={row.stage}>
                  <td>{row.stage}</td>
                  <td>{row.what}</td>
                  <td>{row.how}</td>
                </tr>
              ))}
            </tbody>
          </ReadingTable>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Timing */}
      <section id="timing">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Clock className="w-5 h-5" />
          </span>
          Timing: When Your Raj Yoga Works
        </h2>

        <p>
          Raj Yogas don&apos;t work constantly. They have <strong>activation windows</strong>.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="rd-card rd-card--good">
            <h4 className="flex items-center gap-2">
              <Sun className="w-5 h-5" />
              Strong Raj Yoga Periods
            </h4>
            <div className="space-y-4">
              <div>
                <p className="rd-yes">During Mahadasha of Raj Yoga Planet</p>
                <p className="rd-small">Jupiter Mahadasha = 16 years of amplified success. This is your prime success window.</p>
              </div>
              <div>
                <p className="rd-yes">During Favorable Transits</p>
                <p className="rd-small">Saturn in 10th house = career peak. Jupiter in 10th = maximum career support.</p>
              </div>
              <div>
                <p className="rd-yes">During Antardasha (Sub-periods)</p>
                <p className="rd-small">Mercury Antardasha within Jupiter Mahadasha = intellectual success peaks.</p>
              </div>
            </div>
          </div>
          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <Moon className="w-5 h-5" />
              Weak Raj Yoga Periods
            </h4>
            <div className="space-y-4">
              <div>
                <p>During Inauspicious Transits</p>
                <p className="rd-small">Saturn retrograde (opposite of normal). These periods require more effort.</p>
              </div>
              <div>
                <p>Rahu Crossing Success Houses</p>
                <p className="rd-small">Creates confusion and misdirection. Stay grounded during these times.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 6: Maximizing */}
      <section id="maximizing">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <TrendingUp className="w-5 h-5" />
          </span>
          Maximizing Your Raj Yoga Potential
        </h2>

        <p>
          Here&apos;s how to unlock your full royal advantage:
        </p>


        <div className="space-y-6 mt-8">
          {strategies.map((strategy) => {
            const IconComponent = strategy.icon;
            return (
              <div key={strategy.number} className="rd-card">
                <div className="flex items-start gap-4">
                  <div className="rd-seal rd-seal--l">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3>
                      Strategy #{strategy.number}: {strategy.title}
                    </h3>
                    <p>{strategy.description}</p>
                    <div className="rd-card">
                      <p className="rd-small"> {strategy.tip}</p>
                      <p className="rd-small">{strategy.example}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <HighlightBox type="warning">
          <p>People with Strong Raj Yogas Who Fail:</p>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="rd-small"> Why they fail:</p>
              <ul className="space-y-1">
                <li>• Assume success without effort</li>
                <li>• Procrastinate during activation</li>
                <li>• Lack discipline or focus</li>
                <li>• Act unethically</li>
              </ul>
            </div>
            <div>
              <p className="rd-small"> Why others succeed:</p>
              <ul className="space-y-1">
                <li>• Work smarter, not just harder</li>
                <li>• Use timing strategically</li>
                <li>• Act with integrity</li>
                <li>• Maintain momentum</li>
              </ul>
            </div>
          </div>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Crown className="w-5 h-5" />
          </span>
          Conclusion: Own Your Royalty
        </h2>

        <div className="rd-card">
          <p>
            Your birth chart isn&apos;t random. It&apos;s a blueprint of your advantage.
          </p>

          <p>If you have Raj Yoga, you&apos;re positioned for:</p>
          <FeatureList
            items={[
              'Effortless success (relative to others)',
              'Natural opportunities',
              'Rapid achievement',
              'Lasting wealth',
              'Respect and recognition'
            ]}
            variant="check"
          />

          <div className="rd-card my-6">
            <p>Great advantage = great responsibility.</p>
            <p>
              Your Raj Yoga is your <strong>royal birthright</strong>—literally coded into your stars.
            </p>
          </div>

          <p className="text-center">
            The question isn&apos;t &quot;Will I succeed?&quot; The question is: &quot;How will I honor this royal advantage?&quot;
          </p>
        </div>
      </section>

      {/* CTA */}
      <div className="rd-card rd-card--dark mt-12 text-center">
        <h3> Discover Your Royal Yogas</h3>
        <p>Unlock your success potential and maximize your cosmic advantages</p>
        <Link
          href="/tools/raj-yoga"
          className="rd-btn">
          Calculate Your Raj Yoga Status →
        </Link>
      </div>

      {/* Related Tools */}
      <div className="rd-card mt-12">
        <h3>Related Tools for Complete Success Strategy</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/tools/kundli" className="rd-card">
            <h4>Kundli Generator</h4>
            <p className="rd-small">See all your yogas</p>
          </Link>
          <Link href="/tools/mahadasha" className="rd-card">
            <h4>Mahadasha Calculator</h4>
            <p className="rd-small">Know when Raj Yogas activate</p>
          </Link>
          <Link href="/tools/lagna" className="rd-card">
            <h4>Lagna Calculator</h4>
            <p className="rd-small">Ascendant supports success</p>
          </Link>
          <Link href="/tools/nakshatra" className="rd-card">
            <h4>Nakshatra Finder</h4>
            <p className="rd-small">Birth star insights</p>
          </Link>
        </div>
      </div>

      <div className="rd-card rd-card--dark my-10 text-center">
        <p className="rd-eye">Free Classical Yoga Check</p>
        <h3>Check All Raj Yogas &amp; Strength in Your Kundli</h3>
        <p className="rd-small max-w-xl mx-auto">Find Kendra–Trikona, Gaja Kesari, Panch Mahapurusha, Dhana &amp; Neecha Bhanga yogas with your Yogakaraka planet and active dasha window.</p>
        <Link href="/tools/raj-yoga" className="rd-btn">
          Open Free Raj Yoga Tool →
        </Link>
      </div>
    </article>
  );
}
