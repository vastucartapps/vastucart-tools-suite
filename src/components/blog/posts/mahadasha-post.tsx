import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import { Calculator, Clock, Star, TrendingUp, Calendar, Sparkles, Target, Shield, Zap, Heart } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
  ComparisonTable,
} from '../blog-content';

interface MahadashaPostProps {
  locale: string;
}

export default function MahadashaPost({ locale }: MahadashaPostProps) {
  return (
    <div className="space-y-8">
      {/* Introduction */}
      <div>
        <p>
          Ever notice how some years feel effortless while others feel like constant struggle?
          How sometimes doors open mysteriously while other times every effort hits resistance?
        </p>

        <p>
          The reason isn't random luck or coincidence.
        </p>

        <p>
          <strong>It's your Mahadasha</strong>—the planetary period you're currently experiencing.
        </p>

        <HighlightBox type="important">
          <h4 className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Critical Truth
          </h4>
          <p>
            You could be the most hardworking, intelligent person alive, but if you're in Saturn's Mahadasha, Saturn will test you first before rewarding you. Conversely, during Jupiter's Mahadasha, opportunities seem to find you effortlessly.
          </p>
        </HighlightBox>

        <p>
          This is not superstition—this is <strong>cosmic timing</strong>.
        </p>
      </div>

      <StatsCard
        stats={[
          { label: 'Total Cycle', value: '120 Years' },
          { label: 'Mahadashas', value: '9' },
          { label: 'Period Range', value: '6-20 Yrs' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      <SectionDivider />

      {/* Section 1: What Is Mahadasha */}
      <section id="what-is-mahadasha">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          What Is Mahadasha?
        </h2>

        <div className="mb-6">
          <p>
            Your <strong>Mahadasha (Great Period)</strong> is a major planetary period that governs your life experiences for years at a time.
          </p>

          <p>
            In{' '}
            <a href="https://en.wikipedia.org/wiki/Hindu_astrology" target="_blank" rel="nofollow noopener noreferrer">Vedic astrology</a>,
            every birth chart follows a <strong>120-year cycle</strong> called the{' '}
            <a href="https://en.wikipedia.org/wiki/Dasha_(astrology)" target="_blank" rel="nofollow noopener noreferrer">Vimsottari Dasha system</a>.
            This cycle is divided into 9 planetary periods (Mahadashas), each lasting anywhere from 6 to 20 years depending on which planet rules that period.
          </p>
        </div>

        <div className="rd-card mb-6">
          <h3>The Vimsottari Dasha Sequence</h3>
          <p className="rd-small">The 9 planets rule Mahadashas in this fixed order:</p>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="rd-card">
              <p>1. Ketu</p>
              <p className="rd-small">6 years</p>
            </div>
            <div className="rd-card">
              <p>2. Venus</p>
              <p className="rd-small">20 years</p>
            </div>
            <div className="rd-card">
              <p>3. Sun</p>
              <p className="rd-small">6 years</p>
            </div>
            <div className="rd-card">
              <p>4. Moon</p>
              <p className="rd-small">10 years</p>
            </div>
            <div className="rd-card">
              <p>5. Mars</p>
              <p className="rd-small">7 years</p>
            </div>
            <div className="rd-card">
              <p>6. Rahu</p>
              <p className="rd-small">18 years</p>
            </div>
            <div className="rd-card">
              <p>7. Jupiter</p>
              <p className="rd-small">16 years</p>
            </div>
            <div className="rd-card">
              <p>8. Saturn</p>
              <p className="rd-small">19 years</p>
            </div>
            <div className="rd-card">
              <p>9. Mercury</p>
              <p className="rd-small">17 years</p>
            </div>
          </div>
          <p className="rd-small mt-4 text-center">Total: 120 years</p>
        </div>

        <HighlightBox type="note">
          <h4>Why Mahadasha Matters</h4>
          <p>Your <strong>Mahadasha is the "season of life" you're currently in.</strong></p>
          <p>Just as spring brings growth and autumn brings harvest, each Mahadasha brings specific energies, opportunities, and challenges.</p>
          <ul className="space-y-1 mb-0 mt-3">
            <li>That planet's positive qualities AMPLIFY (easier access to its gifts)</li>
            <li>That planet's negative qualities also SURFACE (you face its lessons)</li>
            <li>Life events are timed according to that planet's nature</li>
            <li>Your success depends on aligning with that planet's energy</li>
          </ul>
        </HighlightBox>

      </section>

      <SectionDivider />

      {/* Section 2: How to Calculate */}
      <section id="how-to-calculate">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Calculator className="w-5 h-5" />
          </span>
          How to Calculate Your Mahadasha
        </h2>

        <div className="mb-6">
          <p>
            Your Mahadasha is calculated from your <strong>birth chart's Moon position</strong> using the Vimsottari Dasha system.
          </p>
        </div>

        <div className="rd-card mb-6">
          <h3>What You Need</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rd-card">
              <div className="flex items-start gap-3">
                <div className="rd-seal">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p>Exact Birth Date, Time & Location</p>
                  <p className="rd-small">Same accuracy as Lagna/birth chart—even 15 minutes matters</p>
                </div>
              </div>
            </div>
            <div className="rd-card">
              <div className="flex items-start gap-3">
                <div className="rd-seal">
                  <Star className="w-5 h-5" />
                </div>
                <div>
                  <p>Your Moon's Nakshatra</p>
                  <p className="rd-small">Moon must be in a specific Nakshatra to determine starting Mahadasha</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rd-card rd-card--dark text-center my-8">
          <h3>Discover Your Current Mahadasha</h3>
          <p className="max-w-2xl mx-auto">
            See which planetary period governs your life right now and what comes next
          </p>
          <Link
            href="/tools/mahadasha"
            className="rd-btn">
            Calculate Your Mahadasha
          </Link>
        </div>

        <div className="rd-card mb-6">
          <h3>What the Calculator Returns</h3>
          <FeatureList
            variant="check"
            items={[
              'Your current Mahadasha (planet + remaining years)',
              'Remaining time in current Dasha',
              'When your next Mahadasha begins',
              'Timeline of all 9 Mahadashas from birth to age 120',
              'Sub-Dasha breakdown (finer detail within current Dasha)',
            ]}
          />
          <p className="rd-small mt-4">
            <strong>Pro Tip:</strong> Get your complete <Link href="/tools/kundli">Kundli</Link> to see your Moon's exact Nakshatra and all planetary Dasha sequences from birth.
          </p>
        </div>

      </section>

      <SectionDivider />

      {/* Section 3: The 9 Mahadasha Periods */}
      <section id="9-dashas">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <TrendingUp className="w-5 h-5" />
          </span>
          The 9 Mahadasha Periods Explained
        </h2>

        <p>
          Here's what each Mahadasha brings into your life.
        </p>

        {/* Ketu */}
        <div className="rd-card mb-4">
          <div className="flex items-start gap-4">
            <div className="rd-seal rd-seal--l">
              1
            </div>
            <div className="flex-1">
              <h3>Ketu Mahadasha (6 years)</h3>
              <div className="rd-card space-y-2">
                <p className="rd-small"><strong>Theme:</strong> Spiritual awakening, detachment, past karma clearing</p>
                <p className="rd-small"><strong>Challenges:</strong> Confusion, isolation, sudden upheavals</p>
                <p className="rd-small"><strong>Best For:</strong> Spiritual pursuit, releasing attachments, meditation</p>
              </div>
            </div>
          </div>
        </div>

        {/* Venus */}
        <div className="rd-card mb-4">
          <div className="flex items-start gap-4">
            <div className="rd-seal rd-seal--l">
              2
            </div>
            <div className="flex-1">
              <h3>
                <Link href="/tools/mahadasha">
                  Venus Mahadasha (20 years)
                </Link>
              </h3>
              <div className="rd-card space-y-2">
                <p className="rd-small"><strong>Theme:</strong> Luxury, love, creativity, relationships, pleasure</p>
                <p className="rd-small"><strong>Gifts:</strong> Easy attraction, financial prosperity, creative expression</p>
                <p className="rd-small"><strong>Life Events:</strong> Marriage, business success, wealth, artistic flourishing</p>
              </div>
              <p className="rd-small mt-3">Venus Dasha is the longest and often the most prosperous period for love and wealth.</p>
            </div>
          </div>
        </div>

        {/* Sun, Moon, Mars, Rahu, Jupiter, Saturn, Mercury cards follow same pattern */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {/* Sun */}
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="rd-seal">3</div>
              <h4>Sun Mahadasha (6 yrs)</h4>
            </div>
            <p className="rd-small"><strong>Theme:</strong> Authority, leadership, career power</p>
            <p className="rd-small">Peak career opportunities, promotion, recognition. Watch for ego conflicts.</p>
          </div>

          {/* Moon */}
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="rd-seal">4</div>
              <h4>
                <Link href="/tools/moon-sign">
                  Moon Mahadasha (10 yrs)
                </Link>
              </h4>
            </div>
            <p className="rd-small"><strong>Theme:</strong> Emotions, family, nurturing</p>
            <p className="rd-small">Family expansion, real estate, emotional growth. Strong family bonds.</p>
          </div>

          {/* Mars */}
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="rd-seal">5</div>
              <h4>Mars Mahadasha (7 yrs)</h4>
            </div>
            <p className="rd-small"><strong>Theme:</strong> Courage, action, achievement</p>
            <p className="rd-small">Bold initiatives, entrepreneurship, competitive wins. Watch for conflicts.</p>
          </div>

          {/* Rahu */}
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="rd-seal">6</div>
              <h4>Rahu Mahadasha (18 yrs)</h4>
            </div>
            <p className="rd-small"><strong>Theme:</strong> Ambition, innovation, desire</p>
            <p className="rd-small">Unexpected opportunities, foreign connections, unconventional success.</p>
          </div>

          {/* Jupiter */}
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="rd-seal">7</div>
              <h4>Jupiter Mahadasha (16 yrs)</h4>
            </div>
            <p className="rd-small"><strong>Theme:</strong> Wisdom, expansion, luck</p>
            <p className="rd-small">Continuous good fortune, education, prosperity, spiritual growth.</p>
          </div>

          {/* Saturn */}
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="rd-seal">8</div>
              <h4>
                <Link href="/tools/sade-sati">
                  Saturn Mahadasha (19 yrs)
                </Link>
              </h4>
            </div>
            <p className="rd-small"><strong>Theme:</strong> Discipline, hard work, karma</p>
            <p className="rd-small">Testing period. Slow but solid success through effort and patience.</p>
          </div>

          {/* Mercury */}
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="rd-seal">9</div>
              <h4>Mercury Mahadasha (17 yrs)</h4>
            </div>
            <p className="rd-small"><strong>Theme:</strong> Communication, intellect, business</p>
            <p className="rd-small">Trade success, peak communication skills, learning and teaching.</p>
          </div>
        </div>

      </section>

      <SectionDivider />

      {/* Section 4: Your Current Dasha */}
      <section id="current-dasha">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Target className="w-5 h-5" />
          </span>
          Your Current Dasha: What It Means
        </h2>

        <p>
          Knowing your <strong>current Mahadasha is like knowing the weather forecast for the next 6-20 years.</strong>
        </p>

        <div className="rd-card mb-6">
          <h3>How to Use This Knowledge</h3>
          <div className="space-y-4">
            <div className="rd-card">
              <h4>1. Understanding Your Current Struggles & Successes</h4>
              <ul className="space-y-1">
                <li>If you're in <strong>Saturn Dasha</strong> and facing hardship → This is expected, not a failure</li>
                <li>If you're in <strong>Jupiter Dasha</strong> and doors open → Align with this luck</li>
                <li>If you're in <strong>Venus Dasha</strong> and relationships matter → Invest in them</li>
              </ul>
            </div>
            <div className="rd-card">
              <h4>2. Timing Major Life Decisions</h4>
              <div className="rd-small space-y-1">
                <p><strong>Bad timing:</strong> Starting risky business in Saturn Dasha (unless Saturn well-placed)</p>
                <p><strong>Good timing:</strong> Taking creative risk in Venus Dasha (if Venus well-placed)</p>
              </div>
            </div>
            <div className="rd-card">
              <h4>3. Preparing for Transitions</h4>
              <p className="rd-small">Each Mahadasha has a <strong>transition phase</strong> (last 1-2 years) where the next Dasha's energy starts entering.</p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Life Events & Timing */}
      <section id="life-events">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Heart className="w-5 h-5" />
          </span>
          Life Events & Dasha Timing
        </h2>

        <p>
          Vedic astrology uses Mahadasha to predict <strong>when major life events occur</strong>, not just that they will occur.
        </p>

        <div className="rd-card mb-6">
          <h3>Marriage Timing by Mahadasha</h3>
          <div className="rd-card">
            <ReadingTable>
              <thead>
                <tr>
                  <th>Mahadasha</th>
                  <th>Likelihood</th>
                  <th>Conditions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Venus</td>
                  <td>Very High</td>
                  <td>Venus is planet of love & partnership</td>
                </tr>
                <tr>
                  <td>Moon</td>
                  <td>Very High</td>
                  <td>Moon rules family/emotions</td>
                </tr>
                <tr>
                  <td>Jupiter</td>
                  <td>Very High</td>
                  <td>Expansion includes family</td>
                </tr>
                <tr>
                  <td>Saturn</td>
                  <td>Low</td>
                  <td>Delays; but lasting if it happens</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
          <p className="rd-small mt-3">
            Use our <Link href="/tools/marriage-matching">Marriage Matching tool</Link> to check compatibility along with Dasha timing.
          </p>
        </div>

        <div className="rd-card mb-6">
          <h3>Wealth/Financial Success Timing</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="rd-card">
              <p className="rd-yes">Excellent</p>
              <p className="rd-small">Venus, Jupiter, Mercury Dashas</p>
            </div>
            <div className="rd-card">
              <p>Good (Slow)</p>
              <p className="rd-small">Saturn Dasha - lasting wealth through discipline</p>
            </div>
            <div className="rd-card">
              <p>Good (Unconventional)</p>
              <p className="rd-small">Rahu Dasha - rapid gains through risk</p>
            </div>
            <div className="rd-card">
              <p className="rd-no">Low</p>
              <p className="rd-small">Ketu Dasha - better for renunciation</p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 6: Sub-Dashas */}
      <section id="sub-dashas">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Zap className="w-5 h-5" />
          </span>
          Sub-Dashas: Zooming Into Your Current Period
        </h2>

        <p>
          Your Mahadasha (6-20 years) is further divided into <strong>9 sub-periods called Antardasha (Bhukti)</strong>.
        </p>

        <div className="rd-card mb-6">
          <h3>Example: Venus Mahadasha (20 years total)</h3>
          <p className="rd-small">Divided into 9 sub-periods:</p>
          <div className="space-y-2">
            <div className="rd-card">
              <strong>Venus in Venus</strong> (3.2 years) — Strong Venus energy
            </div>
            <div className="rd-card">
              <strong>Sun in Venus</strong> (0.6 years) — Career within love/creativity
            </div>
            <div className="rd-card">
              <strong>Moon in Venus</strong> (1 year) — Emotional relationships
            </div>
            <div className="rd-card">
              <strong>Saturn in Venus</strong> (1.9 years) — Relationship tests
            </div>
            <p className="rd-small mt-2">... and 5 more sub-periods</p>
          </div>
        </div>

        <HighlightBox type="tip">
          <h4>How Sub-Dashas Refine Predictions</h4>
          <ul className="space-y-1 mb-0">
            <li>Your <strong>Mahadasha</strong> tells you the <strong>season</strong></li>
            <li>Your <strong>Antardasha</strong> tells you the <strong>week</strong></li>
            <li>Your <strong>Pratiantar Dasha</strong> tells you the <strong>day</strong></li>
          </ul>
          <p className="rd-small mt-3">For major decisions, astrologers check all three layers for precision.</p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Sparkles className="w-5 h-5" />
          </span>
          Align With Cosmic Timing
        </h2>

        <div className="mb-6">
          <p>
            Your <strong>Mahadasha is your cosmic roadmap for the next 6-20 years.</strong>
          </p>

          <p>
            It's not about blind fate—it's about <strong>awareness and alignment</strong>.
          </p>

          <HighlightBox type="tip">
            <h4>The Power of Knowing</h4>
            <p>When you know:</p>
            <FeatureList
              variant="star"
              items={[
                'Which planet currently governs your life',
                'What that planet naturally brings',
                'How long this period lasts',
                'When it transitions to the next',
              ]}
            />
            <p className="mt-4">
              You stop asking <em>"Why is this happening?"</em> and start asking <em>"How can I make the most of this season?"</em>
            </p>
          </HighlightBox>
        </div>

        <div className="rd-card rd-card--dark text-center my-8">
          <h3>Know Your Cosmic Timeline Now</h3>
          <p className="max-w-2xl mx-auto">
            Discover which Mahadasha you're in and what the next 20 years hold
          </p>
          <Link
            href="/tools/mahadasha"
            className="rd-btn">
            Calculate Your Mahadasha (Dasha Timeline)
          </Link>
        </div>


        {/* Related Tools */}
        <div className="mt-8">
          <h3>Related Tools for Complete Understanding</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <RelatedToolCard
              title="Kundli Generator"
              description="See all Dashas + planets in full chart"
              href="/tools/kundli"
              icon=""
            />
            <RelatedToolCard
              title="Sade Sati Calculator"
              description="Check if Saturn Dasha overlaps with Sade Sati"
              href="/tools/sade-sati"
              icon=""
            />
            <RelatedToolCard
              title="Nakshatra Calculator"
              description="Find your Moon's Nakshatra (basis of Dasha)"
              href="/tools/nakshatra"
              icon=""
            />
            <RelatedToolCard
              title="Lagna Calculator"
              description="See how Dasha affects your ascendant house"
              href="/tools/lagna"
              icon=""
            />
          </div>
        </div>
      </section>

      <div className="rd-card rd-card--dark my-10 text-center">
        <p className="rd-eye">120-Year Vimshottari Timeline</p>
        <h3>Calculate Your Mahadasha &amp; Antardasha Periods</h3>
        <p className="rd-small max-w-xl mx-auto">Check your exact birth-balance dasha, active planetary period, and expand all 9 Mahadashas into Antardasha sub-periods.</p>
        <Link href="/tools/mahadasha" className="rd-btn">
          Open Free Mahadasha Tool →
        </Link>
      </div>
    </div>
  );
}
