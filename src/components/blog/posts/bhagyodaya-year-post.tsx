import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import { Calculator, Calendar, TrendingUp, Briefcase, Heart, Home, BookOpen, Sparkles, Star, Zap, RefreshCw, Target, CheckCircle, XCircle } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
} from '../blog-content';

interface BhagyodayaYearPostProps {
  locale: string;
}

export default function BhagyodayaYearPost({ locale }: BhagyodayaYearPostProps) {
  return (
    <div className="space-y-8">
      {/* Opening Hook */}
      <HighlightBox type="important">
        <p>Is This Year Lucky For You?</p>
        <p>
          According to numerology, <strong>every year has a unique vibration</strong> that aligns differently with YOUR personal energy. Some years are naturally lucky for you. Others require patience.
        </p>
      </HighlightBox>

      {/* Benefits */}
      <InfoCard title="Understanding Your Bhagyodaya Year Helps You:">
        <FeatureList
          items={[
            'Know when to launch major initiatives',
            'Understand current year\'s challenges',
            'Time decisions for maximum success',
            'Prepare for upcoming changes',
            'Align actions with yearly energy',
          ]}
          variant="check"
        />
      </InfoCard>

      {/* Quick Examples */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="rd-card">
          <p>Personal Year 8</p>
          <p className="rd-small">Money & Power Year</p>
          <p className="rd-small">Ideal for career moves, investments</p>
        </div>
        <div className="rd-card">
          <p>Personal Year 3</p>
          <p className="rd-small">Creativity Year</p>
          <p className="rd-small">Launch creative projects</p>
        </div>
        <div className="rd-card">
          <p>Personal Year 9</p>
          <p className="rd-small">Completion Year</p>
          <p className="rd-small">Finish cycles, prepare for new</p>
        </div>
      </div>

      {/* Stats */}
      <StatsCard
        stats={[
          { label: 'Year Cycle', value: '9 Years' },
          { label: 'Changes', value: 'Jan 1st' },
          { label: 'Method', value: 'Vedic' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      <SectionDivider />

      {/* Section 1: What is Bhagyodaya Year */}
      <section id="what-is-bhagyodaya">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Calendar className="w-5 h-5" />
          </span>
          What is Bhagyodaya Year?
        </h2>


        <div className="mt-6 space-y-4">
          <p>
            Your <strong>Bhagyodaya Year</strong> (Bhagya = Fortune, Udaya = Rising) is the numerological vibration of the current calendar year matched with your personal energy.
          </p>

          <div className="rd-card">
            <h3>How It Works:</h3>
            <ul className="space-y-2">
              <li>• Everyone&apos;s Personal Year changes annually</li>
              <li>• Based on birth date + current calendar year</li>
              <li>• Runs January 1 to December 31</li>
              <li>• Tells you the &quot;theme&quot; of your year</li>
            </ul>
          </div>

          {/* The 9-Year Cycle Overview */}
          <div className="rd-card">
            <h3>The 9-Year Cycle:</h3>
            <div className="rd-small grid grid-cols-3 gap-2 text-center">
              {[
                { num: '1', theme: 'New Beginnings' },
                { num: '2', theme: 'Partnerships' },
                { num: '3', theme: 'Creativity' },
                { num: '4', theme: 'Foundation' },
                { num: '5', theme: 'Freedom' },
                { num: '6', theme: 'Responsibility' },
                { num: '7', theme: 'Introspection' },
                { num: '8', theme: 'Power' },
                { num: '9', theme: 'Completion' },
              ].map((year, i) => (
                <div key={i} className="rd-card">
                  <div>{year.num}</div>
                  <div>{year.theme}</div>
                </div>
              ))}
            </div>
            <p className="rd-small mt-3 text-center">Then the cycle repeats</p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 2: How to Calculate */}
      <section id="how-to-calculate">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Calculator className="w-5 h-5" />
          </span>
          How to Calculate Your Personal Year
        </h2>


        <div className="mt-6 space-y-4">
          {/* Calculation Example */}
          <div className="rd-card">
            <h3>Example: Born December 15, calculating for 2026</h3>
            <div className="rd-card space-y-2">
              <p>Month: 12 = 1 + 2 = <strong>3</strong></p>
              <p>Day: 15 = 1 + 5 = <strong>6</strong></p>
              <p>Year: 2026 = 2 + 0 + 2 + 6 = 10 = 1 + 0 = <strong>1</strong></p>
              <p>
                Total: 3 + 6 + 1 = 10 = 1 + 0 = <strong>Personal Year 1</strong>
              </p>
            </div>
            <p className="rd-small mt-3">This person&apos;s 2026 = Year 1 (New Beginnings)</p>
          </div>

          {/* Step by Step */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rd-card">
              <h4>Step 1: Reduce Birth Month</h4>
              <p className="rd-small">January=1, December=1+2=3</p>
            </div>
            <div className="rd-card">
              <h4>Step 2: Reduce Birth Day</h4>
              <p className="rd-small">15th=1+5=6, 28th=2+8=10=1</p>
            </div>
            <div className="rd-card">
              <h4>Step 3: Reduce Current Year</h4>
              <p className="rd-small">2026=2+0+2+6=10=1</p>
            </div>
            <div className="rd-card">
              <h4>Step 4: Add All & Reduce</h4>
              <p className="rd-small">Sum all three, reduce to 1-9</p>
            </div>
          </div>
        </div>

        {/* Calculator CTA */}
        <RelatedToolCard
          title="Bhagyodaya Year Calculator"
          description="Enter your birth date. Get instant Personal Year + complete yearly forecast."
          href="/tools/bhagyodaya-year"
          icon={<Calendar className="w-6 h-6" />} />
      </section>

      <SectionDivider />

      {/* Section 3: The 9-Year Cycle Explained */}
      <section id="nine-year-cycle">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <RefreshCw className="w-5 h-5" />
          </span>
          The 9-Year Cycle Explained
        </h2>


        <div className="mt-6 space-y-4">
          {/* Year 1 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">1</div>
              <div className="flex-1">
                <h3>New Beginnings</h3>
                <p className="rd-small">Energy: Birth, initiation, independence</p>
                <p className="rd-small">New opportunities appear. Fresh starts in career/relationships. Time to lead, not follow.</p>
                <p className="rd-small"><strong>Best for:</strong> Starting business, new job, relocation</p>
              </div>
            </div>
          </div>

          {/* Year 2 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">2</div>
              <div className="flex-1">
                <h3>Partnerships & Cooperation</h3>
                <p className="rd-small">Energy: Duality, partnership, patience</p>
                <p className="rd-small">Relationships deepen. Teamwork important. Diplomacy matters more than force.</p>
                <p className="rd-small"><strong>Best for:</strong> Marriage, collaboration, building alliances</p>
              </div>
            </div>
          </div>

          {/* Year 3 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">3</div>
              <div className="flex-1">
                <h3>Creativity & Expression</h3>
                <p className="rd-small">Energy: Creativity, communication, joy</p>
                <p className="rd-small">Creative projects flourish. Social life expands. Communication is key.</p>
                <p className="rd-small"><strong>Best for:</strong> Creative launches, writing, art, entertainment</p>
              </div>
            </div>
          </div>

          {/* Year 4 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">4</div>
              <div className="flex-1">
                <h3>Foundation & Structure</h3>
                <p className="rd-small">Energy: Stability, hard work, building</p>
                <p className="rd-small">Foundation-building required. Work intensifies. Slow but steady progress.</p>
                <p className="rd-small"><strong>Best for:</strong> Building assets, investing, organization</p>
              </div>
            </div>
          </div>

          {/* Year 5 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">5</div>
              <div className="flex-1">
                <h3>Freedom & Change</h3>
                <p className="rd-small">Energy: Freedom, adventure, flexibility</p>
                <p className="rd-small">Major life changes occur. Travel & new experiences. Unpredictability increases.</p>
                <p className="rd-small"><strong>Best for:</strong> Travel, career change, exploration</p>
              </div>
            </div>
          </div>

          {/* Year 6 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">6</div>
              <div className="flex-1">
                <h3>Responsibility & Family</h3>
                <p className="rd-small">Energy: Service, responsibility, harmony</p>
                <p className="rd-small">Family matters take priority. Service & caregiving increase. Harmony is goal.</p>
                <p className="rd-small"><strong>Best for:</strong> Family projects, caregiving, home improvement</p>
              </div>
            </div>
          </div>

          {/* Year 7 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">7</div>
              <div className="flex-1">
                <h3>Introspection & Wisdom</h3>
                <p className="rd-small">Energy: Spirituality, analysis, rest</p>
                <p className="rd-small">Inner work is necessary. Spiritual awakening possible. Rest becomes essential.</p>
                <p className="rd-small"><strong>Best for:</strong> Spiritual pursuits, research, meditation</p>
              </div>
            </div>
          </div>

          {/* Year 8 - Highlighted */}
          <div className="rd-card rd-card--good">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">8</div>
              <div className="flex-1">
                <h3 className="flex items-center gap-2">
                  Power & Abundance
                  <span className="rd-chip">PEAK YEAR</span>
                </h3>
                <p className="rd-small rd-yes">Energy: Power, wealth, achievement</p>
                <p className="rd-small">Opportunities for wealth increase. Professional advancement. Manifestation potential peaks.</p>
                <p className="rd-small"><strong>Best for:</strong> Career advancement, business growth, major investments</p>
              </div>
            </div>
          </div>

          {/* Year 9 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">9</div>
              <div className="flex-1">
                <h3>Completion & Transition</h3>
                <p className="rd-small">Energy: Completion, wisdom, closure</p>
                <p className="rd-small">Cycles complete. Old patterns end. Preparation for new beginning.</p>
                <p className="rd-small"><strong>Best for:</strong> Finishing projects, closure, letting go</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 4: Career & Finance Forecast */}
      <section id="forecast">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <TrendingUp className="w-5 h-5" />
          </span>
          Career & Finance by Personal Year
        </h2>


        <div className="mt-6">
          <ReadingTable>
            <thead>
              <tr>
                <th>Year</th>
                <th>Career</th>
                <th>Finance</th>
              </tr>
            </thead>
            <tbody>
              {[
                { year: '1', career: 'New job opportunity', finance: 'Start investment' },
                { year: '2', career: 'Partnership/collaboration', finance: 'Careful spending' },
                { year: '3', career: 'Creative project', finance: 'Moderate gains' },
                { year: '4', career: 'Solid progress', finance: 'Save aggressively' },
                { year: '5', career: 'Career change', finance: 'Variable income' },
                { year: '6', career: 'Responsibility increase', finance: 'Family expenses' },
                { year: '7', career: 'Knowledge focus', finance: 'Reflection period' },
                { year: '8', career: 'Major advancement', finance: 'Peak earnings' },
                { year: '9', career: 'Transition', finance: 'Release old patterns' },
              ].map((row, i) => (
                <tr key={i}>
                  <td>{row.year}</td>
                  <td>{row.career}</td>
                  <td>{row.finance}</td>
                </tr>
              ))}
            </tbody>
          </ReadingTable>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Best Actions */}
      <section id="best-actions">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Target className="w-5 h-5" />
          </span>
          Best Actions for Key Years
        </h2>


        <div className="mt-6 grid md:grid-cols-3 gap-4">
          {/* Year 1 Actions */}
          <div className="rd-card">
            <h3>Year 1: ACTION PLAN</h3>
            <div className="rd-small space-y-2">
              <p className="rd-yes flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Start that business</p>
              <p className="rd-yes flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Take new job</p>
              <p className="rd-yes flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Begin new relationship</p>
              <p className="rd-yes flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Move to new city</p>
              <p className="rd-no flex items-center gap-2"><XCircle className="w-4 h-4" /> Avoid: Indecision</p>
            </div>
          </div>

          {/* Year 8 Actions */}
          <div className="rd-card rd-card--good">
            <h3>Year 8: ACTION PLAN</h3>
            <div className="rd-small space-y-2">
              <p className="rd-yes flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Negotiate salary raise</p>
              <p className="rd-yes flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Launch major project</p>
              <p className="rd-yes flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Make big investment</p>
              <p className="rd-yes flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Pursue promotion</p>
              <p className="rd-no flex items-center gap-2"><XCircle className="w-4 h-4" /> Avoid: Ethical shortcuts</p>
            </div>
          </div>

          {/* Year 4 Actions */}
          <div className="rd-card">
            <h3>Year 4: ACTION PLAN</h3>
            <div className="rd-small space-y-2">
              <p className="rd-yes flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Build investments</p>
              <p className="rd-yes flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Organize finances</p>
              <p className="rd-yes flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Create systems</p>
              <p className="rd-yes flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Save aggressively</p>
              <p className="rd-no flex items-center gap-2"><XCircle className="w-4 h-4" /> Avoid: Risky ventures</p>
            </div>
          </div>
        </div>

        <HighlightBox type="tip">
          <p>
            <strong>Pro Tip:</strong> Start your business foundation in Year 4 (building), launch it in Year 1 (new beginnings), and scale it in Year 8 (power). Strategic timing across cycles maximizes success.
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
          Master Your Year
        </h2>

        <div className="rd-card rd-card--dark">
          <h3>Your Bhagyodaya Year Is Your Yearly Roadmap</h3>
          <p>
            Instead of random planning, align with yearly vibrations. This isn&apos;t superstition—it&apos;s strategic timing.
          </p>

          <div className="rd-card mb-6">
            <p>Strategic Year Planning:</p>
            <div className="rd-small grid grid-cols-2 gap-2">
              <p className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Launch businesses in Year 1</p>
              <p className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Invest in Year 8</p>
              <p className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Build foundations in Year 4</p>
              <p className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Rest in Year 7</p>
            </div>
          </div>

          <p className="text-center">
            Stop fighting the calendar. Start working WITH it.
          </p>
        </div>

        {/* Final CTA */}
        <div className="mt-8 text-center">
          <Link
            href="/tools/bhagyodaya-year"
            className="rd-btn">
            <Calendar className="w-5 h-5" />
            Calculate Your Personal Year Now
          </Link>
          <p className="rd-small mt-3">Free • Instant Results • Complete Forecast</p>
        </div>

        {/* Related Tools */}
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <RelatedToolCard
            title="Life Path Number Calculator"
            description="Discover your core life purpose from birth date"
            href="/tools/life-path-number"
            icon={<Calculator className="w-6 h-6" />} />
          <RelatedToolCard
            title="Lucky Number Calculator"
            description="Find your lucky dates for this year"
            href="/tools/lucky-number"
            icon={<Star className="w-6 h-6" />} />
        </div>
      </section>

      <div className="rd-card rd-card--dark my-10 text-center">
        <p className="rd-eye">Free Fortune Timing Tool</p>
        <h3>Find Your Bhagyodaya Year &amp; Life Pinnacles</h3>
        <p className="rd-small max-w-xl mx-auto">Calculate planetary ripening ages, upcoming fortune years, all 4 life pinnacles &amp; challenges from your date of birth.</p>
        <Link href="/tools/bhagyodaya-year" className="rd-btn">
          Open Bhagyodaya Calculator →
        </Link>
      </div>
    </div>
  );
}
