import { Link } from '@/i18n/navigation';
import { Calculator, Clock, Flame, Gem, Heart, Hourglass, Moon, Shield, Sparkles, Star, Sun, Target, TrendingUp, Users, Zap } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
  ComparisonTable,
} from '../blog-content';

interface KundliPostProps {
  locale: string;
}

export default function KundliPost({ locale }: KundliPostProps) {
  return (
    <div className="space-y-8">
      {/* Introduction */}
      <p>
        Ever wondered why some people seem naturally lucky while others struggle? According to Vedic astrology, the answer lies in your birth chart—your <strong>Janam Kundali</strong>.
      </p>

      <p>
        Your Kundli is like a cosmic snapshot of the exact moment you took your first breath. It reveals your destiny, personality, strengths, weaknesses, and the cosmic timing of major life events.
      </p>

      <HighlightBox type="important">
        <strong>Did you know?</strong> Your <Link href="/tools/lagna">Lagna (Ascendant)</Link> determines how the world sees you, while your <Link href="/tools/moon-sign">Moon sign</Link> reveals your true emotional nature. Many people know only their Western Sun sign and have never seen the other two.
      </HighlightBox>

      <InfoCard title="What You'll Learn" icon={<Sparkles className="w-5 h-5" />}>
        <FeatureList
          variant="check"
          items={[
            'What a Kundli actually is (beyond the mystical jargon)',
            'How to read your Kundli in 5 minutes',
            'What each planetary position means for your life',
            'Why accuracy matters (and how our calculator ensures it)',
            'How to use your Kundli for major life decisions',
          ]}
        />
      </InfoCard>

      <SectionDivider />

      {/* Section 1: What is Kundli */}
      <section id="what-is-kundli">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          What is a Kundli? Understanding Your Cosmic Blueprint
        </h2>

        <p>
          A <strong>Kundli</strong> (also called Janam Kundali, Natal Chart, or Birth Chart) is a 360-degree cosmic map created for the exact moment of your birth, based on{' '}
          <a href="https://en.wikipedia.org/wiki/Hindu_astrology" target="_blank" rel="nofollow noopener noreferrer">Vedic astrology (Jyotisha)</a>.
          It shows where all 9 celestial bodies were positioned at that precise moment. This ancient science dates back over{' '}
          <a href="https://www.britannica.com/topic/astrology/Astrology-in-India" target="_blank" rel="nofollow noopener noreferrer">5,000 years</a>.
        </p>

        <InfoCard title="Think of it like this:">
          <p>
            You're born on December 15, 1990 at 2:30 PM in Mumbai. At that <em>exact second</em>, the Sun is at a certain degree in Sagittarius, the Moon is in Virgo, Jupiter is influencing your finances from Scorpio... This cosmic configuration becomes your "personality blueprint."
          </p>
        </InfoCard>


        <h3>The 12 Houses: Your Life's Domains</h3>

        <p>
          Your Kundli is divided into <strong>12 houses</strong>, each ruling a different life area:
        </p>

        <div className="grid md:grid-cols-2 gap-4 my-6">
          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <span className="rd-seal rd-seal--s">1</span>
              1st House (Lagna)
            </h4>
            <p className="rd-small">Your personality, appearance & first impressions</p>
          </div>

          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <span className="rd-seal rd-seal--s">2</span>
              2nd House
            </h4>
            <p className="rd-small">Wealth, family, speech & financial accumulation</p>
          </div>

          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <span className="rd-seal rd-seal--s">5</span>
              5th House
            </h4>
            <p className="rd-small">Creativity, romance, children & intelligence</p>
          </div>

          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <span className="rd-seal rd-seal--s">7</span>
              7th House
            </h4>
            <p className="rd-small">Marriage, partnerships & business relationships</p>
          </div>

          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <span className="rd-seal rd-seal--s">10</span>
              10th House
            </h4>
            <p className="rd-small">Career, public life & professional achievements</p>
          </div>

          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <span className="rd-seal rd-seal--s">12</span>
              12th House
            </h4>
            <p className="rd-small">Spirituality, foreign lands & subconscious mind</p>
          </div>
        </div>

        <HighlightBox type="warning">
          <strong>The 4-Minute Rule:</strong> Even a 4-minute difference in birth time shifts your entire chart. Your <Link href="/tools/lagna">Lagna</Link> changes every 2 hours, so being off by just 10 minutes can completely change your life prediction. This is why using an accurate Vedic Kundli calculator is crucial.
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 2: How to Generate */}
      <section id="how-to-generate">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Calculator className="w-5 h-5" />
          </span>
          How to Generate Your Free Kundli in 60 Seconds
        </h2>

        <h3>Step 1: Gather Your Birth Information</h3>

        <p>You'll need three pieces of data (no guessing allowed):</p>

        <FeatureList
          variant="number"
          items={[
            'Birth Date: Day, Month, Year (e.g., 15 December 1990)',
            'Birth Time: Hour & Minute (e.g., 2:30 PM) — This is most important',
            'Birth Location: City or exact latitude/longitude',
          ]}
        />

        <HighlightBox type="tip">
          Check your birth certificate or ask your parents. Hospital records are gold. If unsure about the exact time, even knowing "morning" vs "evening" helps narrow it down.
        </HighlightBox>

        <h3>Step 2: Use Our Free Calculator</h3>

        {/* CTA Card */}
        <div className="rd-card rd-card--dark text-center my-8">
          <h3>Generate Your Free Kundli Now</h3>
          <p>Enter your birth details and discover your cosmic blueprint in seconds</p>
          <Link
            href="/tools/kundli"
            className="rd-btn">
            <Calculator className="w-5 h-5" />
            Launch Kundli Generator
          </Link>
        </div>


        <h3>What You'll Receive:</h3>

        <div className="grid md:grid-cols-2 gap-4">
          <InfoCard title="Birth Chart Wheel">
            <ul className="space-y-2">
              <li>• 12 houses with planetary positions</li>
              <li>• Lagna point marked clearly</li>
              <li>• Color-coded for easy reading</li>
            </ul>
          </InfoCard>

          <InfoCard title="Planetary Table">
            <ul className="space-y-2">
              <li>• Exact degree & minutes</li>
              <li>• <Link href="/blog/nakshatra-birth-star-guide">Nakshatra (birth star)</Link> & Pada info</li>
              <li>• Strength indicators</li>
            </ul>
          </InfoCard>

          <InfoCard title="Dasha Periods">
            <ul className="space-y-2">
              <li>• Current <Link href="/tools/mahadasha">Mahadasha</Link> period</li>
              <li>• Duration remaining</li>
              <li>• Period predictions</li>
            </ul>
          </InfoCard>

          <InfoCard title="Doshas & Remedies">
            <ul className="space-y-2">
              <li>• <Link href="/tools/manglik">Manglik Dosha</Link> check</li>
              <li>• <Link href="/tools/sade-sati">Sade Sati</Link> status</li>
              <li>• <Link href="/tools/gemstone-recommender">Gemstone</Link> recommendations</li>
            </ul>
          </InfoCard>
        </div>
      </section>

      <SectionDivider />

      {/* Section 3: Reading Your Kundli */}
      <section id="reading-kundli">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Target className="w-5 h-5" />
          </span>
          Reading Your Kundli: A Beginner's Guide
        </h2>

        <p>
          Understanding your Kundli doesn't require a PhD in astrology. Here's the simplified breakdown:
        </p>

        <h3>The 4 Key Components</h3>

        <div className="space-y-4">
          <div className="rd-card rd-card--dark">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Sun className="w-6 h-6" />
              </div>
              <div>
                <h4>1. Your Lagna (Ascendant) — "How The World Sees You"</h4>
                <p className="rd-small">
                  The zodiac sign on the eastern horizon at birth. Determines your physical appearance, health, and how others perceive you. Leo Lagna = confident leader. Virgo Lagna = analytical organizer.
                </p>
              </div>
            </div>
          </div>

          <div className="rd-card rd-card--dark">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Moon className="w-6 h-6" />
              </div>
              <div>
                <h4>2. Your <Link href="/tools/moon-sign">Moon Sign (Rashi)</Link> — "Your True Emotional Self"</h4>
                <p className="rd-small">
                  Reveals your inner emotional world, what makes you happy, your subconscious patterns, and intuition. Often more accurate for daily horoscopes than Sun sign.
                </p>
              </div>
            </div>
          </div>

          <div className="rd-card rd-card--dark">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Star className="w-6 h-6" />
              </div>
              <div>
                <h4>3. Your Sun Sign — "Your Life Purpose & Ego"</h4>
                <p className="rd-small">
                  Shows your core identity, ego, father's influence, authority & power in your chart, and overall vitality & health.
                </p>
              </div>
            </div>
          </div>

          <div className="rd-card rd-card--dark">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <h4>4. Your 7th House Lord — "Marriage & Relationships"</h4>
                <p className="rd-small">
                  Indicates your partner's characteristics, marriage timing, compatibility, relationship challenges & blessings. Use our <Link href="/tools/marriage-matching">Marriage Matching</Link> calculator to check compatibility.
                </p>
              </div>
            </div>
          </div>
        </div>

        <h3>What Each Planet Represents</h3>

        <ComparisonTable
          headers={['Planet', 'Represents', 'Positive', 'Challenges']}
          rows={[
            ['Sun', 'Power, Authority', 'Leadership, Confidence', 'Ego, Arrogance'],
            ['Moon', 'Mind, Emotions', 'Intuition, Compassion', 'Moodiness'],
            ['Mercury', 'Intelligence', 'Wit, Business skills', 'Overthinking'],
            ['Venus', 'Love, Luxury', 'Charm, Romance', 'Laziness'],
            ['Mars', 'Energy, Courage', 'Drive, Athletics', 'Anger'],
            ['Jupiter', 'Wisdom, Fortune', 'Generosity, Education', 'Over-optimism'],
            ['Saturn', 'Discipline, Karma', 'Hard work, Maturity', 'Delays'],
            ['Rahu', 'Ambition', 'Innovation, Success', 'Obsession'],
            ['Ketu', 'Spirituality', 'Mysticism, Intuition', 'Isolation'],
          ]}
        />
      </section>

      <SectionDivider />

      {/* Section 4: Planetary Meanings */}
      <section id="planetary-meanings">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <TrendingUp className="w-5 h-5" />
          </span>
          Understanding Dasha Timeline
        </h2>

        <p>
          Your <Link href="/tools/mahadasha">Dasha</Link> is the cosmic timeline that governs major life events. There are 9 <Link href="/tools/mahadasha">Mahadasha</Link> periods, each lasting 6-20 years:
        </p>


        <div className="grid md:grid-cols-3 gap-4 my-8">
          {[
            { name: 'Ketu', years: 7, desc: 'Spiritual awakening' },
            { name: 'Venus', years: 20, desc: 'Love & luxury' },
            { name: 'Sun', years: 6, desc: 'Power & authority' },
            { name: 'Moon', years: 10, desc: 'Emotional growth' },
            { name: 'Mars', years: 7, desc: 'Energy & courage' },
            { name: 'Rahu', years: 18, desc: 'Ambition & gains' },
            { name: 'Jupiter', years: 16, desc: 'Wisdom & wealth' },
            { name: 'Saturn', years: 19, desc: 'Discipline & karma' },
            { name: 'Mercury', years: 17, desc: 'Intellect & learning' },
          ].map((dasha, i) => (
            <div key={i} className="rd-card">
              <div className="flex items-center justify-between mb-2">
                <span>{dasha.name}</span>
                <span className="rd-chip">{dasha.years} yrs</span>
              </div>
              <p className="rd-small">{dasha.desc}</p>
            </div>
          ))}
        </div>

        <HighlightBox type="note">
          <strong>Why This Matters:</strong> If you're struggling in your Saturn Dasha, it's not bad luck—it's a period of learning and character building. Understanding which Dasha you're in helps you make better decisions aligned with cosmic timing.
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 5: Doshas & Remedies */}
      <section id="doshas-remedies">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Shield className="w-5 h-5" />
          </span>
          Doshas, Remedies & Benefits
        </h2>

        <p>
          A <strong>Dosha</strong> is an astrological affliction in your chart. It doesn't mean your life is ruined—it means you have a challenge to overcome (and often, a hidden gift).
        </p>

        {/* Dosha Cards */}
        <div className="space-y-6">
          {/* Manglik Dosha */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l"><Flame className="w-7 h-7" aria-hidden="true" /></div>
              <div className="flex-1">
                <h3>
                  <Link href="/tools/manglik">
                    Manglik Dosha (Mars Affliction)
                  </Link>
                </h3>
                <p className="rd-small">
                  Mars positioned in 1st, 4th, 7th, 8th, or 12th house from Lagna or Moon.
                </p>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>Effects:</strong> Marriage delays, relationship conflicts</p>
                  <p className="rd-small"><strong>Remedies:</strong> Red Coral gemstone, Hanuman Puja on Tuesdays, marry another Manglik</p>
                </div>
                <p className="rd-small mt-3">About half of all charts have it when counted from the Lagna, so it is no reason to worry.</p>
              </div>
            </div>
          </div>

          {/* Sade Sati */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l"><Hourglass className="w-7 h-7" aria-hidden="true" /></div>
              <div className="flex-1">
                <h3>
                  <Link href="/tools/sade-sati">
                    Sade Sati (Saturn's 7.5-Year Cycle)
                  </Link>
                </h3>
                <p className="rd-small">
                  Saturn transits over your natal Moon & Lagna for 7.5 years total.
                </p>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>Effects:</strong> Challenges, obstacles, but also maturity & wisdom</p>
                  <p className="rd-small"><strong>Remedies:</strong> Blue Sapphire, Saturn mantra, donations on Saturdays</p>
                </div>
                <p className="rd-small mt-3">Everyone who lives long enough passes through it two or three times.</p>
              </div>
            </div>
          </div>

          {/* Kalsarp Dosha */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l"><Zap className="w-7 h-7" aria-hidden="true" /></div>
              <div className="flex-1">
                <h3>
                  <Link href="/tools/kalsarp-dosha">
                    Kalsarp Dosha
                  </Link>
                </h3>
                <p className="rd-small">
                  All planets positioned between Rahu and Ketu on the axis.
                </p>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>Effects:</strong> Delays, obstacles, but also transformation</p>
                  <p className="rd-small"><strong>Remedies:</strong> Kalsarp Puja, Hessonite gemstone, new moon fasting</p>
                </div>
                <p className="rd-small mt-3">Many successful entrepreneurs have this dosha!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Sparkles className="w-5 h-5" />
          </span>
          Your Cosmic Journey Begins
        </h2>

        <p>
          Your <strong>Kundli is your cosmic manual</strong>. It tells you who you naturally are, what your life purpose is, when major events will happen, and how to optimize your life path.
        </p>

        <StatsCard
          stats={[
            { label: 'Charts', value: 'D-1, D-9, D-10' },
            { label: 'Based On', value: 'Vedic' },
            { label: 'Cost', value: 'FREE' },
          ]}
        />


        <HighlightBox type="important">
          <strong>Remember:</strong> Your Kundli is not your destiny carved in stone. It's your cosmic blueprint showing tendencies, challenges, and hidden potentials. With awareness, remedies, and conscious living, you can absolutely shape your future.
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Related Tools */}
      <section>
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Calculator className="w-5 h-5" />
          </span>
          Continue Your Astrological Journey
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <RelatedToolCard
            title="Nakshatra Calculator"
            description="Discover your birth star—read our complete Nakshatra guide"
            href="/blog/nakshatra-birth-star-guide"
            icon={<Star className="w-6 h-6" />} />
          <RelatedToolCard
            title="Moon Sign Calculator"
            description="Understand your emotional nature"
            href="/tools/moon-sign"
            icon={<Moon className="w-6 h-6" />} />
          <RelatedToolCard
            title="Mahadasha Calculator"
            description="Know your cosmic timeline"
            href="/tools/mahadasha"
            icon={<Clock className="w-6 h-6" />} />
          <RelatedToolCard
            title="Marriage Matching"
            description="Check compatibility with your partner"
            href="/tools/marriage-matching"
            icon={<Heart className="w-6 h-6" />} />
        </div>
      </section>

      <div className="rd-card rd-card--dark my-10 text-center">
        <p className="rd-eye">Free Vedic Birth Chart</p>
        <h3>Generate Your Full Janam Kundli (D-1, D-9, D-10)</h3>
        <p className="rd-small max-w-xl mx-auto">View North &amp; South Indian charts, interactive house inspector, planetary degrees, yogas, doshas &amp; 120-year Vimshottari dasha.</p>
        <Link href="/tools/kundli" className="rd-btn">
          Open Free Kundli Tool →
        </Link>
      </div>
    </div>
  );
}
