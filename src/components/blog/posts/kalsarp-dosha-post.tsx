import { Link } from '@/i18n/navigation';
import { Calculator, AlertTriangle, Shield, TrendingUp, Users, Heart, Briefcase, Activity, Target, CheckCircle, XCircle, Sparkles, Lock, Unlock } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
  ComparisonTable,
} from '../blog-content';

interface KalsarpDoshaPostProps {
  locale: string;
}

export default function KalsarpDoshaPost({ locale }: KalsarpDoshaPostProps) {
  return (
    <div className="space-y-8">
      {/* Opening Truth */}
      <HighlightBox type="warning">
        <p>Critical Truth About Kalsarp Dosha</p>
        <p>
          Kalsarp Dosha doesn't prevent success—it creates <strong>difficult journeys with delayed results</strong>.
          What takes others 3 years might take you 10 years. But with right understanding, powerful remedies, and persistent effort,
          you CAN achieve everything you desire.
        </p>
      </HighlightBox>

      {/* StatsCard */}
      <StatsCard
        stats={[
          { label: 'Types', value: '12' },
          { label: 'How Common', value: 'About 1 in 16 charts' },
          { label: 'Free Remedies', value: '3 Powerful' },
          { label: 'Cost Range', value: 'FREE-₹15K' },
        ]}
      />

      {/* Section 1: What Is Kalsarp Dosha */}
      <section id="what-is-kalsarp">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <AlertTriangle className="w-5 h-5" />
          </span>
          What Is Kalsarp Dosha?
        </h2>

        <p>
          <strong>Kaal = Time/Death. Sarp = Serpent.</strong> Kalsarp Dosha literally means "the serpent of time"—a planetary
          configuration that creates <strong>restriction, delay, and difficult circumstances</strong>.
        </p>


        <div className="rd-card mt-6">
          <h3>How Kalsarp Dosha Forms</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="rd-card">
              <p>1. Rahu (North Node)</p>
              <p className="rd-small">Positioned on one side of the chart</p>
            </div>
            <div className="rd-card">
              <p>2. Ketu (South Node)</p>
              <p className="rd-small">Positioned on the opposite side</p>
            </div>
            <div className="rd-card">
              <p>3. ALL Planets Between</p>
              <p className="rd-small">Every other planet falls between them</p>
            </div>
          </div>
        </div>

        <div className="rd-card mt-4">
          <h3>The Prison Analogy</h3>
          <div className="space-y-2">
            <p className="rd-small"><strong>Free planets:</strong> People who can move freely, achieve goals naturally</p>
            <p className="rd-small"><strong>Sandwiched planets:</strong> People trapped in a prison, limited options</p>
            <p className="rd-small"><strong>Rahu-Ketu walls:</strong> Prison walls that restrict planetary movement</p>
            <p className="rd-small mt-3">Result: Restricted achievement, delayed results, difficult journey</p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 2: How to Check */}
      <section id="how-to-check">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Calculator className="w-5 h-5" />
          </span>
          How to Check If You Have Kalsarp Dosha
        </h2>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="rd-card">
            <h3>What You Need</h3>
            <FeatureList
              items={[
                'Your complete birth chart (Kundli) with all planetary positions',
                'Exact birth date, time, and location',
                'Rahu and Ketu house positions',
                'Verification that all planets fall between them',
              ]}
              variant="check"
            />
          </div>

          <div className="rd-card">
            <h3>Verification Table</h3>
            <div className="rd-card space-y-2">
              <div className="flex items-center gap-3 pb-2">
                <CheckCircle className="rd-yes w-5 h-5" />
                <p className="rd-small"><strong>All planets between Rahu-Ketu:</strong> YES = Kalsarp present</p>
              </div>
              <div className="flex items-center gap-3 pb-2">
                <XCircle className="rd-no w-5 h-5" />
                <p className="rd-small"><strong>At least 1 planet outside:</strong> NO = No Kalsarp</p>
              </div>
              <div className="flex items-center gap-3">
                <XCircle className="rd-no w-5 h-5" />
                <p className="rd-small"><strong>Rahu-Ketu in same house:</strong> NO = Not Kalsarp</p>
              </div>
            </div>
          </div>
        </div>

        {/* Calculator CTA */}
        <div className="rd-card text-center">
          <h3> Check Your Kalsarp Dosha Status</h3>
          <p>
            Discover if you have serpent affliction and understand its type and impact on your life
          </p>
          <Link
            href="/tools/kalsarp-dosha"
            className="rd-btn">
            Calculate Your Kalsarp Dosha Type →
          </Link>
        </div>
      </section>

      <SectionDivider />

      {/* Section 3: 12 Types */}
      <section id="twelve-types">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Target className="w-5 h-5" />
          </span>
          The 12 Types of Kalsarp Dosha
        </h2>

        <p>
          Each type creates different restrictions based on which house Rahu occupies. The house position determines which life area is most affected.
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          {/* Type 1 */}
          <div className="rd-card">
            <div className="flex items-start gap-3">
              <div className="rd-seal">1</div>
              <div className="flex-1">
                <h4>Rahu in 1st House</h4>
                <p className="rd-small">Personality Restriction</p>
                <p className="rd-small">Struggle to establish identity, career confusion, self-expression blocked</p>
                <p className="rd-small">Focus: Confidence building, personal growth</p>
              </div>
            </div>
          </div>

          {/* Type 2 */}
          <div className="rd-card">
            <div className="flex items-start gap-3">
              <div className="rd-seal">2</div>
              <div className="flex-1">
                <h4>Rahu in 2nd House</h4>
                <p className="rd-small">Financial Restriction</p>
                <p className="rd-small">Money problems despite hard work, wealth delayed, financial losses</p>
                <p className="rd-small">Focus: Wealth accumulation, financial discipline</p>
              </div>
            </div>
          </div>

          {/* Type 3 */}
          <div className="rd-card">
            <div className="flex items-start gap-3">
              <div className="rd-seal">3</div>
              <div className="flex-1">
                <h4>Rahu in 3rd House</h4>
                <p className="rd-small">Communication Blockage</p>
                <p className="rd-small">Difficulty expressing ideas, sibling conflicts, communication failures</p>
                <p className="rd-small">Focus: Communication skills, sibling harmony</p>
              </div>
            </div>
          </div>

          {/* Type 4 */}
          <div className="rd-card">
            <div className="flex items-start gap-3">
              <div className="rd-seal">4</div>
              <div className="flex-1">
                <h4>Rahu in 4th House</h4>
                <p className="rd-small">Home/Property Restriction</p>
                <p className="rd-small">Home instability, property disputes, family discord</p>
                <p className="rd-small">Focus: Family harmony, property settlement</p>
              </div>
            </div>
          </div>

          {/* Type 5 */}
          <div className="rd-card">
            <div className="flex items-start gap-3">
              <div className="rd-seal">5</div>
              <div className="flex-1">
                <h4>Rahu in 5th House</h4>
                <p className="rd-small">Children/Creativity Restriction</p>
                <p className="rd-small">Read for children, study and creative work</p>
                <p className="rd-small">Focus: Time for learning and creative work</p>
              </div>
            </div>
          </div>

          {/* Type 6 - MOST DIFFICULT */}
          <div className="rd-card rd-card--warn">
            <div className="flex items-start gap-3">
              <div className="rd-seal">6</div>
              <div className="flex-1">
                <h4 className="flex items-center gap-2">
                  Rahu in 6th House
                  <span className="rd-chip">HARDEST</span>
                </h4>
                <p className="rd-small rd-no">Health/Enemy/Debt Affliction</p>
                <p className="rd-small">Chronic illness, continuous enemies, financial debt cycles</p>
                <p className="rd-small rd-no">Focus: Health restoration, enemy neutralization</p>
              </div>
            </div>
          </div>

          {/* Type 7 */}
          <div className="rd-card">
            <div className="flex items-start gap-3">
              <div className="rd-seal">7</div>
              <div className="flex-1">
                <h4>Rahu in 7th House</h4>
                <p className="rd-small">Marriage/Partnership Restriction</p>
                <p className="rd-small">Delayed marriage, partnership conflicts, separation risk</p>
                <p className="rd-small">Focus: Marriage timing, partnership harmony</p>
              </div>
            </div>
          </div>

          {/* Type 8 */}
          <div className="rd-card">
            <div className="flex items-start gap-3">
              <div className="rd-seal">8</div>
              <div className="flex-1">
                <h4>Rahu in 8th House</h4>
                <p className="rd-small">Longevity/Inheritance Restriction</p>
                <p className="rd-small">Health scares, inheritance disputes, hidden problems</p>
                <p className="rd-small">Focus: Health protection, secrets resolution</p>
              </div>
            </div>
          </div>

          {/* Type 9 */}
          <div className="rd-card">
            <div className="flex items-start gap-3">
              <div className="rd-seal">9</div>
              <div className="flex-1">
                <h4>Rahu in 9th House</h4>
                <p className="rd-small">Dharma/Luck Restriction</p>
                <p className="rd-small">Bad luck, spiritual disconnect, father issues</p>
                <p className="rd-small">Focus: Spiritual practice, dharma alignment</p>
              </div>
            </div>
          </div>

          {/* Type 10 */}
          <div className="rd-card">
            <div className="flex items-start gap-3">
              <div className="rd-seal">10</div>
              <div className="flex-1">
                <h4>Rahu in 10th House</h4>
                <p className="rd-small">Career Restriction</p>
                <p className="rd-small">Career stagnation, boss conflicts, reputation damage</p>
                <p className="rd-small">Focus: Career advancement, authority respect</p>
              </div>
            </div>
          </div>

          {/* Type 11 */}
          <div className="rd-card">
            <div className="flex items-start gap-3">
              <div className="rd-seal">11</div>
              <div className="flex-1">
                <h4>Rahu in 11th House</h4>
                <p className="rd-small">Friendship/Income Restriction</p>
                <p className="rd-small">False friends, income loss, social rejection</p>
                <p className="rd-small">Focus: True friendship, steady income</p>
              </div>
            </div>
          </div>

          {/* Type 12 */}
          <div className="rd-card">
            <div className="flex items-start gap-3">
              <div className="rd-seal">12</div>
              <div className="flex-1">
                <h4>Rahu in 12th House</h4>
                <p className="rd-small">Loss/Isolation Restriction</p>
                <p className="rd-small">Financial losses, isolation, hidden enemies</p>
                <p className="rd-small">Focus: Loss prevention, enemy protection</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 4: Myths vs Reality */}
      <section id="real-impact">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Shield className="w-5 h-5" />
          </span>
          Real Impact: Myths vs Reality
        </h2>

        <p>
          Let's separate fact from fear. Many myths about Kalsarp Dosha create unnecessary panic.
        </p>


        <div className="space-y-4 mt-6">
          {/* Myth 1 */}
          <div className="rd-card rd-card--warn">
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <XCircle className="rd-no w-6 h-6" />
                  <h4>MYTH: "Kalsarp prevents all success"</h4>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="rd-yes w-6 h-6" />
                  <h4>REALITY: It delays and restricts, but doesn't prevent</h4>
                </div>
                <p className="rd-small">Many successful people have Kalsarp Dosha. Their path is harder and longer, but achievable with effort.</p>
              </div>
            </div>
          </div>

          {/* Myth 2 */}
          <div className="rd-card rd-card--warn">
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <XCircle className="rd-no w-6 h-6" />
                  <h4>MYTH: "Kalsarp Dosha causes death"</h4>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="rd-yes w-6 h-6" />
                  <h4>REALITY: COMPLETELY FALSE - No Vedic text mentions this</h4>
                </div>
                <p className="rd-small">This is pure fear-mongering by unethical astrologers trying to sell expensive remedies.</p>
              </div>
            </div>
          </div>

          {/* Myth 3 */}
          <div className="rd-card rd-card--warn">
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <XCircle className="rd-no w-6 h-6" />
                  <h4>MYTH: "Kalsarp Dosha is incurable"</h4>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="rd-yes w-6 h-6" />
                  <h4>REALITY: Highly manageable through remedies</h4>
                </div>
                <p className="rd-small">The dosha is a pattern in the birth chart, so it stays. The rituals are done for peace of mind, and no one has measured their effect.</p>
              </div>
            </div>
          </div>

          {/* Myth 4 */}
          <div className="rd-card rd-card--warn">
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <XCircle className="rd-no w-6 h-6" />
                  <h4>MYTH: "Everyone with Kalsarp suffers equally"</h4>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="rd-yes w-6 h-6" />
                  <h4>REALITY: Severity depends on type, strength, and consciousness</h4>
                </div>
                <p className="rd-small">Which type you have, strength of Rahu-Ketu, other planets, and your own efforts all determine severity.</p>
              </div>
            </div>
          </div>

          {/* Myth 5 */}
          <div className="rd-card rd-card--warn">
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <XCircle className="rd-no w-6 h-6" />
                  <h4>MYTH: "You need expensive rituals to cure it"</h4>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="rd-yes w-6 h-6" />
                  <h4>REALITY: Most effective remedies are FREE or low-cost</h4>
                </div>
                <p className="rd-small">Spiritual practice (FREE), mantra chanting (FREE), behavioral changes (FREE). Gemstones optional (₹2K-10K).</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Life Areas Affected */}
      <section id="life-areas">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <TrendingUp className="w-5 h-5" />
          </span>
          Life Areas Affected by Kalsarp
        </h2>


        <div className="grid md:grid-cols-2 gap-4 mt-6">
          {/* Career */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Briefcase className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>Career Impact</h3>
                <div className="rd-card space-y-2 mb-4">
                  <p className="rd-small"><strong>What you experience:</strong></p>
                  <ul className="space-y-1 ml-4 list-disc">
                    <li>Delayed promotions despite performance</li>
                    <li>Job rejection with good qualifications</li>
                    <li>Boss conflicts and authority issues</li>
                    <li>Frequent job changes (instability)</li>
                    <li>Success takes 2-3x longer</li>
                  </ul>
                </div>
                <div className="rd-card">
                  <p className="rd-small"><strong>How to manage:</strong></p>
                  <ul className="space-y-1 ml-4 list-disc">
                    <li>Build skills continuously</li>
                    <li>Change jobs strategically</li>
                    <li>Respect authority figures</li>
                    <li>Apply persistently</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Marriage */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Heart className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>Marriage/Relationships</h3>
                <div className="rd-card space-y-2 mb-4">
                  <p className="rd-small"><strong>What you experience:</strong></p>
                  <ul className="space-y-1 ml-4 list-disc">
                    <li>Delayed marriage (5-10 years late)</li>
                    <li>Partner selection difficulties</li>
                    <li>Post-marriage conflicts</li>
                    <li>Separation/divorce risks</li>
                  </ul>
                </div>
                <div className="rd-card">
                  <p className="rd-small"><strong>How to manage:</strong></p>
                  <ul className="space-y-1 ml-4 list-disc">
                    <li>Accept divine timing</li>
                    <li>Choose partners carefully</li>
                    <li>Focus on communication</li>
                    <li>Counseling if needed</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Health */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Activity className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>Health Impact</h3>
                <div className="rd-card space-y-2 mb-4">
                  <p className="rd-small"><strong>What you experience:</strong></p>
                  <ul className="space-y-1 ml-4 list-disc">
                    <li>Tiredness from overwork</li>
                    <li>Irregular sleep</li>
                    <li>Skipped meals and exercise</li>
                    <li>For any symptom, see a doctor</li>
                  </ul>
                </div>
                <div className="rd-card">
                  <p className="rd-small"><strong>How to manage:</strong></p>
                  <ul className="space-y-1 ml-4 list-disc">
                    <li>Regular health checkups</li>
                    <li>Preventive care priority</li>
                    <li>Stress management</li>
                    <li>Yoga and meditation</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Finance */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <TrendingUp className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>Financial Impact</h3>
                <div className="rd-card space-y-2 mb-4">
                  <p className="rd-small"><strong>What you experience:</strong></p>
                  <ul className="space-y-1 ml-4 list-disc">
                    <li>Money earned disappears</li>
                    <li>Unexpected financial losses</li>
                    <li>Debt cycles and traps</li>
                    <li>Slow wealth accumulation</li>
                  </ul>
                </div>
                <div className="rd-card">
                  <p className="rd-small"><strong>How to manage:</strong></p>
                  <ul className="space-y-1 ml-4 list-disc">
                    <li>Financial discipline</li>
                    <li>Prioritize savings</li>
                    <li>Focus on debt payment</li>
                    <li>Investment caution</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 6: Remedies */}
      <section id="remedies">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Unlock className="w-5 h-5" />
          </span>
          Kalsarp Dosha Remedies (Powerful Solutions)
        </h2>


        <div className="space-y-4 mt-6">
          {/* Remedy 1: Kalsarp Puja */}
          <div className="rd-card">
            <h3 className="flex items-center gap-2">
              Remedy #1: Perform Kalsarp Puja
            </h3>
            <div className="rd-card space-y-3 mt-3">
              <p className="rd-small"><strong>What it is:</strong> Special ritual honoring Rahu-Ketu and seeking their grace</p>
              <p className="rd-small"><strong>Cost:</strong> ₹5,000-15,000 (Brahmin priest + materials)</p>
              <p className="rd-small"><strong>How to perform:</strong></p>
              <ul className="space-y-1 ml-6 list-disc">
                <li>Conduct during auspicious timing (consult priest)</li>
                <li>Invite priest to home or temple</li>
                <li>Offer prayers to Rahu-Ketu with milk, flowers, fruit</li>
                <li>Donate to poor/needy in Rahu-Ketu's name</li>
                <li>Wear sacred thread/ash after ritual</li>
              </ul>
              <p className="rd-small"><strong>Frequency:</strong> Once initially, then annually on important dates</p>
            </div>
          </div>

          {/* Remedy 2: Gemstones */}
          <div className="rd-card">
            <h3 className="flex items-center gap-2">
              Remedy #2: Wear Gomed & Cat's Eye (Rahu-Ketu Stones)
            </h3>
            <div className="grid md:grid-cols-2 gap-4 mt-3">
              <div className="rd-card">
                <p className="rd-small">For Rahu: Gomed (Hessonite)</p>
                <ul className="space-y-1">
                  <li><strong>Cost:</strong> ₹3,000-8,000</li>
                  <li><strong>Metal:</strong> Silver or copper</li>
                  <li><strong>Finger:</strong> Middle finger, right hand</li>
                  <li><strong>Day:</strong> Saturday</li>
                </ul>
              </div>
              <div className="rd-card">
                <p className="rd-small">For Ketu: Cat's Eye (Lehsunia)</p>
                <ul className="space-y-1">
                  <li><strong>Cost:</strong> ₹2,000-5,000</li>
                  <li><strong>Metal:</strong> Silver</li>
                  <li><strong>Finger:</strong> Middle finger, right hand</li>
                  <li><strong>Day:</strong> Saturday</li>
                </ul>
              </div>
            </div>
            <p className="rd-small mt-3">Note: Wear both together for balance. Consult astrologer before wearing.</p>
          </div>

          {/* Remedy 3: Mantras */}
          <div className="rd-card">
            <h3 className="flex items-center gap-2">
              Remedy #3: Chant Rahu & Ketu Mantras
            </h3>
            <div className="rd-card space-y-3 mt-3">
              <div>
                <p className="rd-small">Rahu Mantra:</p>
                <p className="rd-small">"Om Bhram Bhreem Bhroum Sah Rahave Namah"</p>
              </div>
              <div>
                <p className="rd-small">Ketu Mantra:</p>
                <p className="rd-small">"Om Kem Ketave Namah"</p>
              </div>
              <p className="rd-small"><strong>How to chant:</strong></p>
              <ul className="space-y-1 ml-6 list-disc">
                <li>108 times daily or at least 3 times weekly</li>
                <li>Saturday best for Rahu, Monday best for Ketu</li>
                <li>Facing North (Rahu's direction)</li>
                <li>Morning hours preferred</li>
                <li>Continue for 40 days minimum (ideally 108 days)</li>
              </ul>
            </div>
            <p className="rd-small mt-3">Cost: FREE. Effectiveness: HIGH with consistency and devotion.</p>
          </div>

          {/* Remedy 4: Naga Puja */}
          <div className="rd-card">
            <h3 className="flex items-center gap-2">
              Remedy #4: Naga Puja (Snake Worship)
            </h3>
            <div className="rd-card space-y-3 mt-3">
              <p className="rd-small"><strong>What it is:</strong> Ritual honoring serpent energy, seeking release from restriction</p>
              <p className="rd-small"><strong>Cost:</strong> ₹2,000-5,000</p>
              <p className="rd-small"><strong>How to perform:</strong></p>
              <ul className="space-y-1 ml-6 list-disc">
                <li>Perform near snake habitats or temples (if safe)</li>
                <li>Offer milk, flowers, fruit to snakes/snake idols</li>
                <li>Chant snake mantras and seek forgiveness</li>
                <li>Donate to snake conservation organizations</li>
              </ul>
              <p className="rd-small"><strong>Why it works:</strong> Directly appeals to serpent energy (Rahu-Ketu) for release</p>
            </div>
          </div>

          {/* Remedy 5: Spiritual Practice - HIGHEST */}
          <div className="rd-card">
            <h3 className="flex items-center gap-2">
              Remedy #5: Spiritual Practice & Consciousness
              <span className="rd-chip">FREE + HIGHEST</span>
            </h3>
            <div className="rd-card space-y-3 mt-3">
              <p className="rd-small"><strong>What to do:</strong></p>
              <ul className="space-y-1 ml-6 list-disc">
                <li><strong>Meditation (30 min daily):</strong> Releases mental restriction, builds awareness</li>
                <li><strong>Yoga (especially cobra pose):</strong> Symbolic release from serpent coil</li>
                <li><strong>Journaling:</strong> Process restriction emotions, gain clarity</li>
                <li><strong>Mindfulness:</strong> Awareness of reactive patterns</li>
                <li><strong>Service to others:</strong> Shift energy outward, reduce self-focus</li>
              </ul>
              <p className="rd-small mt-3"><strong>Why it's HIGHEST:</strong> Addresses root cause—restricted consciousness. When you expand awareness,
              planetary restrictions matter less.</p>
            </div>
            <p className="rd-small mt-3">Cost: FREE. Effectiveness: HIGHEST (addresses root psychological/spiritual cause)</p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 7: Conclusion */}
      <section id="conclusion">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Sparkles className="w-5 h-5" />
          </span>
          Transform Your Restriction
        </h2>

        <div className="rd-card mb-6">
          <p>Here's the truth about Kalsarp Dosha:</p>
          <p>
            It's not a curse. It's a <strong>challenge that builds character</strong>.
          </p>
          <p>
            People with Kalsarp Dosha who succeed often become:
          </p>
          <FeatureList
            items={[
              'More resilient and strong-willed than others',
              'Better at handling adversity and obstacles',
              'More grateful for achievements (nothing taken for granted)',
              'Wiser about life choices and timing',
              'Stronger leaders (struggle builds leadership)',
            ]}
            variant="check"
          />
        </div>

        <HighlightBox type="tip">
          <p className="rd-yes">The Empowering Truth</p>
          <p>
            The serpent may coil around you, but it doesn't kill you. With right understanding, powerful remedies, spiritual practice,
            and persistent effort—you can achieve everything you desire. <strong>It just takes longer.</strong>
          </p>
        </HighlightBox>

        {/* Calculator CTA */}
        <div className="rd-card text-center mt-8">
          <h3> Know Your Kalsarp Dosha Type</h3>
          <p>
            Understand your serpent affliction and get specific remedies for freedom
          </p>
          <Link
            href="/tools/kalsarp-dosha"
            className="rd-btn">
            Calculate Your Kalsarp Dosha Type →
          </Link>
        </div>
      </section>

      {/* Related Tools */}
      <div className="grid md:grid-cols-2 gap-4 mt-8">
        <RelatedToolCard
          title="Kundli Generator"
          description="See Rahu-Ketu positions in your chart and understand planetary sandwiching"
          href="/tools/kundli"
        />
        <RelatedToolCard
          title="Mahadasha Calculator"
          description="Check Rahu/Ketu Mahadasha periods when Kalsarp intensifies"
          href="/tools/mahadasha"
        />
        <RelatedToolCard
          title="Sade Sati Calculator"
          description="Saturn may overlap with Kalsarp creating double challenge"
          href="/tools/sade-sati"
        />
        <RelatedToolCard
          title="Lagna Calculator"
          description="See how Kalsarp affects your personality and public expression"
          href="/tools/lagna"
        />
      </div>

      <div className="rd-card rd-card--dark my-10 text-center">
        <p className="rd-eye">Degree-Exact Rahu–Ketu Axis</p>
        <h3>Check Kaal Sarp Dosha &amp; All 12 Types</h3>
        <p className="rd-small max-w-xl mx-auto">Verify exact longitudes along the Rahu–Ketu axis, see any outside planets that break the hem, and inspect Jupiter mitigation.</p>
        <Link href="/tools/kalsarp-dosha" className="rd-btn">
          Open Kaal Sarp Dosha Checker →
        </Link>
      </div>
    </div>
  );
}
