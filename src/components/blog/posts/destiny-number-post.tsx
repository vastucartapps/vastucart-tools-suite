import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import { Calculator, Target, Star, Briefcase, Users, Heart, Shield, Sparkles, CheckCircle, Award, Edit3, X } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
} from '../blog-content';

interface DestinyNumberPostProps {
  locale: string;
}

export default function DestinyNumberPost({ locale }: DestinyNumberPostProps) {
  return (
    <div className="space-y-8">
      {/* Opening Truth */}
      <HighlightBox type="important">
        <p>Your Name Is a Code</p>
        <p>
          Your name is not random—it&apos;s a mathematical code that influences your entire destiny. Many people have names that don&apos;t match their purpose, creating constant friction. Understanding your Destiny Number helps you align or change your name.
        </p>
      </HighlightBox>

      {/* StatsCard */}
      <StatsCard
        stats={[
          { label: 'Destiny Types', value: '9' },
          { label: 'Source', value: 'Birth Name' },
          { label: 'Changeable', value: 'YES' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      {/* Section 1: What Is Destiny Number */}
      <section id="what-is-destiny">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Target className="w-5 h-5" />
          </span>
          What is Destiny Number?
        </h2>

        <p>
          Your <strong>Destiny Number</strong> (also called the Expression Number) is the{' '}
          <a href="https://en.wikipedia.org/wiki/Numerology#Pythagorean_system" target="_blank" rel="nofollow noopener noreferrer">numerological essence</a>{' '}
          of your full birth name. It reveals your life&apos;s true calling, natural talents, personality when fully expressed, and career potential based on ancient{' '}
          <a href="https://www.britannica.com/topic/gematria" target="_blank" rel="nofollow noopener noreferrer">letter-number correspondences</a>.
        </p>


        <div className="rd-card mt-6">
          <h3>How It Works</h3>
          <div className="rd-card space-y-3">
            <p className="rd-small"><strong>Step 1:</strong> Convert each letter to a number (A=1, B=2... Z=26)</p>
            <p className="rd-small"><strong>Step 2:</strong> Add all values together</p>
            <p className="rd-small"><strong>Step 3:</strong> Reduce to single digit (1-9)</p>

            <div className="rd-card mt-4">
              <p className="rd-small">Example: JOHN SMITH</p>
              <p className="rd-small">J(1) + O(6) + H(8) + N(5) + S(1) + M(4) + I(9) + T(2) + H(8) = 44</p>
              <p className="rd-small">44 → 4+4 = <strong>8 (Success & Power)</strong></p>
            </div>
          </div>
        </div>

        {/* Destiny vs Life Path */}
        <div className="rd-card mt-4">
          <h3>Destiny vs Life Path</h3>
          <div className="rd-card">
            <ReadingTable>
              <thead>
                <tr>
                  <th>Aspect</th>
                  <th>Destiny Number</th>
                  <th>Life Path Number</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Calculated from</td>
                  <td>Full birth name</td>
                  <td>Birth date</td>
                </tr>
                <tr>
                  <td>Reveals</td>
                  <td>Life calling & gifts</td>
                  <td>Soul&apos;s journey</td>
                </tr>
                <tr>
                  <td>Mutable?</td>
                  <td>YES (can change)</td>
                  <td>NO (fixed)</td>
                </tr>
                <tr>
                  <td>Impact</td>
                  <td>How you express yourself</td>
                  <td>Your core nature</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
          <p className="rd-small mt-3">Ideally, they work together. If they conflict, you experience inner tension.</p>
        </div>
      </section>

      <SectionDivider />

      {/* Section 2: How to Calculate */}
      <section id="how-to-calculate">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Calculator className="w-5 h-5" />
          </span>
          How to Calculate Your Destiny Number
        </h2>


        <div className="rd-card mt-6">
          <h3>Letter-to-Number Conversion Chart</h3>
          <div className="rd-card">
            <ReadingTable>
              <thead>
                <tr>
                  <th>A</th><th>B</th><th>C</th>
                  <th>D</th><th>E</th><th>F</th>
                  <th>G</th><th>H</th><th>I</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-center">1</td>
                  <td className="text-center">2</td>
                  <td className="text-center">3</td>
                  <td className="text-center">4</td>
                  <td className="text-center">5</td>
                  <td className="text-center">6</td>
                  <td className="text-center">7</td>
                  <td className="text-center">8</td>
                  <td className="text-center">9</td>
                </tr>
              </tbody>
            </ReadingTable>
            <ReadingTable>
              <thead>
                <tr>
                  <th>J</th><th>K</th><th>L</th>
                  <th>M</th><th>N</th><th>O</th>
                  <th>P</th><th>Q</th><th>R</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-center">1</td>
                  <td className="text-center">2</td>
                  <td className="text-center">3</td>
                  <td className="text-center">4</td>
                  <td className="text-center">5</td>
                  <td className="text-center">6</td>
                  <td className="text-center">7</td>
                  <td className="text-center">8</td>
                  <td className="text-center">9</td>
                </tr>
              </tbody>
            </ReadingTable>
            <ReadingTable>
              <thead>
                <tr>
                  <th>S</th><th>T</th><th>U</th>
                  <th>V</th><th>W</th><th>X</th>
                  <th>Y</th><th>Z</th><th></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-center">1</td>
                  <td className="text-center">2</td>
                  <td className="text-center">3</td>
                  <td className="text-center">4</td>
                  <td className="text-center">5</td>
                  <td className="text-center">6</td>
                  <td className="text-center">7</td>
                  <td className="text-center">8</td>
                  <td></td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
        </div>

        {/* Calculator CTA */}
        <div className="rd-card text-center mt-6">
          <h3> Calculate Your Destiny Number</h3>
          <p>
            Discover your name&apos;s hidden blueprint and life calling
          </p>
          <Link
            href="/tools/destiny-number"
            className="rd-btn">
            Calculate Your Destiny Number Now →
          </Link>
        </div>
      </section>

      <SectionDivider />

      {/* Section 3: 9 Destiny Numbers */}
      <section id="nine-destinies">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          The 9 Destiny Numbers Explained
        </h2>


        <div className="grid md:grid-cols-3 gap-4 mt-6">
          {/* Destiny 1 */}
          <div className="rd-card">
            <div className="rd-seal rd-seal--l mb-3">1</div>
            <h4>The Pioneer</h4>
            <p className="rd-small">Independence, leadership, innovation</p>
            <p className="rd-small">Lead, innovate, create new paths. Trust your vision.</p>
            <p className="rd-small"><strong>Careers:</strong> Entrepreneur, CEO, Inventor</p>
            <p className="rd-small mt-1">e.g., Steve Jobs, Oprah Winfrey</p>
          </div>

          {/* Destiny 2 */}
          <div className="rd-card">
            <div className="rd-seal rd-seal--l mb-3">2</div>
            <h4>The Diplomat</h4>
            <p className="rd-small">Cooperation, harmony, balance</p>
            <p className="rd-small">Bring people together. Create peace. Support visions.</p>
            <p className="rd-small"><strong>Careers:</strong> Diplomat, Counselor, HR</p>
            <p className="rd-small mt-1">e.g., Bill Clinton, Princess Diana</p>
          </div>

          {/* Destiny 3 */}
          <div className="rd-card">
            <div className="rd-seal rd-seal--l mb-3">3</div>
            <h4>The Communicator</h4>
            <p className="rd-small">Expression, creativity, communication</p>
            <p className="rd-small">Communicate, create, inspire. Share gifts with world.</p>
            <p className="rd-small"><strong>Careers:</strong> Writer, Actor, Designer</p>
            <p className="rd-small mt-1">e.g., Walt Disney, Marilyn Monroe</p>
          </div>

          {/* Destiny 4 */}
          <div className="rd-card">
            <div className="rd-seal rd-seal--l mb-3">4</div>
            <h4>The Builder</h4>
            <p className="rd-small">Structure, stability, hard work</p>
            <p className="rd-small">Build solid foundations. Create lasting structures.</p>
            <p className="rd-small"><strong>Careers:</strong> Engineer, Architect, Manager</p>
            <p className="rd-small mt-1">e.g., Warren Buffett</p>
          </div>

          {/* Destiny 5 */}
          <div className="rd-card">
            <div className="rd-seal rd-seal--l mb-3">5</div>
            <h4>The Adventurer</h4>
            <p className="rd-small">Freedom, change, versatility</p>
            <p className="rd-small">Experience variety. Bring freedom. Adapt and explore.</p>
            <p className="rd-small"><strong>Careers:</strong> Sales, Travel, Marketing</p>
            <p className="rd-small mt-1">e.g., Johnny Depp, Madonna</p>
          </div>

          {/* Destiny 6 */}
          <div className="rd-card">
            <div className="rd-seal rd-seal--l mb-3">6</div>
            <h4>The Caregiver</h4>
            <p className="rd-small">Service, responsibility, nurturing</p>
            <p className="rd-small">Care for others. Create family harmony. Serve with love.</p>
            <p className="rd-small"><strong>Careers:</strong> Nurse, Social Worker, Teacher</p>
            <p className="rd-small mt-1">e.g., Mother Teresa, Angelina Jolie</p>
          </div>

          {/* Destiny 7 */}
          <div className="rd-card">
            <div className="rd-seal rd-seal--l mb-3">7</div>
            <h4>The Seeker</h4>
            <p className="rd-small">Knowledge, spirituality, analysis</p>
            <p className="rd-small">Seek truth. Share spiritual wisdom. Research deeply.</p>
            <p className="rd-small"><strong>Careers:</strong> Researcher, Scientist, Philosopher</p>
            <p className="rd-small mt-1">e.g., Isaac Newton, Stephen Hawking</p>
          </div>

          {/* Destiny 8 */}
          <div className="rd-card">
            <div className="rd-seal rd-seal--l mb-3">8</div>
            <h4>The Achiever</h4>
            <p className="rd-small">Success, power, abundance</p>
            <p className="rd-small">Achieve success. Lead with integrity. Manifest goals.</p>
            <p className="rd-small"><strong>Careers:</strong> Business Owner, Executive, Banker</p>
            <p className="rd-small mt-1">e.g., Donald Trump, Oprah</p>
          </div>

          {/* Destiny 9 */}
          <div className="rd-card">
            <div className="rd-seal rd-seal--l mb-3">9</div>
            <h4>The Humanist</h4>
            <p className="rd-small">Compassion, completion, universality</p>
            <p className="rd-small">Serve humanity. Bring healing. Complete cycles.</p>
            <p className="rd-small"><strong>Careers:</strong> Healer, Activist, Therapist</p>
            <p className="rd-small mt-1">e.g., Audrey Hepburn, Nelson Mandela</p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 4: Name Change */}
      <section id="name-change">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Edit3 className="w-5 h-5" />
          </span>
          Name Correction & Change
        </h2>


        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="rd-card rd-card--warn">
            <h4>Signs Your Name Doesn&apos;t Serve You</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><X className="w-4 h-4 rd-no" aria-hidden="true" /> Constant struggle despite effort</li>
              <li className="flex items-center gap-2"><X className="w-4 h-4 rd-no" aria-hidden="true" /> Not expressing your true self</li>
              <li className="flex items-center gap-2"><X className="w-4 h-4 rd-no" aria-hidden="true" /> Career dissatisfaction despite success</li>
              <li className="flex items-center gap-2"><X className="w-4 h-4 rd-no" aria-hidden="true" /> Relationships don&apos;t feel authentic</li>
              <li className="flex items-center gap-2"><X className="w-4 h-4 rd-no" aria-hidden="true" /> Unexplained sense of limitation</li>
            </ul>
          </div>

          <div className="rd-card">
            <h4>Name Change Options</h4>
            <div className="space-y-3">
              <div className="rd-card">
                <p className="rd-small">Option 1: Legal Name Change</p>
                <p className="rd-small">Complete transformation, long-term results</p>
              </div>
              <div className="rd-card">
                <p className="rd-small">Option 2: Professional Name</p>
                <p className="rd-small">Use different name at work, practical for mid-career</p>
              </div>
              <div className="rd-card">
                <p className="rd-small">Option 3: Nickname Adoption</p>
                <p className="rd-small">Simplest method, immediate energy shift</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Conclusion */}
      <section id="conclusion">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Sparkles className="w-5 h-5" />
          </span>
          Align With Your Name
        </h2>

        <div className="rd-card mb-6">
          <p>Your Name Is Your First Gift to Yourself</p>
          <p>
            Your name is not random—it&apos;s a cosmic vibration that influences your entire life. The most successful people understand their Destiny Number and either embrace it fully OR change their name to align with their true calling.
          </p>
          <p>
            Will you continue living a life that doesn&apos;t match your name? Or will you align your identity with your true destiny?
          </p>
        </div>

        <HighlightBox type="tip">
          <p className="rd-yes">The Power of Alignment</p>
          <p>
            Your Destiny Number can suggest work you may enjoy. Weigh it with your skills and experience. Use our calculator to test potential names before committing to changes.
          </p>
        </HighlightBox>

        {/* Calculator CTA */}
        <div className="rd-card text-center mt-8">
          <h3> Decode Your Name&apos;s Blueprint</h3>
          <p>
            Calculate your Destiny Number and align with your true calling
          </p>
          <Link
            href="/tools/destiny-number"
            className="rd-btn">
            Calculate Your Destiny Number →
          </Link>
        </div>
      </section>

      {/* Related Tools */}
      <div className="grid md:grid-cols-2 gap-4 mt-8">
        <RelatedToolCard
          title="Life Path Number Calculator"
          description="Discover your soul&apos;s purpose from your birth date"
          href="/tools/life-path-number"
        />
        <RelatedToolCard
          title="Lucky Number Finder"
          description="Find your personal power numbers for success"
          href="/tools/lucky-number"
        />
        <RelatedToolCard
          title="Name Correction Tool"
          description="Optimize your name for better destiny alignment"
          href="/tools/name-correction"
        />
        <RelatedToolCard
          title="Business Name Analyzer"
          description="Check if your business name supports success"
          href="/tools/business-name"
        />
      </div>
    </div>
  );
}
