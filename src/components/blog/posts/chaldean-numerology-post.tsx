import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import { Calculator, Scale, History, Target, BookOpen, CheckCircle, XCircle, Star, Sparkles, Award } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
} from '../blog-content';

interface ChaldeanNumerologyPostProps {
  locale: string;
}

export default function ChaldeanNumerologyPost({ locale }: ChaldeanNumerologyPostProps) {
  return (
    <div className="space-y-8">
      {/* Opening Hook */}
      <HighlightBox type="important">
        <p>The Numerology Confusion Everyone Faces</p>
        <p>
          &quot;I got different numbers from two different numerology sites. Which one is actually correct?&quot; Two major systems exist—and they give <strong>different results</strong>.
        </p>
      </HighlightBox>

      {/* The Two Systems */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rd-card">
          <h3>
            <a href="https://en.wikipedia.org/wiki/Chaldea" target="_blank" rel="nofollow noopener noreferrer">Chaldean</a> Numerology
          </h3>
          <p className="rd-small">Ancient Babylon (~500 BCE)</p>
          <p className="rd-small">Used most for names</p>
          <p className="rd-small mt-2">The usual choice in India</p>
        </div>
        <div className="rd-card">
          <h3>
            <a href="https://en.wikipedia.org/wiki/Pythagoras" target="_blank" rel="nofollow noopener noreferrer">Pythagorean</a> Numerology
          </h3>
          <p className="rd-small">Ancient Greece (~550 BCE)</p>
          <p className="rd-small">Better for personality analysis & basic life path</p>
          <p className="rd-small mt-2">Easier to learn</p>
        </div>
      </div>

      {/* Stats */}
      <StatsCard
        stats={[
          { label: 'Chaldean Values', value: '1 to 8' },
          { label: 'Pythagorean Values', value: '1 to 9' },
          { label: 'Names In India', value: 'Mostly Chaldean' },
          { label: 'Both FREE', value: 'Yes' },
        ]}
      />

      <SectionDivider />

      {/* Section 1: Quick Comparison */}
      <section id="quick-comparison">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Scale className="w-5 h-5" />
          </span>
          Chaldean vs Pythagorean: Quick Comparison
        </h2>


        {/* Comparison Table */}
        <div className="mt-6">
          <ReadingTable>
            <thead>
              <tr>
                <th>Aspect</th>
                <th>Chaldean</th>
                <th>Pythagorean</th>
              </tr>
            </thead>
            <tbody>
              {[
                { aspect: 'Origin', chaldean: 'Ancient Babylon (~500 BCE)', pythagorean: 'Ancient Greece (~550 BCE)' },
                { aspect: 'Philosophy', chaldean: 'Vibration & mystical energy', pythagorean: 'Mathematical harmony' },
                { aspect: 'Proof', chaldean: 'Never tested', pythagorean: 'Never tested' },
                { aspect: 'Best For', chaldean: 'Name analysis, destiny', pythagorean: 'Personality, life path' },
                { aspect: 'Number Range', chaldean: '1-8 (no 9)', pythagorean: '1-9 (includes 9)' },
                { aspect: 'Difficulty', chaldean: 'Advanced', pythagorean: 'Beginner-friendly' },
                { aspect: 'Adoption', chaldean: 'Less common, more authentic', pythagorean: 'More popular, simplified' },
              ].map((row, i) => (
                <tr key={i}>
                  <td>{row.aspect}</td>
                  <td>{row.chaldean}</td>
                  <td>{row.pythagorean}</td>
                </tr>
              ))}
            </tbody>
          </ReadingTable>
        </div>

        {/* Quick Example */}
        <div className="rd-card mt-6">
          <h3>Quick Example: Name &quot;JOHN SMITH&quot;</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rd-card">
              <p>Chaldean System:</p>
              <p className="rd-small">J(1) O(7) H(5) N(5) S(3) M(4) I(1) T(4) H(5)</p>
              <p className="rd-small">= 35 = 3+5 = <strong>Destiny 8</strong></p>
            </div>
            <div className="rd-card">
              <p>Pythagorean System:</p>
              <p className="rd-small">J(1) O(6) H(8) N(5) S(1) M(4) I(9) T(2) H(8)</p>
              <p className="rd-small">= 44 = 4+4 = <strong>Destiny 8</strong></p>
            </div>
          </div>
          <p className="rd-small mt-3">
            Both give 8 here, but different letter values. For other names, results can differ completely!
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* Section 2: How They Calculate */}
      <section id="how-to-calculate">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Calculator className="w-5 h-5" />
          </span>
          How Each System Calculates Numbers
        </h2>


        {/* Chaldean Table */}
        <div className="mt-6">
          <h3>Chaldean System: Letter Values</h3>
          <div>
            <div className="rd-card">
              <div className="rd-small grid grid-cols-9 gap-1 text-center">
                <div className="col-span-9 mb-2">Numbers 1-8 (No 9 in Chaldean)</div>
                {['1', '2', '3', '4', '5', '6', '7', '8', ''].map((n, i) => (
                  <div key={i} className="py-1">{n}</div>
                ))}
                {['A,I,J,Q,Y', 'B,K,R', 'C,G,L,S', 'D,M,T', 'E,H,N,X', 'U,V,W', 'O,Z', 'F,P', ''].map((letters, i) => (
                  <div key={i} className="rd-small py-2">{letters}</div>
                ))}
              </div>
              <p className="rd-small mt-3">Based on sound vibrations, not alphabet position. No 9 (too sacred).</p>
            </div>
          </div>
        </div>

        {/* Pythagorean Table */}
        <div className="mt-6">
          <h3>Pythagorean System: Letter Values</h3>
          <div>
            <div className="rd-card">
              <div className="rd-small grid grid-cols-9 gap-1 text-center">
                <div className="col-span-9 mb-2">Numbers 1-9 (Sequential)</div>
                {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((n, i) => (
                  <div key={i} className="py-1">{n}</div>
                ))}
                {['A,J,S', 'B,K,T', 'C,L,U', 'D,M,V', 'E,N,W', 'F,O,X', 'G,P,Y', 'H,Q,Z', 'I,R'].map((letters, i) => (
                  <div key={i} className="rd-small py-2">{letters}</div>
                ))}
              </div>
              <p className="rd-small mt-3">Simple sequential mapping (A=1, B=2... I=9, J=1...). Easy to learn.</p>
            </div>
          </div>
        </div>

        {/* Example: KATRINA */}
        <div className="rd-card mt-6">
          <h3>Example: Name &quot;KATRINA&quot;</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rd-card">
              <p>Chaldean:</p>
              <p className="rd-small">K(2) A(1) T(4) R(2) I(1) N(5) A(1) = 16 = 7</p>
              <p className="rd-small mt-1"><strong>Destiny 7</strong> = Seeker, spiritual</p>
            </div>
            <div className="rd-card">
              <p>Pythagorean:</p>
              <p className="rd-small">K(2) A(1) T(2) R(9) I(9) N(5) A(1) = 29 = 11 = 2</p>
              <p className="rd-small mt-1"><strong>Destiny 2</strong> = Diplomat, cooperative</p>
            </div>
          </div>
          <p className="rd-small mt-4">
            Same name, completely different interpretations based on system!
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* Section 3: Key Differences */}
      <section id="differences">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <BookOpen className="w-5 h-5" />
          </span>
          The Number Differences Explained
        </h2>


        {/* Why They Differ */}
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <div className="rd-card">
            <h3>Chaldean Philosophy</h3>
            <ul className="space-y-2">
              <li>• Based on <strong>sound vibrations</strong></li>
              <li>• Letters have inherent energy beyond position</li>
              <li>• U, V, W, X, Y all = 6 (similar sounds)</li>
              <li>• No 9 (considered too powerful, sacred)</li>
              <li>• Spiritual and mystical approach</li>
            </ul>
          </div>
          <div className="rd-card">
            <h3>Pythagorean Philosophy</h3>
            <ul className="space-y-2">
              <li>• Based on <strong>mathematical sequencing</strong></li>
              <li>• Position in alphabet = numerical value</li>
              <li>• Everything follows 1-9 linear pattern</li>
              <li>• Includes 9 in normal sequence</li>
              <li>• More logical, less mystical</li>
            </ul>
          </div>
        </div>

        {/* Conflict Letters Table */}
        <h3>Letters That Cause Conflicts</h3>
        <div>
          <ReadingTable>
            <thead>
              <tr>
                <th>Letter</th>
                <th className="text-center">Chaldean</th>
                <th className="text-center">Pythagorean</th>
                <th>Difference</th>
              </tr>
            </thead>
            <tbody>
              {[
                { letter: 'I', chaldean: '1', pythagorean: '9', diff: '8-digit difference!' },
                { letter: 'R', chaldean: '2', pythagorean: '9', diff: '7-digit difference!' },
                { letter: 'U', chaldean: '6', pythagorean: '3', diff: '3-digit difference' },
                { letter: 'V', chaldean: '6', pythagorean: '4', diff: '2-digit difference' },
                { letter: 'W', chaldean: '6', pythagorean: '5', diff: '1-digit difference' },
                { letter: 'Y', chaldean: '6', pythagorean: '7', diff: '1-digit difference' },
              ].map((row, i) => (
                <tr key={i}>
                  <td>{row.letter}</td>
                  <td className="text-center">{row.chaldean}</td>
                  <td className="text-center">{row.pythagorean}</td>
                  <td>{row.diff}</td>
                </tr>
              ))}
            </tbody>
          </ReadingTable>
        </div>

        <HighlightBox type="warning">
          <p>
            <strong>Important:</strong> Names with I, R, U, V, W, Y will give totally different results between systems. This is why your destiny number varies by site!
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 4: Accuracy */}
      <section id="accuracy">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Target className="w-5 h-5" />
          </span>
          Accuracy: Which System Wins?
        </h2>


        {/* Accuracy Cards */}
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {/* Chaldean Accuracy */}
          <div className="rd-card rd-card--dark">
            <div className="flex items-center gap-3 mb-4">
              <div className="rd-seal rd-seal--l">1–8</div>
              <div>
                <h3>Chaldean Values</h3>
                <p className="rd-small">Letters valued by sound</p>
              </div>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> 9 is kept apart and given to no letter</li>
              <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> The name in daily use is counted</li>
              <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> The two-digit total has its own meaning</li>
              <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Used most for names in India</li>
            </ul>
          </div>

          {/* Pythagorean Accuracy */}
          <div className="rd-card rd-card--dark">
            <div className="flex items-center gap-3 mb-4">
              <div className="rd-seal rd-seal--l">1–9</div>
              <div>
                <h3>Pythagorean Values</h3>
                <p className="rd-small">Letters valued by alphabet order</p>
              </div>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> A is 1, B is 2, and so on to 9</li>
              <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> The full birth name is counted</li>
              <li className="flex items-center gap-2"><XCircle className="rd-no w-4 h-4" /> Better for personality than destiny</li>
              <li className="flex items-center gap-2"><XCircle className="rd-no w-4 h-4" /> Simplified system loses nuance</li>
            </ul>
          </div>
        </div>

        {/* Celebrity Example */}
        <div className="rd-card mt-6">
          <h3>Real Example: Oprah Winfrey</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rd-card">
              <p>Chaldean: Destiny 8</p>
              <p className="rd-small">Power, wealth, achievement</p>
              <p className="rd-small mt-2">Perfectly matches her empire-building</p>
            </div>
            <div className="rd-card">
              <p>Pythagorean: Destiny 1</p>
              <p className="rd-small">Independence, leadership</p>
              <p className="rd-small mt-2">Also matches, different emphasis</p>
            </div>
          </div>
          <p className="rd-small mt-4">
            <strong>Result:</strong> Chaldean caught her core drive (wealth creation). Pythagorean caught personality (leadership). Both valid, different depths.
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Historical Origins */}
      <section id="origins">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <History className="w-5 h-5" />
          </span>
          Historical Origins & Philosophy
        </h2>


        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {/* Chaldean Origins */}
          <div className="rd-card">
            <h3>Chaldean Numerology</h3>
            <p className="rd-small">Ancient Babylon (~500 BCE)</p>

            <div className="space-y-4">
              <div>
                <p>Origins:</p>
                <ul className="space-y-1">
                  <li>• Developed by Chaldean priests in Babylon</li>
                  <li>• Based on ancient Babylonian mysteries</li>
                  <li>• Linked to Kabbalistic traditions</li>
                </ul>
              </div>
              <div>
                <p>Philosophy:</p>
                <ul className="space-y-1">
                  <li>• Numbers are cosmic vibrations</li>
                  <li>• Letters carry inherent energy frequencies</li>
                  <li>• Destiny encoded in name vibration</li>
                </ul>
              </div>
              <p className="rd-small">Famous practitioners: Kabbalah mystics, Vedic scholars</p>
            </div>
          </div>

          {/* Pythagorean Origins */}
          <div className="rd-card">
            <h3>Pythagorean Numerology</h3>
            <p className="rd-small">Ancient Greece (~550 BCE)</p>

            <div className="space-y-4">
              <div>
                <p>Origins:</p>
                <ul className="space-y-1">
                  <li>• Created by Pythagoras (mathematician)</li>
                  <li>• Mathematical, not mystical</li>
                  <li>• Linked to harmonic proportions</li>
                </ul>
              </div>
              <div>
                <p>Philosophy:</p>
                <ul className="space-y-1">
                  <li>• Numbers are fundamental to universe</li>
                  <li>• Mathematical ratios create harmony</li>
                  <li>• Predictable patterns (1-9 cycle)</li>
                </ul>
              </div>
              <p className="rd-small">Famous practitioners: Mathematicians, Western astrologers</p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 6: Which to Use */}
      <section id="which-to-use">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          Which System Should YOU Use?
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Use Chaldean If */}
          <div className="rd-card">
            <h3 className="flex items-center gap-2">
              <Award className="w-5 h-5" />
              Use Chaldean If You:
            </h3>
            <FeatureList
              items={[
                'Want to read the two-digit total too',
                'Care about true vibrational essence',
                'Are doing professional numerology',
                'Want personality + destiny accuracy',
                'Are changing your name (need precision)',
                'Follow Indian practice for names',
              ]}
              variant="check"
            />
            <p className="rd-small mt-4">Best for: Advanced practitioners, name corrections, serious seekers</p>
          </div>

          {/* Use Pythagorean If */}
          <div className="rd-card">
            <h3 className="flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Use Pythagorean If You:
            </h3>
            <FeatureList
              items={[
                'Are just learning numerology',
                'Want an easier system to calculate',
                'Only care about basic personality',
                'Don\'t need ultimate precision',
                'Want widespread recognition (most popular)',
                'Want values you can work out by hand',
              ]}
              variant="check"
            />
            <p className="rd-small mt-4">Best for: Beginners, quick readings, personality exploration</p>
          </div>
        </div>

        {/* Recommendation */}
        <HighlightBox type="tip">
          <p>My Recommendation: Learn BOTH</p>
          <div className="space-y-2">
            <p>1. Calculate both systems for any name</p>
            <p>2. Compare your two destiny numbers</p>
            <p>3. If they match = pure resonance (very accurate)</p>
            <p>4. If they differ = understand both interpretations</p>
            <p>5. Use Chaldean for final decisions, Pythagorean for general insight</p>
          </div>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Sparkles className="w-5 h-5" />
          </span>
          Master Both Systems
        </h2>

        <div className="rd-card rd-card--dark">
          <h3>The Truth About Numerology Systems</h3>
          <p>
            Both are valid. Both work. But they work differently.
          </p>

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="rd-card">
              <p>Chaldean</p>
              <p className="rd-small">Professional-grade accuracy (like medical imaging)</p>
            </div>
            <div className="rd-card">
              <p>Pythagorean</p>
              <p className="rd-small">Consumer-grade simplicity (like health trackers)</p>
            </div>
          </div>

          <div className="rd-card">
            <p>Your Choices:</p>
            <div className="rd-small space-y-2">
              <p><strong>Option 1:</strong> Use Pythagorean, simple to work out</p>
              <p><strong>Option 2:</strong> Use Chaldean, usual for names in India</p>
              <p><strong>Option 3:</strong> Master both, become an expert</p>
            </div>
          </div>

          <p className="text-center mt-6">
            Neither is proven better. Pick one and use it the same way each time.
          </p>
        </div>

        {/* Final CTA */}
        <div className="mt-8 text-center">
          <Link
            href="/tools/destiny-number"
            className="rd-btn">
            <Calculator className="w-5 h-5" />
            Compare Your Numbers in Both Systems
          </Link>
          <p className="rd-small mt-3">Free • Calculate Both • Instant Results</p>
        </div>

        {/* Related Tools */}
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <RelatedToolCard
            title="Destiny Number Calculator"
            description="Calculate your destiny in both Chaldean and Pythagorean systems"
            href="/tools/destiny-number"
            icon={<Calculator className="w-6 h-6" />} />
          <RelatedToolCard
            title="Name Correction Tool"
            description="Use Chaldean system for precise name corrections"
            href="/tools/name-correction"
            icon={<Star className="w-6 h-6" />} />
        </div>
      </section>
    </div>
  );
}
