import React from 'react';
import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import {
  DollarSign,
  TrendingUp,
  Clock,
  Target,
  Gem,
  Star,
  CheckCircle,
  Home,
  Gift,
  Briefcase,
  PiggyBank,
  Wallet,
  Coins,
  Award,
  Sparkles,
  Calendar,
  ArrowUpCircle,
  ArrowDownCircle
} from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  StatsCard
} from '../blog-content';

interface WealthPredictorPostProps {
  locale: string;
}

export default function WealthPredictorPost({ locale }: WealthPredictorPostProps) {
  const dhanaYogas = [
    {
      number: 1,
      name: 'Jupiter in 11th House',
      effect: 'Automatic gains, profitable ventures, fulfilled desires',
      frequency: 'Moderate (creates consistent wealth)',
      strength: 'HIGHEST'
    },
    {
      number: 2,
      name: 'Venus in 2nd House',
      effect: 'Comfortable living, artistic income, luxury',
      frequency: 'Common (moderate wealth)',
      strength: 'HIGH'
    },
    {
      number: 3,
      name: 'Mercury + Jupiter Conjunction',
      effect: 'Business success, intellectual profits',
      frequency: 'Less common (strong wealth)',
      strength: 'HIGH'
    },
    {
      number: 4,
      name: 'Moon-Jupiter Together',
      effect: 'Emotional contentment + financial growth',
      frequency: 'Moderate (balanced wealth)',
      strength: 'MODERATE-HIGH'
    },
    {
      number: 5,
      name: 'Sun in 10th House',
      effect: 'Career wealth, professional success, authority income',
      frequency: 'Common (career-based wealth)',
      strength: 'HIGH'
    }
  ];

  const dashaWealth = [
    { dasha: 'Jupiter Dasha', potential: 'HIGHEST', bestFor: 'Business, investment, wealth growth', color: 'green' },
    { dasha: 'Venus Dasha', potential: 'HIGH', bestFor: 'Luxury, comfort, pleasure spending' },
    { dasha: 'Mercury Dasha', potential: 'HIGH', bestFor: 'Business, intellect-based earnings' },
    { dasha: 'Sun Dasha', potential: 'MODERATE', bestFor: 'Career advancement, authority' },
    { dasha: 'Moon Dasha', potential: 'MODERATE', bestFor: 'Emotional security, small gains' },
    { dasha: 'Saturn Dasha', potential: 'LOW-MODERATE', bestFor: 'Slow savings, long-term investments', color: 'gray' },
    { dasha: 'Mars Dasha', potential: 'VARIABLE', bestFor: 'Energy-driven ventures (risky)' },
    { dasha: 'Rahu Dasha', potential: 'VARIABLE', bestFor: 'Unconventional wealth (unstable)' },
    { dasha: 'Ketu Dasha', potential: 'LOW', bestFor: 'Losses, spiritual focus, detachment', color: 'gray' }
  ];

  const remedies = [
    {
      number: 1,
      title: 'Jupiter Strengthening',
      icon: Star,
      why: 'Jupiter is the planet of expansion and prosperity',
      how: [
        'Wear Yellow Sapphire (Pukhraj) - ₹3,000-15,000',
        'Chant "Om Gram Greem Graum Sah Guravay Namah" 108 times Thursdays',
        'Donate yellow items on Thursdays',
        'Perform Jupiter Puja on Thursdays'
      ]
    },
    {
      number: 2,
      title: '2nd/11th House Strengthening',
      icon: Home,
      why: 'These houses directly govern wealth',
      how: [
        'Identify 2nd/11th house lords',
        'Strengthen them through gemstones',
        'Perform specific pujas',
        'Donate their associated items'
      ]
    },
    {
      number: 3,
      title: 'Lakshmi Puja & Wealth Box',
      icon: Sparkles,
      why: 'Attracts wealth energy through spiritual practice',
      how: [
        'Perform monthly Lakshmi Puja (especially full moons)',
        'Create wealth box with turmeric, rice, coins',
        'Chant Lakshmi mantras daily',
        'Give charity regularly'
      ]
    },
    {
      number: 4,
      title: 'Timing-Based Action',
      icon: Clock,
      why: 'Taking action during favorable periods multiplies results',
      how: [
        'Identify your financial peak years (Jupiter/Venus Dasha)',
        'Start businesses during these periods',
        'Make major investments',
        'Negotiate salary increases'
      ]
    }
  ];

  return (
    <article>
      {/* Introduction */}
      <div className="rd-card mb-12">
        <p>
          <strong>&quot;Why do some people attract wealth effortlessly while I struggle financially despite hard work?&quot;</strong>
        </p>
        <p>
          The answer isn&apos;t luck. It&apos;s written in your birth chart. Your <strong>financial destiny</strong> is determined by specific planetary placements called <Link href="/tools/wealth-money-predictor">Dhana Yogas</Link> (wealth yogas).
        </p>
        <p>Wealth is not random. It follows astrological patterns.</p>
        <div className="grid md:grid-cols-5 gap-3">
          {[
            { icon: PiggyBank, label: '2nd House', desc: 'What you accumulate' },
            { icon: TrendingUp, label: '11th House', desc: 'What you gain' },
            { icon: Star, label: 'Jupiter/Venus', desc: 'Wealth generators' },
            { icon: Clock, label: 'Saturn transits', desc: 'Wealth cycles' },
            { icon: Calendar, label: 'Dasha timing', desc: 'When money flows' }
          ].map((item, idx) => (
            <div key={idx} className="rd-card text-center">
              <item.icon className="w-5 h-5 mx-auto mb-1" />
              <p className="rd-small">{item.label}</p>
              <p className="rd-small">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>


      {/* Stats Card */}
      <StatsCard
        stats={[
          { label: 'Wealth Houses', value: '3 Key' },
          { label: 'Dhana Yogas', value: '5+' },
          { label: 'Based On', value: 'Vedic' },
          { label: 'Calculator', value: 'FREE' },
        ]}
      />

      <HighlightBox type="important">
        <p>Critical Truth:</p>
        <p>You might be working harder than wealthy people but earning less because:</p>
        <ol className="space-y-1">
          <li>1. You don&apos;t know your financial peak years</li>
          <li>2. Your wealth planets aren&apos;t activated</li>
          <li>3. You&apos;re taking action in wrong periods</li>
          <li>4. You lack the Dhana yogas to sustain wealth</li>
        </ol>
      </HighlightBox>

      <SectionDivider />

      {/* Section 1: What is Financial Destiny */}
      <section id="what-is-wealth">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <DollarSign className="w-5 h-5" />
          </span>
          What is Financial Destiny in Astrology?
        </h2>

        <p>
          Your birth chart contains a <strong>complete financial roadmap</strong> if you know where to look.
        </p>


        <h3>The Money Trinity</h3>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <InfoCard title="1. Wealth Houses">
            <ul className="space-y-2">
              <li><strong>2nd House:</strong> Income, savings, family wealth</li>
              <li><strong>11th House:</strong> Gains, profits, fulfillment of desires</li>
              <li><strong>8th House:</strong> Inheritance, sudden wealth, shared resources</li>
            </ul>
          </InfoCard>
          <InfoCard title="2. Wealth Planets">
            <ul className="space-y-2">
              <li><strong>Jupiter:</strong> Expansion, luck, prosperity</li>
              <li><strong>Venus:</strong> Luxury, comfort, artistic earnings</li>
              <li><strong>Mercury:</strong> Business, commerce, trades</li>
            </ul>
          </InfoCard>
          <InfoCard title="3. Wealth Timing">
            <ul className="space-y-2">
              <li>When planets activate wealth houses</li>
              <li>When favorable transits occur</li>
              <li>When your money years arrive</li>
            </ul>
          </InfoCard>
        </div>

        <div className="rd-card">
          <h4>Hinglish Reality</h4>
          <p>
            &quot;Astrology mein wealth kabhi random nahi hota. 2nd house, 11th house, Jupiter, Venus—sab kuch specific hote hain. Agar aap apne wealth planets samjh jate ho aur timing jaante ho, toh earning sirf time ka masla hai, talent ka nahi.&quot;
          </p>
          <p className="rd-small mt-2">
            (Translation: In astrology, wealth is never random. If you understand your wealth planets and timing, earning is just a matter of time, not talent.)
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
          How to Check Your Wealth Potential
        </h2>

        <p>
          You need your complete birth chart with house placements.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="rd-card">
            <h4>1. Your Complete Birth Chart</h4>
            <p className="rd-small">Must show planetary positions in each house clearly.</p>
          </div>
          <div className="rd-card">
            <h4>2. Birth Date, Time, Location</h4>
            <p className="rd-small">Precision critical for house placements.</p>
          </div>
        </div>

        <h3>Step-by-Step Checking</h3>

        <div className="space-y-4 mb-8">
          <div className="rd-card">
            <h4>Step 1: Generate Your Birth Chart</h4>
            <p>Use our <Link href="/tools/kundli">Kundli Calculator</Link> to generate your full birth chart.</p>
          </div>
          <div className="rd-card">
            <h4>Step 2: Check Wealth Houses</h4>
            <ul className="space-y-1">
              <li>• <strong>2nd House Lord</strong> and where it&apos;s placed</li>
              <li>• <strong>11th House Lord</strong> and where it&apos;s placed</li>
              <li>• <strong>Jupiter position</strong> (which house)</li>
              <li>• <strong>Venus position</strong> (which house)</li>
            </ul>
          </div>
          <div className="rd-card">
            <h4>Step 3: Identify Dhana Yogas</h4>
            <div>
              <ReadingTable>
                <thead>
                  <tr>
                    <th>Yoga</th>
                    <th>Effect</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Jupiter in 1st/5th/9th/11th</td>
                    <td>Luck & expansion</td>
                  </tr>
                  <tr>
                    <td>Venus in 2nd/4th/7th/12th</td>
                    <td>Luxury & comfort</td>
                  </tr>
                  <tr>
                    <td>Mercury in 6th/10th</td>
                    <td>Business success</td>
                  </tr>
                  <tr>
                    <td>Moon-Jupiter together</td>
                    <td>Emotional wealth stability</td>
                  </tr>
                </tbody>
              </ReadingTable>
            </div>
          </div>
        </div>

        <div className="rd-card">
          <h4>Our Wealth Predictor Tells You:</h4>
          <FeatureList
            items={[
              'Your financial potential (score out of 100)',
              'Strongest wealth houses and planets',
              'When your financial peaks occur',
              'Best years to invest or start business',
              'Specific remedies for wealth activation'
            ]}
            variant="check"
          />
        </div>
      </section>

      <SectionDivider />

      {/* Section 3: Wealth Houses */}
      <section id="wealth-houses">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Home className="w-5 h-5" />
          </span>
          The Wealth Houses Explained
        </h2>

        <p>
          Each wealth house has a specific money meaning in your birth chart.
        </p>


        <div className="space-y-6 mt-8">
          {/* 2nd House */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Wallet className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>2nd House: Income & Accumulation</h3>
                <p>What it governs:</p>
                <div className="grid md:grid-cols-2 gap-2 mb-4">
                  {['Salary, income sources', 'Savings & financial security', 'Family inheritance', 'Wealth accumulation ability'].map((item, idx) => (
                    <div key={idx} className="rd-card">• {item}</div>
                  ))}
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="rd-card rd-card--good">
                    <p className="rd-small rd-yes"><strong>Strong 2nd house =</strong> Easy wealth accumulation</p>
                  </div>
                  <div className="rd-card rd-card--warn">
                    <p className="rd-small rd-no"><strong>Weak 2nd house =</strong> Struggle to earn/save</p>
                  </div>
                </div>
                <p className="rd-small mt-3">Remedy: Strengthen 2nd house lord through gemstone, mantra, or donation.</p>
              </div>
            </div>
          </div>

          {/* 11th House */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <TrendingUp className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>11th House: Gains & Desires</h3>
                <p>What it governs:</p>
                <div className="grid md:grid-cols-2 gap-2 mb-4">
                  {['Business profits', 'Unexpected gains', 'Fulfillment of wishes', 'Income from multiple sources'].map((item, idx) => (
                    <div key={idx} className="rd-card">• {item}</div>
                  ))}
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="rd-card rd-card--good">
                    <p className="rd-small rd-yes"><strong>Strong 11th house =</strong> Income from many directions</p>
                  </div>
                  <div className="rd-card rd-card--warn">
                    <p className="rd-small rd-no"><strong>Weak 11th house =</strong> Single income source</p>
                  </div>
                </div>
                <p className="rd-small mt-3">Remedy: Jupiter mantras, donations on Thursdays strengthen 11th.</p>
              </div>
            </div>
          </div>

          {/* 8th House */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Gift className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>8th House: Inheritance & Sudden Wealth</h3>
                <p>What it governs:</p>
                <div className="grid md:grid-cols-2 gap-2 mb-4">
                  {['Inheritance, insurance payouts', 'Sudden/unexpected wealth', 'Shared resources, marital wealth', 'Hidden assets/discoveries'].map((item, idx) => (
                    <div key={idx} className="rd-card">• {item}</div>
                  ))}
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="rd-card rd-card--good">
                    <p className="rd-small rd-yes"><strong>Strong 8th house =</strong> Unexpected financial help</p>
                  </div>
                  <div className="rd-card rd-card--warn">
                    <p className="rd-small rd-no"><strong>Weak 8th house =</strong> Inheritance disputes</p>
                  </div>
                </div>
                <p className="rd-small mt-3">Remedy: Saturn practices, respectful ancestor veneration.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 4: Dhana Yogas */}
      <section id="dhana-yogas">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Coins className="w-5 h-5" />
          </span>
          Dhana Yogas: Wealth-Generating Combinations
        </h2>

        <p>
          These are the wealth-creating planetary configurations that bring financial prosperity.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {dhanaYogas.map((yoga) => {

            return (
              <div key={yoga.number} className="rd-card">
                <div className="flex items-center gap-2 mb-3">
                  <span className="rd-seal">
                    {yoga.number}
                  </span>
                  <h4>{yoga.name}</h4>
                </div>
                <p className="rd-small">{yoga.effect}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="rd-chip">{yoga.frequency}</span>
                  <span className="rd-chip">{yoga.strength}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Financial Peak Years */}
      <section id="peak-years">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Calendar className="w-5 h-5" />
          </span>
          Your Financial Peak Years
        </h2>

        <p>
          Wealth doesn&apos;t grow evenly. It peaks during specific <Link href="/tools/mahadasha">Dasha periods</Link>.
        </p>


        <div className="my-8">
          <ReadingTable>
            <thead>
              <tr>
                <th>Dasha</th>
                <th>Wealth Potential</th>
                <th>Best For</th>
              </tr>
            </thead>
            <tbody>
              {dashaWealth.map((row, idx) => {
                return (
                  <tr key={row.dasha}>
                    <td>{row.dasha}</td>
                    <td>{row.potential}</td>
                    <td>{row.bestFor}</td>
                  </tr>
                );
              })}
            </tbody>
          </ReadingTable>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="rd-card rd-card--good">
            <h4 className="flex items-center gap-2">
              <ArrowUpCircle className="w-5 h-5" />
              During Jupiter Dasha (Coming Soon)
            </h4>
            <p className="rd-small">If Jupiter Dasha is coming in 2 years, you should:</p>
            <FeatureList
              items={[
                'Plan major investments',
                'Start business ventures',
                'Expand operations',
                'Take calculated risks'
              ]}
              variant="check"
            />
          </div>
          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <ArrowDownCircle className="w-5 h-5" />
              During Saturn Dasha
            </h4>
            <p className="rd-small">During Saturn period, focus on:</p>
            <FeatureList
              items={[
                'Save and consolidate',
                'Build long-term investments',
                'Avoid risky ventures',
                'Practice patience'
              ]}
              variant="check"
            />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 6: Remedies */}
      <section id="remedies">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Gem className="w-5 h-5" />
          </span>
          Money Remedies & Activation Strategies
        </h2>


        <div className="space-y-6 mt-8">
          {remedies.map((remedy) => {
            const IconComponent = remedy.icon;
            return (
              <div key={remedy.number} className="rd-card">
                <div className="flex items-start gap-4">
                  <div className="rd-seal rd-seal--l">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3>
                      Remedy #{remedy.number}: {remedy.title}
                    </h3>
                    <p className="rd-small"><strong>Why:</strong> {remedy.why}</p>
                    <div className="rd-card">
                      <p className="rd-small">How:</p>
                      <ul className="space-y-1">
                        {remedy.how.map((item, idx) => (
                          <li key={idx} className="rd-small flex items-start gap-2">
                            <CheckCircle className="rd-yes w-4 h-4 mt-0.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Award className="w-5 h-5" />
          </span>
          Conclusion: Attract Your Wealth
        </h2>

        <div className="rd-card">
          <p>
            Wealth is predictable. Your birth chart contains your complete financial roadmap.
          </p>

          <p>The difference between wealthy and struggling people:</p>
          <FeatureList
            items={[
              'Wealthy people understand their wealth houses',
              'Wealthy people recognize their peak years',
              'Wealthy people take action in favorable periods',
              'Wealthy people strengthen weak planets'
            ]}
            variant="check"
          />

          <div className="rd-card my-6">
            <p>You now have this knowledge.</p>
            <p>
              What you do with it determines your financial future.
            </p>
          </div>

          <HighlightBox type="tip">
            <p>Success Formula:</p>
            <p>
              <strong>Effort comes first. Remedies are for steadiness.</strong><br />
              Remedies without effort = Nothing<br />
              Effort without timing = Slower results
            </p>
          </HighlightBox>
        </div>
      </section>

      {/* CTA */}
      <div className="rd-card rd-card--dark mt-12 text-center">
        <h3> Discover Your Financial Destiny</h3>
        <p>Check your wealth potential and identify your financial peak years</p>
        <Link
          href="/tools/wealth-money-predictor"
          className="rd-btn">
          Calculate Your Wealth Potential →
        </Link>
      </div>

      {/* Related Tools */}
      <div className="rd-card mt-12">
        <h3>Related Tools for Financial Mastery</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/tools/kundli" className="rd-card">
            <h4>Kundli Generator</h4>
            <p className="rd-small">See your wealth houses</p>
          </Link>
          <Link href="/tools/mahadasha" className="rd-card">
            <h4>Mahadasha Calculator</h4>
            <p className="rd-small">Know your financial peak years</p>
          </Link>
          <Link href="/tools/raj-yoga" className="rd-card">
            <h4>Raj Yoga Calculator</h4>
            <p className="rd-small">Royal success combinations</p>
          </Link>
          <Link href="/tools/lucky-number" className="rd-card">
            <h4>Lucky Number</h4>
            <p className="rd-small">Personal power numbers</p>
          </Link>
        </div>
      </div>

      <div className="rd-card rd-card--dark my-10 text-center">
        <p className="rd-eye">Numerology Prosperity Blueprint</p>
        <h3>Discover Your Wealth Number &amp; Favorable Years</h3>
        <p className="rd-small max-w-xl mx-auto">Calculate your Wealth Number, Money Karma, ideal income paths, upcoming prosperity years, and lucky wealth elements free.</p>
        <Link href="/tools/wealth-money-predictor" className="rd-btn">
          Open Free Wealth Predictor →
        </Link>
      </div>
    </article>
  );
}
