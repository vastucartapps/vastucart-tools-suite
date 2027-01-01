import { Link } from '@/i18n/navigation';
import { Calculator, Target, Star, Briefcase, TrendingUp, Users, Heart, Shield, Sparkles, CheckCircle, Award } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
} from '../blog-content';

interface LifePathNumberPostProps {
  locale: string;
}

export default function LifePathNumberPost({ locale }: LifePathNumberPostProps) {
  return (
    <div className="space-y-8">
      {/* Opening Truth */}
      <HighlightBox type="important">
        <p>Your Soul's Blueprint</p>
        <p>
          9 out of 10 people are living someone else's life instead of their own. They follow what parents want, what society expects, what seems "safe"—but they're ignoring their Life Path Number, which holds the coordinates to their true destiny.
        </p>
      </HighlightBox>

      {/* StatsCard */}
      <StatsCard
        stats={[
          { label: 'Life Paths', value: '9 Types' },
          { label: 'Calculation', value: 'Birth Date' },
          { label: 'Method', value: 'Date of birth' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      {/* Section 1: What Is Life Path Number */}
      <section id="what-is-lifepath">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Target className="w-5 h-5" />
          </span>
          What is Life Path Number?
        </h2>

        <p>
          Your <strong>Life Path Number</strong> is the most important number in{' '}
          <a href="https://en.wikipedia.org/wiki/Numerology" target="_blank" rel="nofollow noopener noreferrer">numerology</a>.
          It's calculated from your birth date and reveals your soul's primary purpose, core personality, natural talents, and life destiny. This concept has roots in ancient{' '}
          <a href="https://www.britannica.com/topic/Pythagoreanism" target="_blank" rel="nofollow noopener noreferrer">Pythagorean teachings</a>.
        </p>


        <div className="rd-card mt-6">
          <h3>How It Works</h3>
          <div className="rd-card space-y-3">
            <p className="rd-small"><strong>Step 1:</strong> Add all digits of month + day + year</p>
            <p className="rd-small"><strong>Step 2:</strong> Reduce to single digit (1-9)</p>
            <p className="rd-small"><strong>Result:</strong> Your Life Path Number</p>

            <div className="rd-card mt-4">
              <p className="rd-small">Example: Born July 15, 1990</p>
              <ul className="space-y-1 ml-4 list-disc">
                <li>7 + 1 + 5 + 1 + 9 + 9 + 0 = 32</li>
                <li>3 + 2 = 5</li>
                <li><strong>Life Path Number = 5</strong></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="rd-card">
            <h4>Why It Matters</h4>
            <FeatureList
              items={[
                'Your soul\'s primary purpose',
                'Your core personality traits',
                'Your natural talents and gifts',
                'Your life lessons to master',
                'Your destiny unfolds through this number',
              ]}
              variant="check"
            />
          </div>

          <div className="rd-card">
            <h4>The 9-Year Cycle</h4>
            <p className="rd-small">Numerology operates in 9-year cycles. Each cycle teaches different lessons.</p>
            <p className="rd-small">Understanding your Life Path helps you navigate these cycles consciously instead of randomly.</p>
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
          How to Calculate Your Number
        </h2>

        <div className="rd-card text-center mb-6">
          <h3> Calculate Your Life Path Number</h3>
          <p>
            Discover your soul's purpose and life blueprint instantly
          </p>
          <Link
            href="/tools/life-path-number"
            className="rd-btn">
            Calculate Your Life Path Number →
          </Link>
        </div>


        <div className="rd-card mt-6">
          <h3>Master Numbers (11, 22, 33)</h3>
          <p className="rd-small">
            If your reduced number is 11, 22, or 33, you have a <strong>Master Number</strong>.
            Master Numbers carry higher spiritual vibrations and greater challenges. They come up less often than the single numbers.
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* Section 3: The 9 Life Path Numbers */}
      <section id="nine-numbers">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          The 9 Life Path Numbers Explained
        </h2>

        <p>
          Each number represents a distinct soul journey with unique purpose, gifts, and challenges.
        </p>


        <div className="grid md:grid-cols-1 gap-4 mt-6">
          {/* Life Path 1 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                1
              </div>
              <div className="flex-1">
                <h3>Life Path 1: The Leader</h3>
                <p className="rd-small">Core Purpose: Initiate, innovate, lead</p>
                <div className="grid md:grid-cols-2 gap-3 mb-3">
                  <div className="rd-card">
                    <p className="rd-small">Personality</p>
                    <p className="rd-small">Independent, ambitious, determined. Natural pioneers and trailblazers.</p>
                  </div>
                  <div className="rd-card">
                    <p className="rd-small rd-yes">Gifts</p>
                    <p className="rd-small">Leadership ability, courage, originality and vision</p>
                  </div>
                  <div className="rd-card">
                    <p className="rd-small rd-no">Challenge</p>
                    <p className="rd-small">Self-doubt, stubbornness, loneliness from independence</p>
                  </div>
                  <div className="rd-card">
                    <p className="rd-small">Best Careers</p>
                    <p className="rd-small">Entrepreneur, CEO, Manager, Innovator, Military Officer</p>
                  </div>
                </div>
                <p className="rd-small">Life Lesson: Learn to trust yourself and take the first step</p>
              </div>
            </div>
          </div>

          {/* Life Path 2 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                2
              </div>
              <div className="flex-1">
                <h3>Life Path 2: The Peacemaker</h3>
                <p className="rd-small">Core Purpose: Cooperate, balance, harmonize</p>
                <div className="grid md:grid-cols-2 gap-3 mb-3">
                  <div className="rd-card">
                    <p className="rd-small">Personality</p>
                    <p className="rd-small">Diplomatic, sensitive, intuitive. Natural healers and counselors.</p>
                  </div>
                  <div className="rd-card">
                    <p className="rd-small rd-yes">Gifts</p>
                    <p className="rd-small">Diplomacy and tact, intuition and empathy, mediation</p>
                  </div>
                  <div className="rd-card">
                    <p className="rd-small rd-no">Challenge</p>
                    <p className="rd-small">Overly dependent, difficulty deciding, emotional sensitivity</p>
                  </div>
                  <div className="rd-card">
                    <p className="rd-small">Best Careers</p>
                    <p className="rd-small">Counselor, Therapist, HR, Teacher, Mediator, Artist</p>
                  </div>
                </div>
                <p className="rd-small">Life Lesson: Assert yourself while maintaining harmony</p>
              </div>
            </div>
          </div>

          {/* Life Path 3 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                3
              </div>
              <div className="flex-1">
                <h3>Life Path 3: The Creative</h3>
                <p className="rd-small">Core Purpose: Create, express, inspire</p>
                <div className="grid md:grid-cols-2 gap-3 mb-3">
                  <div className="rd-card">
                    <p className="rd-small">Personality</p>
                    <p className="rd-small">Creative, communicative, optimistic. Natural artists.</p>
                  </div>
                  <div className="rd-card">
                    <p className="rd-small rd-yes">Gifts</p>
                    <p className="rd-small">Artistic talent, communication skills, charisma</p>
                  </div>
                  <div className="rd-card">
                    <p className="rd-small rd-no">Challenge</p>
                    <p className="rd-small">Lack of focus, scattered energy, inconsistency</p>
                  </div>
                  <div className="rd-card">
                    <p className="rd-small">Best Careers</p>
                    <p className="rd-small">Artist, Writer, Speaker, Entertainer, Designer</p>
                  </div>
                </div>
                <p className="rd-small">Life Lesson: Channel creativity into tangible results</p>
              </div>
            </div>
          </div>

          {/* Life Paths 4-9 in condensed grid format */}
          <div className="grid md:grid-cols-3 gap-4">
            {/* Path 4 */}
            <div className="rd-card">
              <div className="rd-seal rd-seal--l mb-3">4</div>
              <h4>The Builder</h4>
              <p className="rd-small">Build, stabilize, organize</p>
              <p className="rd-small">Practical, reliable, stable. Natural systems thinkers.</p>
              <p className="rd-small"><strong>Careers:</strong> Engineer, Architect, Accountant</p>
            </div>

            {/* Path 5 */}
            <div className="rd-card">
              <div className="rd-seal rd-seal--l mb-3">5</div>
              <h4>The Freedom Seeker</h4>
              <p className="rd-small">Experience, explore, adapt</p>
              <p className="rd-small">Adventurous, curious, adaptable. Crave variety.</p>
              <p className="rd-small"><strong>Careers:</strong> Travel, Sales, Marketing, Journalist</p>
            </div>

            {/* Path 6 */}
            <div className="rd-card">
              <div className="rd-seal rd-seal--l mb-3">6</div>
              <h4>The Nurturer</h4>
              <p className="rd-small">Care, nurture, serve</p>
              <p className="rd-small">Loving, responsible, nurturing. Natural caregivers.</p>
              <p className="rd-small"><strong>Careers:</strong> Nurse, Counselor, Teacher, Chef</p>
            </div>

            {/* Path 7 */}
            <div className="rd-card">
              <div className="rd-seal rd-seal--l mb-3">7</div>
              <h4>The Seeker</h4>
              <p className="rd-small">Seek, analyze, understand</p>
              <p className="rd-small">Introspective, analytical, spiritual. Philosophers.</p>
              <p className="rd-small"><strong>Careers:</strong> Researcher, Philosopher, Therapist</p>
            </div>

            {/* Path 8 */}
            <div className="rd-card">
              <div className="rd-seal rd-seal--l mb-3">8</div>
              <h4>The Achiever</h4>
              <p className="rd-small">Succeed, manifest, lead</p>
              <p className="rd-small">Ambitious, powerful, magnetic. Born leaders.</p>
              <p className="rd-small"><strong>Careers:</strong> Executive, Entrepreneur, Banker</p>
            </div>

            {/* Path 9 */}
            <div className="rd-card">
              <div className="rd-seal rd-seal--l mb-3">9</div>
              <h4>The Humanitarian</h4>
              <p className="rd-small">Serve, heal, transcend</p>
              <p className="rd-small">Compassionate, idealistic. Natural healers.</p>
              <p className="rd-small"><strong>Careers:</strong> Healer, Therapist, Social Activist</p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 4: Career Alignment */}
      <section id="career">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Briefcase className="w-5 h-5" />
          </span>
          Career Alignment by Life Path
        </h2>

        <p>
          Your ideal career matches your Life Path Number. Taking a wrong job is like wearing shoes on the wrong feet—possible but uncomfortable.
        </p>


        <div className="rd-card mt-6">
          <h3>The Magic of Alignment</h3>
          <p className="rd-small">
            Most people ignore their natural gifts because society pushes them toward different careers, parents wanted different paths, or insecurity made them doubt their abilities.
          </p>
          <p className="rd-small">
            The magic happens when you align your career with your natural gifts. A Life Path 3 (creative) will struggle as an accountant but thrive as a designer. A Life Path 8 (achiever) will be bored as a teacher but excel as an entrepreneur.
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Conclusion */}
      <section id="conclusion">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Sparkles className="w-5 h-5" />
          </span>
          Embrace Your Destiny
        </h2>

        <div className="rd-card mb-6">
          <p>The Ultimate Truth</p>
          <p>
            Your Life Path Number is your soul's <strong>contract with itself</strong>. Before you incarnated, your soul chose this path. This number. This purpose.
          </p>

          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <div className="rd-card rd-card--good">
              <p className="rd-small rd-yes">When You Live Aligned:</p>
              <FeatureList
                items={[
                  'Everything flows effortlessly',
                  'You feel fulfilled and purposeful',
                  'Opportunities appear spontaneously',
                  'You attract your "tribe"',
                  'You make a unique impact',
                ]}
                variant="check"
              />
            </div>
            <div className="rd-card rd-card--warn">
              <p className="rd-small rd-no">When You Ignore Your Number:</p>
              <ul className="space-y-1 ml-4">
                <li> Everything feels forced</li>
                <li> You feel lost and confused</li>
                <li> Opportunities are scarce</li>
                <li> Relationships feel misaligned</li>
                <li> Your potential remains dormant</li>
              </ul>
            </div>
          </div>
        </div>

        <HighlightBox type="tip">
          <p className="rd-yes">The Choice Is Yours</p>
          <p>
            The goal of your life isn't success or wealth—it's <strong>fulfilling your Life Path Number</strong>. Stop living by accident. Start living by design. Your Life Path is calling. Will you answer?
          </p>
        </HighlightBox>

        {/* Calculator CTA */}
        <div className="rd-card text-center mt-8">
          <h3> Discover Your Soul's Blueprint</h3>
          <p>
            Calculate your Life Path Number and align with your true purpose
          </p>
          <Link
            href="/tools/life-path-number"
            className="rd-btn">
            Calculate Your Life Path Number →
          </Link>
        </div>
      </section>

      {/* Related Tools */}
      <div className="grid md:grid-cols-2 gap-4 mt-8">
        <RelatedToolCard
          title="Destiny Number Calculator"
          description="Discover your name's destiny and how it complements your Life Path"
          href="/tools/destiny-number"
        />
        <RelatedToolCard
          title="Lucky Number Finder"
          description="Find your personal power numbers for success and manifestation"
          href="/tools/lucky-number"
        />
        <RelatedToolCard
          title="Bhagyodaya Year Calculator"
          description="Understand this year's personal energy and life cycle phase"
          href="/tools/bhagyodaya-year"
        />
        <RelatedToolCard
          title="Love Compatibility Calculator"
          description="Check Life Path compatibility with your partner for relationship alignment"
          href="/tools/love-compatibility-numerology"
        />
      </div>
    </div>
  );
}
