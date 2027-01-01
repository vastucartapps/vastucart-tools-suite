import React from 'react';
import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import {
  Sparkles,
  Calculator,
  AlertTriangle,
  Search,
  FileText,
  Clock,
  Target,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RefreshCw,
  Heart,
  Briefcase,
  DollarSign,
  User,
  Users,
  Shield,
  Zap,
  TrendingUp,
  Calendar,
  Globe,
  Mail,
  CreditCard,
  Building2
} from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  StatsCard
} from '../blog-content';

interface NameCorrectionPostProps {
  locale: string;
}

export default function NameCorrectionPost({ locale }: NameCorrectionPostProps) {
  return (
    <article>
      {/* Introduction */}
      <div className="rd-card mb-12">
        <p>
          <strong>&quot;Is my name holding me back? Should I change it?&quot;</strong>
        </p>
        <p>
          Here&apos;s what successful people know: <strong>Your name&apos;s numerology directly influences your life outcomes, opportunities, and success levels.</strong>
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="rd-card rd-card--warn">
            <h4 className="flex items-center gap-2">
              <XCircle className="w-5 h-5" />
              If Your Name is Unlucky
            </h4>
            <ul className="space-y-1">
              <li>Working against your natural vibration</li>
              <li>Attracting misaligned opportunities</li>
              <li>Facing unnecessary obstacles</li>
              <li>Limiting your potential</li>
            </ul>
          </div>
          <div className="rd-card rd-card--good">
            <h4 className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              Name Correction Involves
            </h4>
            <ul className="space-y-1">
              <li>Calculating current name&apos;s vibration</li>
              <li>Identifying unlucky number problems</li>
              <li>Choosing a new lucky name</li>
              <li>Maximizing results from change</li>
            </ul>
          </div>
        </div>

        <HighlightBox type="tip">
          <p>The Power of Name Correction</p>
          <p>A new spelling does not change your life by itself. Some people find it gives them a fresh start.</p>
        </HighlightBox>
      </div>

      <StatsCard
        stats={[
          { label: 'System', value: 'Chaldean' },
          { label: 'Input', value: 'Name + birth date' },
          { label: 'Analysis', value: 'Instant' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      {/* Do You Need Name Correction */}
      <section id="need-correction">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Search className="w-5 h-5" />
          </span>
          Do You Need Name Correction?
        </h2>

        <p>
          Signs you may need <Link href="/tools/name-correction">name correction</Link>:
        </p>


        <div className="grid md:grid-cols-2 gap-6 my-8">
          {/* Red Flag 1 */}
          <div className="rd-card rd-card--warn">
            <div className="flex items-center gap-3 mb-4">
              <div className="rd-seal">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3>RED FLAG #1: Constant Struggle</h3>
            </div>
            <p className="rd-small">Despite hard work and intelligence:</p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <XCircle className="rd-no w-4 h-4" />
                Promotions pass you by
              </li>
              <li className="flex items-center gap-2">
                <XCircle className="rd-no w-4 h-4" />
                Relationships don&apos;t work out
              </li>
              <li className="flex items-center gap-2">
                <XCircle className="rd-no w-4 h-4" />
                Money doesn&apos;t stick
              </li>
              <li className="flex items-center gap-2">
                <XCircle className="rd-no w-4 h-4" />
                Nothing seems easy
              </li>
            </ul>
            <p className="rd-small rd-no mt-3">Possible cause: Unlucky name number blocking natural flow</p>
          </div>

          {/* Red Flag 2 */}
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="rd-seal">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3>RED FLAG #2: Misalignment Feeling</h3>
            </div>
            <p className="rd-small">You feel:</p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <XCircle className="w-4 h-4" />
                Name doesn&apos;t fit your personality
              </li>
              <li className="flex items-center gap-2">
                <XCircle className="w-4 h-4" />
                Like you&apos;re swimming upstream
              </li>
              <li className="flex items-center gap-2">
                <XCircle className="w-4 h-4" />
                Underestimated by others
              </li>
              <li className="flex items-center gap-2">
                <XCircle className="w-4 h-4" />
                Unfulfilled despite achievements
              </li>
            </ul>
            <p className="rd-small mt-3">Possible cause: Name vibration mismatched with core number</p>
          </div>

          {/* Red Flag 3 */}
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="rd-seal">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3>RED FLAG #3: Repeated Patterns</h3>
            </div>
            <p className="rd-small">Same problems keep happening:</p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <XCircle className="w-4 h-4" />
                Relationship issues (number 2 = codependency)
              </li>
              <li className="flex items-center gap-2">
                <XCircle className="w-4 h-4" />
                Career instability (number 5 = change)
              </li>
              <li className="flex items-center gap-2">
                <XCircle className="w-4 h-4" />
                Financial loss (number 9 = endings)
              </li>
              <li className="flex items-center gap-2">
                <XCircle className="w-4 h-4" />
                Scattered focus (number 3 = scattered)
              </li>
            </ul>
            <p className="rd-small mt-3">Possible cause: Name keeps attracting pattern-matching circumstances</p>
          </div>

          {/* Red Flag 4 */}
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="rd-seal">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3>RED FLAG #4: Unlucky Name Numbers</h3>
            </div>
            <p className="rd-small">If your name reduces to:</p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="rd-seal rd-seal--s">2</span>
                Hypersensitivity, dependency, lack of assertion
              </li>
              <li className="flex items-start gap-2">
                <span className="rd-seal rd-seal--s">5</span>
                Instability, scattered energy, constant change
              </li>
              <li className="flex items-start gap-2">
                <span className="rd-seal rd-seal--s">9</span>
                Endings, incompleteness, cycle closure
              </li>
            </ul>
            <p className="rd-small mt-3">These aren&apos;t &quot;bad&quot; but attract specific challenges</p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* How to Calculate Current Name */}
      <section id="calculate-current">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Calculator className="w-5 h-5" />
          </span>
          How to Calculate Your Current Name
        </h2>


        <div className="space-y-6 my-8">
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <span className="rd-seal">1</span>
              <div>
                <h4>Write Your Full Name</h4>
                <p className="rd-small">Include first, middle (if used), and last name.</p>
                <div className="rd-card mt-2">
                  <p className="rd-small">Example: <strong>John Michael Smith</strong></p>
                </div>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-start gap-4">
              <span className="rd-seal">2</span>
              <div>
                <h4>Convert Letters to Numbers</h4>
                <p className="rd-small">A=1, B=2, C=3... Z=26</p>
                <div className="rd-card">
                  <p>JOHN = J(10) + O(15) + H(8) + N(14)</p>
                  <p>= 10 + 15 + 8 + 14 = <strong>47</strong></p>
                </div>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-start gap-4">
              <span className="rd-seal">3</span>
              <div>
                <h4>Reduce to Single Digit</h4>
                <p className="rd-small">Add digits repeatedly until single digit (1-9):</p>
                <div className="rd-card">
                  <p>47 = 4 + 7 = 11 = 1 + 1 = <strong>2</strong></p>
                  <p className="mt-1">JOHN = Number 2</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rd-card rd-card--good">
            <div className="flex items-start gap-4">
              <span className="rd-seal">4</span>
              <div>
                <h4>Interpret the Number</h4>
                <div className="rd-small grid grid-cols-3 gap-2">
                  <div className="rd-card text-center">
                    <span>1</span>
                    <p>Leadership</p>
                  </div>
                  <div className="rd-card text-center">
                    <span>2</span>
                    <p>Sensitivity</p>
                  </div>
                  <div className="rd-card text-center">
                    <span>3</span>
                    <p>Creativity</p>
                  </div>
                  <div className="rd-card text-center">
                    <span>4</span>
                    <p>Stability</p>
                  </div>
                  <div className="rd-card text-center">
                    <span>5</span>
                    <p>Change</p>
                  </div>
                  <div className="rd-card text-center">
                    <span>6</span>
                    <p>Care</p>
                  </div>
                  <div className="rd-card text-center">
                    <span>7</span>
                    <p>Wisdom</p>
                  </div>
                  <div className="rd-card text-center">
                    <span>8</span>
                    <p>Power</p>
                  </div>
                  <div className="rd-card text-center">
                    <span>9</span>
                    <p>Completion</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="rd-card text-center my-8">
          <h3>Calculate Your Name Number</h3>
          <p>Instantly discover if your name needs correction</p>
          <Link
            href="/tools/name-correction"
            className="rd-btn">
            Check Your Name Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <SectionDivider />

      {/* Problems From Unlucky Names */}
      <section id="problems">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <AlertTriangle className="w-5 h-5" />
          </span>
          Problems From Unlucky Names
        </h2>

        <p>
          Different numbers create different life patterns. Understanding your name&apos;s challenges helps you find the right solution.
        </p>


        <div className="space-y-6 my-8">
          {/* Number 2 Problem */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                2
              </div>
              <div className="flex-1">
                <h3>Number 2 Problem: Hypersensitivity</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="rd-card">
                    <h4>What happens:</h4>
                    <ul className="space-y-1">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        Overly sensitive to criticism
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        Difficulty asserting yourself
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        Partnerships control you
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        Lack confidence in decisions
                      </li>
                    </ul>
                  </div>
                  <div className="rd-card">
                    <div className="mb-3">
                      <p className="rd-small"><strong>Career:</strong> <span>Missed promotions, underestimated</span></p>
                    </div>
                    <div className="mb-3">
                      <p className="rd-small"><strong>Relationships:</strong> <span>Codependency, losing yourself</span></p>
                    </div>
                    <div className="rd-card rd-card--good mt-3">
                      <p className="rd-small rd-yes">Solution: Change to 1, 4, or 8 for strength</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Number 5 Problem */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                5
              </div>
              <div className="flex-1">
                <h3>Number 5 Problem: Instability</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="rd-card">
                    <h4>What happens:</h4>
                    <ul className="space-y-1">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        Constant life changes
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        Career hopping
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        Relationship instability
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        Money inconsistency
                      </li>
                    </ul>
                  </div>
                  <div className="rd-card">
                    <div className="mb-3">
                      <p className="rd-small"><strong>Career:</strong> <span>Never settle, always restless</span></p>
                    </div>
                    <div className="mb-3">
                      <p className="rd-small"><strong>Relationships:</strong> <span>Partner instability</span></p>
                    </div>
                    <div className="rd-card rd-card--good mt-3">
                      <p className="rd-small rd-yes">Solution: Change to 4 or 6 for stability</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Number 9 Problem */}
          <div className="rd-card rd-card--warn">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                9
              </div>
              <div className="flex-1">
                <h3>Number 9 Problem: Endings</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="rd-card">
                    <h4>What happens:</h4>
                    <ul className="space-y-1">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="rd-no w-4 h-4" />
                        Cycles completing frequently
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="rd-no w-4 h-4" />
                        Frequent endings (jobs, relationships)
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="rd-no w-4 h-4" />
                        Feeling of incompleteness
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="rd-no w-4 h-4" />
                        Constant transitions
                      </li>
                    </ul>
                  </div>
                  <div className="rd-card">
                    <div className="mb-3">
                      <p className="rd-small"><strong>Career:</strong> <span>Frequent job changes</span></p>
                    </div>
                    <div className="mb-3">
                      <p className="rd-small"><strong>Relationships:</strong> <span>Relationship endings</span></p>
                    </div>
                    <div className="rd-card rd-card--good mt-3">
                      <p className="rd-small rd-yes">Solution: Change to 1 or 8 for new beginnings</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Finding Your Lucky Name */}
      <section id="lucky-name">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Sparkles className="w-5 h-5" />
          </span>
          Finding Your Lucky Name
        </h2>


        <InfoCard title="Step 1: Choose Desired Number">
          <p>What do you want more of in life?</p>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Goal</th>
                  <th>Choose Number</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Confidence & leadership</td>
                  <td>1 or 8</td>
                </tr>
                <tr>
                  <td>Stability & security</td>
                  <td>4</td>
                </tr>
                <tr>
                  <td>Creativity & joy</td>
                  <td>3</td>
                </tr>
                <tr>
                  <td>Responsibility & care</td>
                  <td>6</td>
                </tr>
                <tr>
                  <td>Wisdom & insight</td>
                  <td>7</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
        </InfoCard>

        <div className="grid md:grid-cols-2 gap-6 my-8">
          <InfoCard title="Step 2: Create Name Options">
            <p>Generate names that reduce to desired number. Use our calculator to test names quickly.</p>
            <div className="rd-card">
              <p className="rd-small"><strong>Example:</strong> Want number 1</p>
              <p className="rd-small mt-1">Test: Albert = 4, Alexander = 3</p>
              <p className="rd-small">Keep testing until you find a name = 1</p>
            </div>
          </InfoCard>

          <InfoCard title="Step 3: Verify Multiple Systems">
            <p>Check if name also works through:</p>
            <FeatureList
              items={[
                'Astrological compatibility',
                'Phonetic harmony',
                'Cultural appropriateness',
                'Family approval'
              ]}
              variant="check"
            />
            <p className="rd-small mt-2">Best names align across multiple systems</p>
          </InfoCard>
        </div>

        <InfoCard title="Step 4: Test the Name">
          <p>Before committing, try the name:</p>
          <div className="grid md:grid-cols-2 gap-4">
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Write it repeatedly
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Say it aloud
              </li>
            </ul>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Ask close friends&apos; opinion
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Meditate on it
              </li>
            </ul>
          </div>
          <p className="mt-4">Your intuition will know if it&apos;s right.</p>
        </InfoCard>
      </section>

      <SectionDivider />

      {/* The Name Change Process */}
      <section id="process">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <FileText className="w-5 h-5" />
          </span>
          The Name Change Process
        </h2>

        <div className="grid md:grid-cols-2 gap-6 my-8">
          {/* India Process */}
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-4">
              <Globe className="w-6 h-6" />
              <h3>In India</h3>
            </div>
            <ol className="space-y-2 mb-4">
              <li className="flex items-start gap-2">
                <span className="rd-seal rd-seal--s">1</span>
                Apply through District Court
              </li>
              <li className="flex items-start gap-2">
                <span className="rd-seal rd-seal--s">2</span>
                File Form for Deed Poll
              </li>
              <li className="flex items-start gap-2">
                <span className="rd-seal rd-seal--s">3</span>
                Publish in local newspaper
              </li>
              <li className="flex items-start gap-2">
                <span className="rd-seal rd-seal--s">4</span>
                Submit evidence
              </li>
              <li className="flex items-start gap-2">
                <span className="rd-seal rd-seal--s">5</span>
                Receive official certificate
              </li>
            </ol>
            <div className="rd-card">
              <p className="rd-small"><strong>Cost:</strong> ₹5,000-15,000</p>
              <p className="rd-small"><strong>Time:</strong> 4-6 weeks</p>
            </div>
          </div>

          {/* USA Process */}
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-4">
              <Globe className="w-6 h-6" />
              <h3>In USA</h3>
            </div>
            <ol className="space-y-2 mb-4">
              <li className="flex items-start gap-2">
                <span className="rd-seal rd-seal--s">1</span>
                File in local court
              </li>
              <li className="flex items-start gap-2">
                <span className="rd-seal rd-seal--s">2</span>
                Publish notice (if required)
              </li>
              <li className="flex items-start gap-2">
                <span className="rd-seal rd-seal--s">3</span>
                Obtain court order
              </li>
              <li className="flex items-start gap-2">
                <span className="rd-seal rd-seal--s">4</span>
                Update Social Security
              </li>
              <li className="flex items-start gap-2">
                <span className="rd-seal rd-seal--s">5</span>
                Update license, passport
              </li>
            </ol>
            <div className="rd-card">
              <p className="rd-small"><strong>Cost:</strong> $200-500</p>
              <p className="rd-small"><strong>Time:</strong> 2-4 weeks</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 my-8">
          <div className="rd-card">
            <Briefcase className="w-8 h-8 mb-3" />
            <h4>Professional Announcement</h4>
            <ul className="space-y-1">
              <li>• Email contacts</li>
              <li>• Update LinkedIn</li>
              <li>• Inform employer</li>
              <li>• New business cards</li>
            </ul>
          </div>
          <div className="rd-card">
            <Users className="w-8 h-8 mb-3" />
            <h4>Personal Announcement</h4>
            <ul className="space-y-1">
              <li>• Family & friends</li>
              <li>• Social media</li>
              <li>• New email/phone</li>
              <li>• Personal letters</li>
            </ul>
          </div>
          <div className="rd-card">
            <CreditCard className="w-8 h-8 mb-3" />
            <h4>Critical Documents</h4>
            <ul className="space-y-1">
              <li>• Passport</li>
              <li>• Driver&apos;s license</li>
              <li>• Bank accounts</li>
              <li>• Professional licenses</li>
            </ul>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Transition & Results */}
      <section id="transition">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Clock className="w-5 h-5" />
          </span>
          Transition & Results Timeline
        </h2>


        <div className="relative my-8">

          <div className="space-y-8">
            {/* Weeks 1-2 */}
            <div className="relative pl-20">
              <div className="rd-seal rd-seal--s">
                <Calendar className="w-4 h-4" />
              </div>
              <div className="rd-card">
                <h4>Weeks 1-2: Energy Shift Begins</h4>
                <ul className="space-y-1">
                  <li>• Subtle changes in how people treat you</li>
                  <li>• Increased confidence</li>
                  <li>• New opportunities appear</li>
                </ul>
              </div>
            </div>

            {/* Weeks 3-8 */}
            <div className="relative pl-20">
              <div className="rd-seal rd-seal--s">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div className="rd-card">
                <h4>Weeks 3-8: Momentum Builds</h4>
                <ul className="space-y-1">
                  <li>• More noticeable changes</li>
                  <li>• Opportunities clarify</li>
                  <li>• Life starts flowing</li>
                </ul>
              </div>
            </div>

            {/* Months 3-6 */}
            <div className="relative pl-20">
              <div className="rd-seal rd-seal--s">
                <Zap className="w-4 h-4" />
              </div>
              <div className="rd-card">
                <h4>Months 3-6: Major Transformation</h4>
                <ul className="space-y-1">
                  <li>• Career improvements visible</li>
                  <li>• Relationship dynamics shift</li>
                  <li>• Financial opportunities appear</li>
                </ul>
              </div>
            </div>

            {/* Months 6-12 */}
            <div className="relative pl-20">
              <div className="rd-seal rd-seal--s">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="rd-card rd-card--good">
                <h4>Months 6-12: Full Alignment</h4>
                <ul className="space-y-1">
                  <li>• Life flowing with new name</li>
                  <li>• Opportunities abundant</li>
                  <li>• Success indicators visible</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="rd-card rd-card--good">
            <h4 className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              Positive Changes
            </h4>
            <FeatureList
              items={[
                'Increased confidence',
                'Better treatment by others',
                'Career opportunities',
                'Relationship improvements',
                'Financial flow increase'
              ]}
              variant="check"
            />
          </div>
          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Adjustment Period
            </h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                2-4 weeks for new name to feel natural
              </li>
              <li className="flex items-start gap-2">
                Some people may forget your new name
              </li>
              <li className="flex items-start gap-2">
                Mild self-consciousness initially
              </li>
            </ul>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <div className="rd-card rd-card--dark">
          <h2 className="flex items-center gap-3">
            <RefreshCw className="w-8 h-8" />
            Activate Your Luck
          </h2>

          <p>
            <strong>Your name shapes your destiny.</strong>
          </p>

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="rd-card">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="rd-yes w-5 h-5" />
                <strong>If your name feels right & supports you</strong>
              </p>
              <p className="rd-small">Keep it - you&apos;re already aligned!</p>
            </div>
            <div className="rd-card">
              <p className="flex items-center gap-2">
                <XCircle className="rd-no w-5 h-5" />
                <strong>If your name creates struggle & limitation</strong>
              </p>
              <p className="rd-small">Consider changing - unlock your potential!</p>
            </div>
          </div>

          <div className="rd-card mb-6">
            <p>Name correction isn&apos;t about rejecting who you are. It&apos;s about:</p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Aligning with your true potential</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Removing invisible obstacles</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Attracting aligned opportunities</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Living in harmony with your frequency</span>
              </li>
            </ul>
          </div>

          <p>
            Successful people often don&apos;t realize their names support them. Struggling people often don&apos;t realize their names oppose them. Now you know. Now you can change it.
          </p>

          <div className="text-center">
            <Link
              href="/tools/name-correction"
              className="rd-btn">
              <Sparkles className="w-6 h-6" />
              Check & Correct Your Name
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Related Tools */}
      <section>
        <h3>Related Numerology Tools</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href="/tools/child-name" className="rd-card block">
            <h4>Child Name Suggester</h4>
            <p className="rd-small">Find lucky baby names based on numerology</p>
          </Link>
          <Link href="/tools/life-path-number" className="rd-card block">
            <h4>Life Path Number</h4>
            <p className="rd-small">Discover your life purpose through numbers</p>
          </Link>
          <Link href="/tools/destiny-number" className="rd-card block">
            <h4>Destiny Number</h4>
            <p className="rd-small">Calculate your life destiny from your name</p>
          </Link>
          <Link href="/tools/business-name" className="rd-card block">
            <h4>Business Name Analyzer</h4>
            <p className="rd-small">Optimize your brand name for success</p>
          </Link>
        </div>
      </section>

      <div className="rd-card rd-card--dark my-10 text-center">
        <p className="rd-eye">Free Numerology Tool</p>
        <h3>Check Your Name &amp; Spelling Suggestions</h3>
        <p className="rd-small max-w-xl mx-auto">Compare your current name against your birth date in both Pythagorean and Chaldean systems and test alternate spellings live.</p>
        <Link href="/tools/name-correction" className="rd-btn">
          Open Name Correction Calculator →
        </Link>
      </div>
    </article>
  );
}
