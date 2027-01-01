import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import { Calculator, Star, Calendar, Target, Briefcase, Heart, TrendingUp, Clock, CheckCircle, Sparkles, Gift, Zap, X } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
} from '../blog-content';

interface LuckyNumberPostProps {
  locale: string;
}

export default function LuckyNumberPost({ locale }: LuckyNumberPostProps) {
  return (
    <div className="space-y-8">
      {/* Opening Hook */}
      <HighlightBox type="important">
        <p>Why Do Some People Seem Naturally Lucky?</p>
        <p>
          Often it is preparation, and noticing chances when they come. <strong>Lucky Numbers are a traditional way to choose</strong> when several dates or options are equally good.
        </p>
      </HighlightBox>

      {/* What Lucky People Do */}
      <InfoCard title="How People Use Lucky Numbers">
        <FeatureList
          items={[
            'Schedule important meetings on lucky dates',
            'Choose phone numbers & addresses aligned with luck',
            'Sign contracts during power numbers',
            'Time major decisions for maximum impact',
            'Work WITH the universe instead of against it',
          ]}
          variant="check"
        />
        <p className="rd-small mt-3">It is a tradition, not a guarantee.</p>
      </InfoCard>

      {/* Stats */}
      <StatsCard
        stats={[
          { label: 'Input', value: 'Date of birth' },
          { label: 'Lucky Numbers', value: '3' },
          { label: 'Method', value: 'Vedic' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      {/* Prominent CTA to Free Lucky Number Calculator */}
      <div className="rd-card rd-card--dark flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="rd-eye">
            {locale === 'hi' ? 'निशुल्क वैदिक टूल' : 'Free Vedic Calculator'}
          </p>
          <p>
            {locale === 'hi'
              ? 'अपनी जन्म तिथि से शुभ अंक, कैलेंडर और PNG कार्ड पाएँ'
              : 'Find Your Lucky Number by Date of Birth & 1–31 Calendar'}
          </p>
        </div>
        <Link
          href="/tools/lucky-number"
          className="rd-btn"
         >
          {locale === 'hi' ? 'शुभ अंक निकालें →' : 'Find My Lucky Numbers →'}
        </Link>
      </div>

      <SectionDivider />

      {/* Section 1: What Are Lucky Numbers */}
      <section id="what-is-lucky">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          What Are Lucky Numbers?
        </h2>


        <div className="mt-6 space-y-4">
          <p>
            Your <strong>Lucky Numbers</strong> are vibrational frequencies that naturally align with your energy. Numbers have vibrations. Your birth date, name, and life cycle all emit numerical frequencies.
          </p>

          <div className="rd-card">
            <p>
              <strong>How It Works:</strong> When you act on lucky dates/numbers that match YOUR frequency, doors open effortlessly. When you act on unlucky dates, doors stay closed—no matter how hard you push.
            </p>
          </div>
        </div>

        {/* The 3 Lucky Numbers */}
        <h3>The 3 Lucky Numbers You MUST Know</h3>

        <div className="grid md:grid-cols-3 gap-4">
          {/* Birth Number */}
          <div className="rd-card">
            <div className="rd-seal rd-seal--l mb-3">1</div>
            <h4>Birth Number</h4>
            <p className="rd-small">Life Path Number</p>
            <p className="rd-small">Your natural luck from birth date</p>
            <p className="rd-small"><strong>Best for:</strong> Personal endeavors, self-improvement</p>
          </div>

          {/* Destiny Number */}
          <div className="rd-card">
            <div className="rd-seal rd-seal--l mb-3">2</div>
            <h4>Destiny Number</h4>
            <p className="rd-small">Name Number</p>
            <p className="rd-small">Your expressed luck from name</p>
            <p className="rd-small"><strong>Best for:</strong> Professional ventures, public actions</p>
          </div>

          {/* Personal Year */}
          <div className="rd-card">
            <div className="rd-seal rd-seal--l mb-3">3</div>
            <h4>Personal Year</h4>
            <p className="rd-small">Current Year Number</p>
            <p className="rd-small">Your yearly luck (changes annually)</p>
            <p className="rd-small"><strong>Best for:</strong> Major life changes this year</p>
          </div>
        </div>

        <HighlightBox type="tip">
          <p>
            <strong>Key Truth:</strong> Lucky numbers don&apos;t mean everything happens automatically. Numbers provide <em>favorable timing</em> for your actions. Right number + right action = Success. Right number + wrong action = Still nothing.
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 2: How to Calculate */}
      <section id="how-to-calculate">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Calculator className="w-5 h-5" />
          </span>
          How to Calculate Your Numbers
        </h2>


        <div className="mt-6 space-y-6">
          {/* Step 1: Birth Number */}
          <div className="rd-card">
            <h3 className="flex items-center gap-2">
              <span className="rd-seal">1</span>
              Find Your Birth Number (Life Path)
            </h3>
            <p className="rd-small"><strong>Example:</strong> Born December 15, 1990</p>
            <div className="rd-card">
              <p>Month: 12 = 1 + 2 = <strong>3</strong></p>
              <p>Day: 15 = 1 + 5 = <strong>6</strong></p>
              <p>Year: 1990 = 1+9+9+0 = 19 = 1+9 = 10 = 1+0 = <strong>1</strong></p>
              <p className="mt-2">Total: 3 + 6 + 1 = 10 = 1+0 = <strong>Birth Number = 1</strong></p>
            </div>
          </div>

          {/* Step 2: Destiny Number */}
          <div className="rd-card">
            <h3 className="flex items-center gap-2">
              <span className="rd-seal">2</span>
              Find Your Destiny Number (Name)
            </h3>
            <p className="rd-small"><strong>Example:</strong> JOHN SMITH</p>
            <div className="rd-card">
              <p>J=1, O=6, H=8, N=5 | S=1, M=4, I=9, T=2, H=8</p>
              <p className="mt-2">Total: 1+6+8+5+1+4+9+2+8 = 44 = 4+4 = <strong>Destiny Number = 8</strong></p>
            </div>
          </div>

          {/* Step 3: Personal Year */}
          <div className="rd-card">
            <h3 className="flex items-center gap-2">
              <span className="rd-seal">3</span>
              Find Your Personal Year Number (2026)
            </h3>
            <p className="rd-small"><strong>Example:</strong> Born December 15, checking for 2026</p>
            <div className="rd-card">
              <p>Month: 12 = 1 + 2 = <strong>3</strong></p>
              <p>Day: 15 = 1 + 5 = <strong>6</strong></p>
              <p>Year: 2026 = 2+0+2+6 = <strong>10 = 1</strong></p>
              <p className="mt-2">Total: 3 + 6 + 1 = 10 = 1+0 = <strong>Personal Year = 1</strong></p>
            </div>
            <p className="rd-small mt-3">Note: Personal Year changes every January 1st!</p>
          </div>
        </div>

        {/* Calculator CTA */}
        <RelatedToolCard
          title="Lucky Number Calculator"
          description="Enter your birth date and name. Get all 3 lucky numbers plus your lucky calendar for the year."
          href="/tools/lucky-number"
          icon={<Calculator className="w-6 h-6" />} />
      </section>

      <SectionDivider />

      {/* Section 3: Lucky Dates Calendar */}
      <section id="lucky-dates">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Calendar className="w-5 h-5" />
          </span>
          Lucky Dates Calendar System
        </h2>


        {/* Daily Luck Table */}
        <h3>Daily Luck by Number</h3>

        <div>
          <ReadingTable>
            <thead>
              <tr>
                <th>Number</th>
                <th>Lucky Dates (Each Month)</th>
                <th>Energy/Vibe</th>
              </tr>
            </thead>
            <tbody>
              {[
                { num: '1', dates: '1st, 10th, 19th, 28th', vibe: 'Initiation, new beginnings' },
                { num: '2', dates: '2nd, 11th, 20th, 29th', vibe: 'Cooperation, partnerships' },
                { num: '3', dates: '3rd, 12th, 21st, 30th', vibe: 'Creativity, communication' },
                { num: '4', dates: '4th, 13th, 22nd, 31st', vibe: 'Foundation, structure' },
                { num: '5', dates: '5th, 14th, 23rd', vibe: 'Freedom, change, adventure' },
                { num: '6', dates: '6th, 15th, 24th', vibe: 'Harmony, family, service' },
                { num: '7', dates: '7th, 16th, 25th', vibe: 'Analysis, spirituality' },
                { num: '8', dates: '8th, 17th, 26th', vibe: 'Power, money, authority' },
                { num: '9', dates: '9th, 18th, 27th', vibe: 'Completion, wisdom' },
              ].map((row, i) => (
                <tr key={i}>
                  <td>{row.num}</td>
                  <td>{row.dates}</td>
                  <td>{row.vibe}</td>
                </tr>
              ))}
            </tbody>
          </ReadingTable>
        </div>

        {/* Weekly Luck */}
        <h3>Weekly Luck by Day</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {[
            { day: 'Sunday', num: '1', energy: 'Leadership', icon: '' },
            { day: 'Monday', num: '2', energy: 'Diplomacy', icon: '' },
            { day: 'Tuesday', num: '3', energy: 'Communication', icon: '' },
            { day: 'Wednesday', num: '4', energy: 'Mental work', icon: '' },
            { day: 'Thursday', num: '5', energy: 'Expansion', icon: '' },
            { day: 'Friday', num: '6', energy: 'Romance', icon: '' },
            { day: 'Saturday', num: '7', energy: 'Spirituality', icon: '' },
          ].map((item, i) => (
            <div key={i} className="rd-card text-center">
              <div className="rd-big mb-1">{item.icon}</div>
              <p className="rd-small">{item.day}</p>
              <p>{item.num}</p>
              <p className="rd-small">{item.energy}</p>
            </div>
          ))}
        </div>

        <HighlightBox type="tip">
          <p>
            <strong>Strategy:</strong> If your number is 1, Sundays amplify your luck. If your number is 6, Fridays are best for romance and harmony decisions.
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 4: Using Lucky Numbers */}
      <section id="using-numbers">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Target className="w-5 h-5" />
          </span>
          Using Lucky Numbers for Decisions
        </h2>


        <div className="mt-6">
          <p>
            Lucky Numbers aren&apos;t about passive luck. They&apos;re about <strong>strategic timing</strong>. Schedule important life decisions on YOUR lucky dates for maximum impact.
          </p>

          {/* Decision Timing Table */}
          <div className="mb-6">
            <ReadingTable>
              <thead>
                <tr>
                  <th>Decision</th>
                  <th>Best Timing</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { decision: 'Job Interview', timing: 'Your lucky date + lucky day of week' },
                  { decision: 'Propose Marriage', timing: 'Lucky date + Friday (romance)' },
                  { decision: 'Sign Contract', timing: 'Your lucky date + early morning' },
                  { decision: 'Start Business', timing: 'Lucky date + Thursday (expansion)' },
                  { decision: 'Buy Property', timing: 'Lucky date + Number 8 day (wealth)' },
                  { decision: 'Important Meeting', timing: 'Your lucky date + favorable hour' },
                ].map((row, i) => (
                  <tr key={i}>
                    <td>{row.decision}</td>
                    <td>{row.timing}</td>
                  </tr>
                ))}
              </tbody>
            </ReadingTable>
          </div>

          {/* Example Strategy */}
          <div className="rd-card">
            <h3>Example: Person with Lucky Numbers 3, 6, 9</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rd-card">
                <p className="rd-yes flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" /> BEST Times to Act
                </p>
                <ul className="space-y-1">
                  <li>• 3rd, 12th, 21st, 30th (number 3)</li>
                  <li>• 6th, 15th, 24th (number 6)</li>
                  <li>• 9th, 18th, 27th (number 9)</li>
                  <li>• Fridays especially good (day 6)</li>
                </ul>
              </div>
              <div className="rd-card">
                <p className="rd-no flex items-center gap-2">
                  <X className="w-4 h-4 rd-no" aria-hidden="true" /> AVOID for Major Decisions
                </p>
                <ul className="space-y-1">
                  <li>• Number 4, 5, 7, 8 dates</li>
                  <li>• Should do routine work only</li>
                  <li>• Don&apos;t start new ventures</li>
                  <li>• Handle paperwork instead</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Real-Life Applications */}
      <section id="applications">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <TrendingUp className="w-5 h-5" />
          </span>
          Real-Life Applications
        </h2>


        <div className="mt-6 grid md:grid-cols-2 gap-4">
          {/* Application 1: Job Interviews */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Briefcase className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3>Job Interviews</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>Traditional:</strong> Take first available time</p>
                  <p className="rd-small"><strong>Lucky approach:</strong> Request YOUR lucky date, schedule morning</p>
                  <p className="rd-small rd-yes">Prepare well either way. That matters most.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Application 2: Business Launch */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3>Business Launches</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small">Launch on: Personal Year Number date</p>
                  <p className="rd-small">+ Business Name&apos;s Destiny Number date</p>
                  <p className="rd-small">+ Thursday (Jupiter expansion)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Application 3: Marriage Proposals */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Heart className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3>Marriage Proposals</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small">Propose on: Friday (love & harmony)</p>
                  <p className="rd-small">+ Your lucky date</p>
                  <p className="rd-small">+ Partner&apos;s lucky date (if both align)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Application 4: Financial Decisions */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Gift className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3>Financial Decisions</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small">Buy property/invest on: Number 8 dates</p>
                  <p className="rd-small">+ Your lucky dates</p>
                  <p className="rd-small">+ Jupiter-ruled Thursday</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <HighlightBox type="important">
          <p>
            <strong>The difference between lucky and unlucky people isn&apos;t talent. It&apos;s timing.</strong> When your vibration aligns with the universe&apos;s vibration that day, doors open effortlessly.
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Sparkles className="w-5 h-5" />
          </span>
          Align With Fortune
        </h2>

        <div className="rd-card rd-card--dark">
          <h3>Here&apos;s the Truth About Lucky Numbers</h3>
          <p>
            They&apos;re not magic. They&apos;re <strong>a tradition built on your birth date</strong>. They help you choose. They do not decide what happens.
          </p>

          <div className="rd-card mb-6">
            <p>People most often use Lucky Numbers when choosing for:</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                'Career progression',
                'Relationship success',
                'Financial gains',
                'Goal achievement',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span className="rd-small">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-center">
            Stop fighting the calendar. Start working WITH it.
          </p>
        </div>

        {/* Final CTA */}
        <div className="mt-8 text-center">
          <Link
            href="/tools/lucky-number"
            className="rd-btn">
            <Zap className="w-5 h-5" />
            Calculate Your Lucky Numbers Now
          </Link>
          <p className="rd-small mt-3">Free • Instant Results • No Registration</p>
        </div>

        {/* Related Tools */}
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <RelatedToolCard
            title="Life Path Number Calculator"
            description="Discover your core vibrational frequency from your birth date"
            href="/tools/life-path-number"
            icon={<Calculator className="w-6 h-6" />} />
          <RelatedToolCard
            title="Destiny Number Calculator"
            description="Decode your name&apos;s numerological power"
            href="/tools/destiny-number"
            icon={<Star className="w-6 h-6" />} />
        </div>
      </section>
    </div>
  );
}
