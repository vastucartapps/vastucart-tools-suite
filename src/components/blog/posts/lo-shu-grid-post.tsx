import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import { Calculator, Grid3X3, Sparkles, Target, Shield, Heart, Briefcase, Star, Home, Compass, BookOpen, Lightbulb, CheckCircle, XCircle, Zap } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
} from '../blog-content';

interface LoShuGridPostProps {
  locale: string;
}

export default function LoShuGridPost({ locale }: LoShuGridPostProps) {
  return (
    <div className="space-y-8">
      {/* Opening Hook */}
      <HighlightBox type="important">
        <p>Your Life&apos;s Complete X-Ray</p>
        <p>
          The{' '}
          <a href="https://en.wikipedia.org/wiki/Lo_Shu_Square" target="_blank" rel="nofollow noopener noreferrer">Lo Shu Grid</a>{' '}
          is one of the most powerful numerological tools ever created, originating from{' '}
          <a href="https://www.britannica.com/topic/Chinese-philosophy" target="_blank" rel="nofollow noopener noreferrer">ancient Chinese philosophy</a>.
          It maps your complete life across <strong>9 fundamental areas</strong>—revealing which are strong and which need attention.
        </p>
      </HighlightBox>

      {/* The 9 Areas Preview */}
      <InfoCard title="The 9 Life Areas in Your Grid">
        <div className="rd-small grid grid-cols-3 gap-2 text-center">
          <div className="rd-card">Wealth</div>
          <div className="rd-card">Fame</div>
          <div className="rd-card">Love</div>
          <div className="rd-card">Family</div>
          <div className="rd-card">Self</div>
          <div className="rd-card">Creativity</div>
          <div className="rd-card">Wisdom</div>
          <div className="rd-card">Career</div>
          <div className="rd-card">Travel</div>
        </div>
        <p className="rd-small mt-3">Your birth date reveals which numbers appear. Missing numbers = areas needing attention.</p>
      </InfoCard>

      {/* Quick Examples */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="rd-card rd-card--warn">
          <p className="rd-small rd-no"><span>Missing 4s?</span></p>
          <p className="rd-small">Struggle with stability and foundation</p>
        </div>
        <div className="rd-card">
          <p className="rd-small"><span>Missing 7s?</span></p>
          <p className="rd-small">Avoid introspection and spiritual growth</p>
        </div>
        <div className="rd-card rd-card--good">
          <p className="rd-small rd-yes"><span>Multiple 8s?</span></p>
          <p className="rd-small">Money comes naturally to you</p>
        </div>
      </div>

      {/* Stats */}
      <StatsCard
        stats={[
          { label: 'Life Areas', value: '9' },
          { label: 'Magic Sum', value: '15' },
          { label: 'Origin', value: '2000 BCE' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      <SectionDivider />

      {/* Section 1: What is Lo Shu Grid */}
      <section id="what-is-loshu">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Grid3X3 className="w-5 h-5" />
          </span>
          What is the Lo Shu Grid?
        </h2>


        <div className="mt-6 space-y-4">
          <p>
            The <strong>Lo Shu Grid</strong> (also called the Magic Square) is an ancient Chinese numerological tool mapping 9 life areas. According to legend, it appeared on the shell of a sacred tortoise during the Great Flood in China (~2000 BCE).
          </p>

          {/* The Magic Square */}
          <div className="rd-card">
            <h3 className="text-center">The Original Magic Square</h3>
            <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
              {[
                { num: '4', area: 'Wealth' },
                { num: '9', area: 'Fame' },
                { num: '2', area: 'Love' },
                { num: '3', area: 'Family' },
                { num: '5', area: 'Self' },
                { num: '7', area: 'Creativity' },
                { num: '8', area: 'Wisdom' },
                { num: '1', area: 'Career' },
                { num: '6', area: 'Travel' },
              ].map((cell, i) => (
                <div key={i} className="rd-card text-center">
                  <div className="rd-big">{cell.num}</div>
                  <div className="rd-small">{cell.area}</div>
                </div>
              ))}
            </div>
            <p className="rd-small text-center mt-4">
              Every row, column, and diagonal adds to <strong>15</strong>—a perfect number symbolizing completeness.
            </p>
          </div>
        </div>

        <HighlightBox type="tip">
          <p>
            In numerology, your personal Lo Shu Grid is created using digits from your birth date. Each digit (1-9) gets placed in its corresponding position, revealing which life areas are strong (repeated numbers) and which are weak (missing numbers).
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
          How to Calculate Your Grid
        </h2>


        <div className="mt-6 space-y-4">
          {/* Step by Step */}
          <div className="space-y-4">
            {/* Step 1 */}
            <div className="rd-card">
              <h3 className="flex items-center gap-2">
                <span className="rd-seal rd-seal--s">1</span>
                Get Your Birth Date
              </h3>
              <p className="rd-small">Example: December 15, 1990</p>
            </div>

            {/* Step 2 */}
            <div className="rd-card">
              <h3 className="flex items-center gap-2">
                <span className="rd-seal rd-seal--s">2</span>
                Write Down All Digits
              </h3>
              <div className="rd-card">
                <p>Birth Date: 12/15/1990</p>
                <p>Digits: <strong>1, 2, 1, 5, 1, 9, 9, 0</strong></p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="rd-card">
              <h3 className="flex items-center gap-2">
                <span className="rd-seal rd-seal--s">3</span>
                Count Each Digit&apos;s Frequency
              </h3>
              <div className="rd-card">
                <p><strong>1</strong> appears 3 times | <strong>2</strong> appears 1 time | <strong>5</strong> appears 1 time | <strong>9</strong> appears 2 times</p>
                <p className="rd-no mt-2"><strong>Missing:</strong> 3, 4, 6, 7, 8</p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="rd-card">
              <h3 className="flex items-center gap-2">
                <span className="rd-seal rd-seal--s">4</span>
                Analyze Your Grid
              </h3>
              <div className="grid grid-cols-3 gap-2 max-w-xs">
                {[
                  { pos: '4', count: '-', strong: false },
                  { pos: '9', count: '', strong: true },
                  { pos: '2', count: '', strong: true },
                  { pos: '3', count: '-', strong: false },
                  { pos: '5', count: '', strong: true },
                  { pos: '7', count: '-', strong: false },
                  { pos: '8', count: '-', strong: false },
                  { pos: '1', count: '', strong: true },
                  { pos: '6', count: '-', strong: false },
                ].map((cell, i) => (
                  <div key={i} className="rd-card text-center">
                    <div>{cell.pos}</div>
                    <div className={cell.strong ? 'rd-yes' : 'rd-no'}>{cell.count}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Calculator CTA */}
        <RelatedToolCard
          title="Lo Shu Grid Calculator"
          description="Enter your birth date. Get instant visual grid with complete analysis and remedies."
          href="/tools/lo-shu-grid"
          icon={<Grid3X3 className="w-6 h-6" />} />
      </section>

      <SectionDivider />

      {/* Section 3: The 9 Life Areas */}
      <section id="nine-areas">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Compass className="w-5 h-5" />
          </span>
          The 9 Life Areas Explained
        </h2>


        <div className="mt-6 grid md:grid-cols-3 gap-4">
          {/* Position 1: Career */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-2">
              <div className="rd-seal">1</div>
              <h3>Career</h3>
            </div>
            <p className="rd-small">Bottom-middle (Southeast)</p>
            <div className="rd-small space-y-1">
              <p className="rd-yes"> Strong: Career advancement, income flow</p>
              <p className="rd-no"> Missing: Career stagnation, job dissatisfaction</p>
            </div>
          </div>

          {/* Position 2: Love */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-2">
              <div className="rd-seal">2</div>
              <h3>Love</h3>
            </div>
            <p className="rd-small">Top-right (Northeast)</p>
            <div className="rd-small space-y-1">
              <p className="rd-yes"> Strong: Harmonious relationships</p>
              <p className="rd-no"> Missing: Difficulty finding love</p>
            </div>
          </div>

          {/* Position 3: Family */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-2">
              <div className="rd-seal">3</div>
              <h3>Family</h3>
            </div>
            <p className="rd-small">Center-left (East)</p>
            <div className="rd-small space-y-1">
              <p className="rd-yes"> Strong: Healthy family bonds</p>
              <p className="rd-no"> Missing: Family conflict, health issues</p>
            </div>
          </div>

          {/* Position 4: Wealth */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-2">
              <div className="rd-seal">4</div>
              <h3>Wealth</h3>
            </div>
            <p className="rd-small">Top-left (Northwest)</p>
            <div className="rd-small space-y-1">
              <p className="rd-yes"> Strong: Financial stability</p>
              <p className="rd-no"> Missing: Money needs planning</p>
            </div>
          </div>

          {/* Position 5: Self */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-2">
              <div className="rd-seal">5</div>
              <h3>Self (Center)</h3>
            </div>
            <p className="rd-small">Center (Center)</p>
            <div className="rd-small space-y-1">
              <p className="rd-yes"> Strong: Self-confidence, inner peace</p>
              <p className="rd-no"> Missing: Low self-esteem, anxiety</p>
            </div>
          </div>

          {/* Position 6: Travel */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-2">
              <div className="rd-seal">6</div>
              <h3>Travel</h3>
            </div>
            <p className="rd-small">Bottom-right (West)</p>
            <div className="rd-small space-y-1">
              <p className="rd-yes"> Strong: Adventure, freedom</p>
              <p className="rd-no"> Missing: Stuck in one place</p>
            </div>
          </div>

          {/* Position 7: Creativity */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-2">
              <div className="rd-seal">7</div>
              <h3>Creativity</h3>
            </div>
            <p className="rd-small">Center-right (Southwest)</p>
            <div className="rd-small space-y-1">
              <p className="rd-yes"> Strong: Artistic talent, joy</p>
              <p className="rd-no"> Missing: Creative work needs practice</p>
            </div>
          </div>

          {/* Position 8: Wisdom */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-2">
              <div className="rd-seal">8</div>
              <h3>Wisdom</h3>
            </div>
            <p className="rd-small">Bottom-left (Southwest)</p>
            <div className="rd-small space-y-1">
              <p className="rd-yes"> Strong: Love of learning, spiritual growth</p>
              <p className="rd-no"> Missing: Resistance to learning</p>
            </div>
          </div>

          {/* Position 9: Fame */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-2">
              <div className="rd-seal">9</div>
              <h3>Fame</h3>
            </div>
            <p className="rd-small">Top-middle (South)</p>
            <div className="rd-small space-y-1">
              <p className="rd-yes"> Strong: Natural charisma, recognition</p>
              <p className="rd-no"> Missing: Recognition comes slowly</p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 4: Strength Arrows */}
      <section id="strength-arrows">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Zap className="w-5 h-5" />
          </span>
          Strength Arrows & Superpowers
        </h2>


        <div className="mt-6 space-y-4">
          <p>
            When you have all numbers in a row, column, or diagonal, you form a <strong>Strength Arrow</strong>—a superpower area where you naturally excel.
          </p>

          {/* Arrow Types */}
          <div className="grid md:grid-cols-3 gap-4">
            {/* Horizontal Arrows */}
            <div className="rd-card">
              <h3>Horizontal Arrows (Rows)</h3>
              <div className="rd-small space-y-2">
                <p><strong>4-9-2:</strong> Luck Arrow</p>
                <p><strong>3-5-7:</strong> Balance Arrow</p>
                <p><strong>8-1-6:</strong> Success Arrow</p>
              </div>
            </div>

            {/* Vertical Arrows */}
            <div className="rd-card">
              <h3>Vertical Arrows (Columns)</h3>
              <div className="rd-small space-y-2">
                <p><strong>4-3-8:</strong> Wealth Column</p>
                <p><strong>9-5-1:</strong> Destiny Column</p>
                <p><strong>2-7-6:</strong> Harmony Column</p>
              </div>
            </div>

            {/* Diagonal Arrows */}
            <div className="rd-card">
              <h3>Diagonal Arrows</h3>
              <div className="rd-small space-y-2">
                <p><strong>4-5-6:</strong> Development Diagonal</p>
                <p><strong>2-5-8:</strong> Intuition Diagonal</p>
              </div>
            </div>
          </div>

          {/* Example */}
          <div className="rd-card rd-card--good">
            <h3>Example: Complete 2-5-8 Diagonal</h3>
            <p className="rd-small">This person has:</p>
            <ul className="space-y-1">
              <li>• <strong>2</strong> = Strong emotions/intuition</li>
              <li>• <strong>5</strong> = Self-confidence</li>
              <li>• <strong>8</strong> = Spiritual wisdom</li>
            </ul>
            <p className="rd-small rd-yes mt-2">= Natural intuitive healer or counselor</p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Remedies */}
      <section id="remedies">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Shield className="w-5 h-5" />
          </span>
          Life Balance & Remedies
        </h2>


        <div className="mt-6">
          <p>
            Missing numbers can be activated through <strong>feng shui remedies</strong>. Each missing number has a corresponding element and remedy placement.
          </p>

          {/* Remedy Table */}
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Missing</th>
                  <th>Element</th>
                  <th>Remedy</th>
                  <th>Placement</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { num: '1', element: 'Metal', remedy: 'White objects, circles', placement: 'East' },
                  { num: '2', element: 'Earth', remedy: 'Red items, pairs', placement: 'Northeast' },
                  { num: '3', element: 'Wood', remedy: 'Green plants, rectangles', placement: 'East' },
                  { num: '4', element: 'Wood', remedy: 'Wood furniture, plants', placement: 'Northwest' },
                  { num: '6', element: 'Metal', remedy: 'Bells, metal art', placement: 'West' },
                  { num: '7', element: 'Fire', remedy: 'Red decor, lights', placement: 'Southwest' },
                  { num: '8', element: 'Earth', remedy: 'Yellow/brown items', placement: 'Southwest' },
                  { num: '9', element: 'Fire', remedy: 'Red items, candles', placement: 'South' },
                ].map((row, i) => (
                  <tr key={i}>
                    <td>{row.num}</td>
                    <td>{row.element}</td>
                    <td>{row.remedy}</td>
                    <td>{row.placement}</td>
                  </tr>
                ))}
              </tbody>
            </ReadingTable>
          </div>

          {/* Example Remedy Plan */}
          <div className="rd-card mt-6">
            <h3>Example Remedy Plan</h3>
            <p className="rd-small"><strong>Grid Analysis:</strong> Missing 1, 4, 7, 9</p>
            <div className="rd-small space-y-2">
              <p className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> <strong>East:</strong> Add white decorative items (for missing 1)</p>
              <p className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> <strong>Northwest:</strong> Place green plant or wood furniture (for missing 4)</p>
              <p className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> <strong>Southwest:</strong> Add red décor or candles (for missing 7)</p>
              <p className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> <strong>South:</strong> Display achievements in red frame (for missing 9)</p>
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
          Complete Life Balance
        </h2>

        <div className="rd-card rd-card--dark">
          <h3>The Lo Shu Grid Reveals Your Complete Life Map</h3>
          <p>
            You&apos;re not randomly struggling in certain areas. Your birth date encoded your challenges and gifts.
          </p>

          <div className="rd-card mb-6">
            <p>The Grid Shows:</p>
            <div className="space-y-2">
              <p className="rd-small flex items-center gap-2">
                <CheckCircle className="rd-yes w-4 h-4" />
                <span>Where you naturally excel (strong numbers)</span>
              </p>
              <p className="rd-small flex items-center gap-2">
                <XCircle className="rd-no w-4 h-4" />
                <span>Where you need to focus (missing numbers)</span>
              </p>
              <p className="rd-small flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                <span>How to activate hidden potential (remedies)</span>
              </p>
            </div>
          </div>

          <p className="text-center">
            Master it, and you master your life.
          </p>
        </div>

        {/* Final CTA */}
        <div className="mt-8 text-center">
          <Link
            href="/tools/lo-shu-grid"
            className="rd-btn">
            <Grid3X3 className="w-5 h-5" />
            Calculate Your Lo Shu Grid Now
          </Link>
          <p className="rd-small mt-3">Free • Instant Grid • Complete Analysis</p>
        </div>

        {/* Related Tools */}
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <RelatedToolCard
            title="Life Path Number Calculator"
            description="Discover your soul&apos;s journey from your birth date"
            href="/tools/life-path-number"
            icon={<Calculator className="w-6 h-6" />} />
          <RelatedToolCard
            title="Lucky Number Calculator"
            description="Find your power numbers and lucky dates"
            href="/tools/lucky-number"
            icon={<Star className="w-6 h-6" />} />
        </div>
      </section>
    </div>
  );
}
