import React from 'react';
import { Link } from '@/i18n/navigation';
import {
  Baby,
  Heart,
  Star,
  Crown,
  Sparkles,
  Calculator,
  Users,
  Lightbulb,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Target,
  Palette,
  Shield,
  Compass,
  BookOpen,
  Brain,
  Zap,
  Gift
} from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  StatsCard
} from '../blog-content';

interface ChildNamePostProps {
  locale: string;
}

export default function ChildNamePost({ locale }: ChildNamePostProps) {
  return (
    <article>
      {/* Introduction */}
      <div className="rd-card mb-12">
        <p>
          <strong>&quot;What&apos;s the perfect name for my baby? Will it affect their future?&quot;</strong>
        </p>
        <p>
          Here&apos;s what parents rarely consider: <strong>Your child&apos;s name carries numerological vibration that directly influences their personality, career, relationships, and life success.</strong>
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="rd-card rd-card--good">
            <h4 className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              Lucky Names Attract
            </h4>
            <ul className="space-y-1">
              <li>Success and confidence</li>
              <li>Natural opportunities</li>
              <li>Achievement and growth</li>
              <li>Life advantages</li>
            </ul>
          </div>
          <div className="rd-card rd-card--warn">
            <h4 className="flex items-center gap-2">
              <XCircle className="w-5 h-5" />
              Challenging Names Create
            </h4>
            <ul className="space-y-1">
              <li>Obstacles and struggle</li>
              <li>Self-doubt issues</li>
              <li>Limitation patterns</li>
              <li>Misaligned paths</li>
            </ul>
          </div>
        </div>

        <HighlightBox type="tip">
          <p>The Power of a Lucky Name</p>
          <p>Choosing a lucky name for your child sets them up for success, confidence, and aligned opportunities throughout their life.</p>
        </HighlightBox>
      </div>

      <StatsCard
        stats={[
          { label: 'Impact', value: 'Lifetime' },
          { label: 'Numbers', value: '1-9' },
          { label: 'Analysis', value: 'Instant' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      {/* Why Baby Names Matter */}
      <section id="why-matter">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Baby className="w-5 h-5" />
          </span>
          Why Baby Names Matter
        </h2>

        <p>
          Your child&apos;s name influences their entire life. Use our <Link href="/tools/child-name">Child Name Suggester</Link> to find the perfect lucky name.
        </p>


        <div className="grid md:grid-cols-2 gap-6 my-8">
          <InfoCard title="The Numerology Science">
            <p>Numerology connects letters to numbers (A=1, B=2... Z=26). Your child&apos;s name reduces to a single number (1-9) that represents:</p>
            <FeatureList
              items={[
                'Life Path (destiny)',
                'Personality traits',
                'Natural talents',
                'Life challenges',
                'Career alignment'
              ]}
              variant="check"
            />
          </InfoCard>

          <InfoCard title="The Psychology Effect">
            <p>Psychology shows names influence:</p>
            <FeatureList
              items={[
                'Self-perception and confidence',
                'How others perceive the child',
                'Career prospects',
                'Relationship patterns'
              ]}
              variant="check"
            />
            <p className="mt-3">Combined effect: Name shapes child&apos;s entire life trajectory.</p>
          </InfoCard>
        </div>

        <HighlightBox type="note">
          <p>समझें हिंदी में</p>
          <p>&quot;Baby ka naam matlab unka personality aur destiny. Agar naam lucky hai toh naturally confident rehte hain, opportunities naturally aate hain, success easier milti hai. Agar naam challenging hai toh struggle zyada hoti hai.&quot;</p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* How Names Influence Personality */}
      <section id="personality">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Brain className="w-5 h-5" />
          </span>
          How Names Influence Personality
        </h2>

        <p>
          Each number (1-9) creates specific personality traits in children.
        </p>


        <div className="grid md:grid-cols-3 gap-4 my-8">
          {/* Number 1 */}
          <div className="rd-card">
            <div className="rd-seal mb-3">1</div>
            <h4>Number 1</h4>
            <ul className="space-y-1">
              <li>• Natural leaders</li>
              <li>• Independent thinkers</li>
              <li>• Ambitious achievers</li>
              <li>• Courageous personalities</li>
            </ul>
          </div>

          {/* Number 2 */}
          <div className="rd-card">
            <div className="rd-seal mb-3">2</div>
            <h4>Number 2</h4>
            <ul className="space-y-1">
              <li>• Sensitive, artistic</li>
              <li>• Team players</li>
              <li>• Diplomatic minded</li>
              <li>• Relationship-focused</li>
            </ul>
          </div>

          {/* Number 3 */}
          <div className="rd-card">
            <div className="rd-seal mb-3">3</div>
            <h4>Number 3</h4>
            <ul className="space-y-1">
              <li>• Creative, expressive</li>
              <li>• Outgoing, social</li>
              <li>• Communicative</li>
              <li>• Joyful nature</li>
            </ul>
          </div>

          {/* Number 4 */}
          <div className="rd-card">
            <div className="rd-seal mb-3">4</div>
            <h4>Number 4</h4>
            <ul className="space-y-1">
              <li>• Practical, grounded</li>
              <li>• Responsible, reliable</li>
              <li>• Organized minded</li>
              <li>• Hardworking nature</li>
            </ul>
          </div>

          {/* Number 5 */}
          <div className="rd-card">
            <div className="rd-seal mb-3">5</div>
            <h4>Number 5</h4>
            <ul className="space-y-1">
              <li>• Adventurous, flexible</li>
              <li>• Freedom-loving</li>
              <li>• Curious, explorative</li>
              <li>• Variable interests</li>
            </ul>
          </div>

          {/* Number 6 */}
          <div className="rd-card">
            <div className="rd-seal mb-3">6</div>
            <h4>Number 6</h4>
            <ul className="space-y-1">
              <li>• Nurturing, caring</li>
              <li>• Family-focused</li>
              <li>• Responsible helpers</li>
              <li>• Harmony seekers</li>
            </ul>
          </div>

          {/* Number 7 */}
          <div className="rd-card">
            <div className="rd-seal mb-3">7</div>
            <h4>Number 7</h4>
            <ul className="space-y-1">
              <li>• Spiritual, analytical</li>
              <li>• Deep thinkers</li>
              <li>• Introspective</li>
              <li>• Wisdom-focused</li>
            </ul>
          </div>

          {/* Number 8 */}
          <div className="rd-card rd-card--good">
            <div className="rd-seal mb-3">8</div>
            <h4>Number 8</h4>
            <ul className="space-y-1">
              <li>• Ambitious, powerful</li>
              <li>• Natural leaders</li>
              <li>• Success-driven</li>
              <li>• Confident personalities</li>
            </ul>
          </div>

          {/* Number 9 */}
          <div className="rd-card rd-card--warn">
            <div className="rd-seal mb-3">9</div>
            <h4>Number 9</h4>
            <ul className="space-y-1">
              <li>• Compassionate, wise</li>
              <li>• Universal thinkers</li>
              <li>• Idealistic</li>
              <li>• Service-oriented</li>
            </ul>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Lucky Numbers for Children */}
      <section id="lucky-numbers">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          Lucky Numbers for Children
        </h2>

        <p>
          Not all numbers are ideal for children. Here&apos;s the ranking based on their influence on a child&apos;s life.
        </p>


        {/* Best Numbers */}
        <h3>Best Numbers for Children</h3>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Rank 1 */}
          <div className="rd-card rd-card--good relative">
            <div className="rd-chip">
              RANK #1
            </div>
            <div className="flex items-center gap-3 mb-4">
              <div className="rd-seal rd-seal--l">1</div>
              <div>
                <h4>Number 1: Leadership</h4>
                <p className="rd-small rd-yes">HIGHLY RECOMMENDED</p>
              </div>
            </div>
            <FeatureList
              items={[
                'Natural leadership',
                'Confidence and courage',
                'Success attraction',
                'Achievement focus'
              ]}
              variant="star"
            />
            <p className="rd-small rd-yes mt-3">Ideal for: Children you want naturally confident and successful</p>
          </div>

          {/* Rank 2 */}
          <div className="rd-card relative">
            <div className="rd-chip">
              RANK #2
            </div>
            <div className="flex items-center gap-3 mb-4">
              <div className="rd-seal rd-seal--l">3</div>
              <div>
                <h4>Number 3: Creativity</h4>
                <p className="rd-small">RECOMMENDED</p>
              </div>
            </div>
            <FeatureList
              items={[
                'Creativity and joy',
                'Social confidence',
                'Communication skills',
                'Fun-loving nature'
              ]}
              variant="star"
            />
            <p className="rd-small mt-3">Ideal for: Creative children, extroverts</p>
          </div>

          {/* Rank 3 */}
          <div className="rd-card relative">
            <div className="rd-chip">
              RANK #3
            </div>
            <div className="flex items-center gap-3 mb-4">
              <div className="rd-seal rd-seal--l">6</div>
              <div>
                <h4>Number 6: Harmony</h4>
                <p className="rd-small">RECOMMENDED</p>
              </div>
            </div>
            <FeatureList
              items={[
                'Family bonding',
                'Caring nature',
                'Responsibility',
                'Emotional intelligence'
              ]}
              variant="star"
            />
            <p className="rd-small mt-3">Ideal for: Family-focused children</p>
          </div>

          {/* Rank 4 */}
          <div className="rd-card relative">
            <div className="rd-chip">
              RANK #4
            </div>
            <div className="flex items-center gap-3 mb-4">
              <div className="rd-seal rd-seal--l">8</div>
              <div>
                <h4>Number 8: Power</h4>
                <p className="rd-small">RECOMMENDED</p>
              </div>
            </div>
            <FeatureList
              items={[
                'Ambition and power',
                'Success attraction',
                'Confidence',
                'Achievement drive'
              ]}
              variant="star"
            />
            <p className="rd-small mt-3">Ideal for: Children destined for success</p>
          </div>
        </div>

        {/* Neutral Numbers */}
        <h3>Neutral Numbers</h3>
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-2">
              <div className="rd-seal">4</div>
              <h4>Number 4: Practical, grounded</h4>
            </div>
            <p className="rd-small">Good for stability and reliability</p>
          </div>
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-2">
              <div className="rd-seal">7</div>
              <h4>Number 7: Spiritual, thoughtful</h4>
            </div>
            <p className="rd-small">Good for wisdom and analysis</p>
          </div>
        </div>

        {/* Challenging Numbers */}
        <h3>Challenging Numbers</h3>
        <HighlightBox type="warning">
          <p>Proceed With Caution</p>
          <p>These numbers aren&apos;t bad but may create specific challenges:</p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="rd-card">
              <span>Number 2:</span>
              <p className="rd-small">Very sensitive, may struggle with confidence</p>
            </div>
            <div className="rd-card">
              <span>Number 5:</span>
              <p className="rd-small">Too much change, may lack focus</p>
            </div>
            <div className="rd-card">
              <span>Number 9:</span>
              <p className="rd-small">Completion energy, may feel transient</p>
            </div>
          </div>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Best Boys Names */}
      <section id="boys-names">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Crown className="w-5 h-5" />
          </span>
          Best Boys Names by Number
        </h2>

        <p>
          Lucky boys names organized by their numerological value.
        </p>

        <div className="space-y-4">
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="rd-seal">1</div>
              <div>
                <h4>Number 1: Leadership Names</h4>
                <p className="rd-small">Natural leaders, confident, ambitious</p>
              </div>
            </div>
            <div className="rd-card">
              <p>Arjun, Aditya, Amar, Arnav, Aryan, Akshay, Aarav</p>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="rd-seal">3</div>
              <div>
                <h4>Number 3: Creativity Names</h4>
                <p className="rd-small">Creative, communicative, social</p>
              </div>
            </div>
            <div className="rd-card">
              <p>Rohan, Ravi, Ritesh, Rajesh, Raghav, Rohit, Rahul</p>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="rd-seal">4</div>
              <div>
                <h4>Number 4: Stability Names</h4>
                <p className="rd-small">Grounded, responsible, reliable</p>
              </div>
            </div>
            <div className="rd-card">
              <p>Vikas, Vihaan, Viraj, Vinay, Vivek, Vikram, Varun</p>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="rd-seal">6</div>
              <div>
                <h4>Number 6: Harmony Names</h4>
                <p className="rd-small">Caring, responsible, harmonious</p>
              </div>
            </div>
            <div className="rd-card">
              <p>Nishant, Nikhil, Naveen, Nirmal, Naresh, Nirav, Navraj</p>
            </div>
          </div>

          <div className="rd-card rd-card--good">
            <div className="flex items-center gap-3 mb-3">
              <div className="rd-seal">8</div>
              <div>
                <h4>Number 8: Power Names</h4>
                <p className="rd-small rd-yes">Ambitious, confident, successful</p>
              </div>
            </div>
            <div className="rd-card">
              <p>Harsh, Harshit, Hemang, Hemant, Hari, Hardik, Hitesh</p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Best Girls Names */}
      <section id="girls-names">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Heart className="w-5 h-5" />
          </span>
          Best Girls Names by Number
        </h2>

        <p>
          Lucky girls names organized by their numerological value.
        </p>


        <div className="space-y-4 my-8">
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="rd-seal">1</div>
              <div>
                <h4>Number 1: Leadership Names</h4>
                <p className="rd-small">Confident, independent, ambitious</p>
              </div>
            </div>
            <div className="rd-card">
              <p>Avni, Anjali, Aanya, Alisha, Arpita, Aishwarya, Ashika</p>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="rd-seal">3</div>
              <div>
                <h4>Number 3: Creativity Names</h4>
                <p className="rd-small">Creative, expressive, joyful</p>
              </div>
            </div>
            <div className="rd-card">
              <p>Riddhi, Riya, Richa, Rhea, Ragini, Rajni, Rohini</p>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="rd-seal">4</div>
              <div>
                <h4>Number 4: Stability Names</h4>
                <p className="rd-small">Grounded, responsible, reliable</p>
              </div>
            </div>
            <div className="rd-card">
              <p>Medha, Meera, Maitri, Minal, Megha, Malini, Medhavi</p>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="rd-seal">6</div>
              <div>
                <h4>Number 6: Harmony Names</h4>
                <p className="rd-small">Caring, harmonious, family-focused</p>
              </div>
            </div>
            <div className="rd-card">
              <p>Priya, Pooja, Padma, Pallavi, Poonam, Piya, Pramila</p>
            </div>
          </div>

          <div className="rd-card rd-card--good">
            <div className="flex items-center gap-3 mb-3">
              <div className="rd-seal">8</div>
              <div>
                <h4>Number 8: Power Names</h4>
                <p className="rd-small rd-yes">Confident, ambitious, successful</p>
              </div>
            </div>
            <div className="rd-card">
              <p>Shreya, Shilpa, Shweta, Shailey, Shubhra, Shashwati, Sheela</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="rd-card text-center my-8">
          <h3>Find Lucky Names for Your Baby</h3>
          <p>Get personalized lucky name suggestions for boys and girls</p>
          <Link
            href="/tools/child-name"
            className="rd-btn">
            Get Lucky Baby Names
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <SectionDivider />

      {/* Name Selection Strategy */}
      <section id="strategy">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Lightbulb className="w-5 h-5" />
          </span>
          Name Selection Strategy
        </h2>


        <div className="space-y-6 my-8">
          {/* Step 1 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <span className="rd-seal">1</span>
              <div>
                <h4>Decide Your Goal for Child</h4>
                <p>What do you want your child to naturally embody?</p>
                <div className="rd-card space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Confidence & leadership? → Choose <strong>1 or 8</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Creativity & joy? → Choose <strong>3</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Responsibility & caring? → Choose <strong>6</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Stability & groundedness? → Choose <strong>4</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Wisdom & depth? → Choose <strong>7</strong></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <span className="rd-seal">2</span>
              <div>
                <h4>Create Shortlist</h4>
                <p>List potential names matching desired number.</p>
                <div className="rd-card">
                  <p className="rd-small"><strong>Example:</strong> If you want leadership (1), shortlist: Arjun, Aditya, Amar, Aarav</p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <span className="rd-seal">3</span>
              <div>
                <h4>Calculate Name Numbers</h4>
                <p>Verify each name reduces to desired number:</p>
                <div className="rd-card">
                  <p>ARJUN: A(1) + R(9) + J(1) + U(3) + N(5) = 19 = 1+9 = <strong>1 </strong></p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="rd-card rd-card--good">
            <div className="flex items-start gap-4">
              <span className="rd-seal">4</span>
              <div>
                <h4>Test With Family</h4>
                <p>Say each name aloud with last name. Feel which name fits best energetically.</p>
                <p>Your intuition knows which frequency resonates.</p>
              </div>
            </div>
          </div>

          {/* Step 5 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <span className="rd-seal">5</span>
              <div>
                <h4>Verify Across Systems</h4>
                <p>Some parents cross-check:</p>
                <FeatureList
                  items={[
                    'Vedic numerology',
                    'Western numerology',
                    'Astrological compatibility',
                    'Family traditions'
                  ]}
                  variant="check"
                />
                <p className="mt-3">Choose name that aligns with multiple systems.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <div className="rd-card rd-card--dark">
          <h2 className="flex items-center gap-3">
            <Gift className="w-8 h-8" />
            Your Child&apos;s First Gift
          </h2>

          <p>
            <strong>Your child&apos;s name is their first gift. Make it powerful.</strong>
          </p>

          <div className="rd-card mb-6">
            <p>When you choose a lucky name, you&apos;re giving them:</p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Natural confidence</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Personality alignment</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Success attraction</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Life advantages</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Aligned opportunities</span>
              </li>
            </ul>
          </div>

          <p>
            Children with lucky names believe in themselves naturally, attract supportive people, pursue aligned paths, and achieve their potential.
          </p>

          <p>
            Take time to choose. This decision shapes their life.
          </p>

          <div className="text-center">
            <Link
              href="/tools/child-name"
              className="rd-btn">
              <Baby className="w-6 h-6" />
              Get Lucky Baby Names
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Related Tools */}
      <section>
        <h3>Related Numerology Tools</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href="/tools/name-correction" className="rd-card block">
            <h4>Name Correction Tool</h4>
            <p className="rd-small">Optimize existing names for better luck</p>
          </Link>
          <Link href="/tools/life-path-number" className="rd-card block">
            <h4>Life Path Number</h4>
            <p className="rd-small">Discover your child&apos;s life purpose</p>
          </Link>
          <Link href="/tools/destiny-number" className="rd-card block">
            <h4>Destiny Number</h4>
            <p className="rd-small">Calculate life destiny from name</p>
          </Link>
          <Link href="/tools/nakshatra" className="rd-card block">
            <h4>Nakshatra Calculator</h4>
            <p className="rd-small">Find birth star for name selection</p>
          </Link>
        </div>
      </section>

      <div className="rd-card rd-card--dark my-10 text-center">
        <p className="rd-eye">Free Family Numerology Tool</p>
        <h3>Find Lucky Baby Names for Both Parents</h3>
        <p className="rd-small max-w-xl mx-auto">Enter both parents&apos; dates of birth to shortlist meaningful baby names with Devanagari script, meanings &amp; live filters.</p>
        <Link href="/tools/child-name" className="rd-btn">
          Open Baby Name Calculator →
        </Link>
      </div>
    </article>
  );
}
