import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import { SATURN_SIGNS, showDate } from '@/content/saturn-signs';
import { Calculator, Clock, TrendingDown, TrendingUp, Activity, Heart, Briefcase, Shield, Sparkles, AlertTriangle, CheckCircle } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
  ComparisonTable,
} from '../blog-content';

interface SadeSatiPostProps {
  locale: string;
}

export default function SadeSatiPost({ locale }: SadeSatiPostProps) {
  return (
    <div className="space-y-8">
      {/* Opening Warning Box */}
      <HighlightBox type="important">
        <h4>Sade Sati is NOT a Curse—It's a Teacher</h4>
        <p className="rd-small">
          Saturn's 7.5-year cycle is the most feared period in Vedic astrology. But here's the truth: People who FEAR
          Sade Sati suffer most. People who UNDERSTAND it and ALIGN with Saturn's energy actually thrive through it.
          This period teaches discipline, responsibility, and hard lessons—but those who learn emerge stronger, wiser,
          and more resilient.
        </p>
      </HighlightBox>

      <StatsCard
        stats={[
          { label: 'Duration', value: '7.5 Years' },
          { label: 'Phases', value: '3' },
          { label: 'Frequency', value: '29.5 Yrs' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      {/* Section 1: What Is Sade Sati */}
      <section id="what-is-sade-sati">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <AlertTriangle className="w-5 h-5" />
          </span>
          What Is Sade Sati?
        </h2>

        <p>
          <strong>Sade Sati literally means "7.5 years"</strong> in Hindi-Sanskrit. It's the
          period when <strong>Saturn transits over your <Link href="/tools/moon-sign">Moon sign</Link></strong>, creating the most challenging phase of your life.
        </p>

        <p>
          Saturn takes approximately <strong>29.5 years to orbit the zodiac</strong>. During this orbit, Saturn passes
          through three phases relative to your Moon sign: Ascending (2.5 years) → Peak (2.5 years) → Descending (2.5 years) = <strong>Total 7.5 years</strong>. After this cycle completes, you get approximately 22 years of relative ease until Saturn approaches again.
        </p>

        {/* Saturn vs Moon explanation */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="rd-card">
            <h3 className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Moon Represents
            </h3>
            <ul className="space-y-1">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5" />
                <span>Mind, emotions, mental peace</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5" />
                <span>Comfort zone, habits, security</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5" />
                <span>Mother, home, nurturing</span>
              </li>
            </ul>
          </div>

          <div className="rd-card">
            <h3 className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Saturn Represents
            </h3>
            <ul className="space-y-1">
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 mt-0.5" />
                <span>Discipline, karma, responsibility</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 mt-0.5" />
                <span>Obstacles, delays, hard lessons</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 mt-0.5" />
                <span>Maturity, wisdom through struggle</span>
              </li>
            </ul>
          </div>
        </div>

        <p className="rd-card mb-6">
          <strong>When Saturn transits your Moon sign:</strong> "Your comfort zone is over.
          Time to grow up and get serious." - Saturn essentially forces you out of complacency into growth.
        </p>

        {/* Sade Sati vs Regular Saturn Comparison */}
        <div className="rd-card mb-6">
          <h3>Sade Sati vs Regular Saturn Transit</h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Aspect</th>
                  <th>Sade Sati</th>
                  <th>Regular Saturn</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Duration</td>
                  <td>7.5 years</td>
                  <td>Continuous from birth</td>
                </tr>
                <tr>
                  <td>Intensity</td>
                  <td>MAXIMUM</td>
                  <td>Varies</td>
                </tr>
                <tr>
                  <td>Target</td>
                  <td>Moon sign specifically</td>
                  <td>All planets/houses</td>
                </tr>
                <tr>
                  <td>Life Impact</td>
                  <td>Most disruptive period</td>
                  <td>Some challenges, some growth</td>
                </tr>
                <tr>
                  <td>Frequency</td>
                  <td>Once every 29.5 years</td>
                  <td>Always present</td>
                </tr>
                <tr>
                  <td>Emotional Toll</td>
                  <td>Highest</td>
                  <td>Moderate</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
        </div>

        <HighlightBox type="note">
          <p className="rd-small">
            <strong>Hinglish Reality:</strong> "Log kehte hain 'Sade Sati mein sab kuch kharab ho jata hai.'
            Sach toh yeh hai: Sade Sati Saturn apko apne discipline aur hard work ka lesson sikhata hai. Agar aap samajh
            jate ho Saturn ka message, toh yeh 7.5 saal aapka character badal dega—suffering nahi, transformation."
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 2: How to Check */}
      <section id="how-to-check">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Calculator className="w-5 h-5" />
          </span>
          How to Check If You're in Sade Sati
        </h2>

        <p>
          You need to know your <strong>Moon sign</strong> (not Sun sign!) and the current Saturn position.
          Get your Moon sign from your <Link href="/tools/kundli">Kundli (Birth Chart)</Link> or <Link href="/tools/moon-sign">Moon Sign Calculator</Link>.
        </p>


        {/* Step-by-step cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                1
              </div>
              <div className="flex-1">
                <h3>Find Moon Sign</h3>
                <p className="rd-small">
                  Use <Link href="/tools/moon-sign">Moon Sign Calculator</Link> with your exact birth date, time, and location.
                </p>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                2
              </div>
              <div className="flex-1">
                <h3>Check Saturn Position</h3>
                <p className="rd-small">
                  Saturn moves slowly, about 2.5 years per zodiac sign. It entered Pisces on {showDate(SATURN_SIGNS[0].from)} and first leaves it on {showDate(SATURN_SIGNS[0].to)}.
                </p>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                3
              </div>
              <div className="flex-1">
                <h3>Use Calculator</h3>
                <p className="rd-small">
                  Our <Link href="/tools/sade-sati">Sade Sati Calculator</Link> instantly shows your phase, start/end dates, and time remaining.
                </p>
              </div>
            </div>
          </div>
        </div>

        <RelatedToolCard
          title="Sade Sati Calculator"
          description="Check if you're in Saturn's 7.5-year cycle: Get your exact phase, timeline, and when it ends"
          icon={<Calculator className="w-6 h-6" />}
          href="/tools/sade-sati" />

        <HighlightBox type="tip">
          <p className="rd-small">
            <strong>Pro Tip:</strong> Combine with <Link href="/tools/mahadasha">Mahadasha Calculator</Link> to
            see if Saturn Dasha overlaps with Sade Sati. If both happen simultaneously, the intensity DOUBLES. This
            requires extra spiritual practice and remedies.
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 3: The 3 Phases */}
      <section id="three-phases">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Clock className="w-5 h-5" />
          </span>
          The 3 Phases of Saturn's Cycle
        </h2>

        <p>
          Each phase lasts approximately <strong>2.5 years</strong> and has distinct characteristics. Understanding which
          phase you're in helps you apply the right strategies.
        </p>


        {/* Phase 1: Ascending */}
        <div className="rd-card mb-4">
          <div className="flex items-start gap-4">
            <div className="rd-seal rd-seal--l">
              <TrendingUp className="w-7 h-7" />
            </div>
            <div className="flex-1">
              <h3>Phase 1: Sade Sati Ascending (First 2.5 Years)</h3>
              <div className="rd-card space-y-3">
                <p className="rd-small">
                  <strong>What's Happening:</strong> Saturn approaches your Moon sign
                </p>
                <p className="rd-small">
                  <strong>Intensity Level:</strong> <span>Moderate (building)</span>
                </p>
                <div>
                  <p className="rd-small">What You Feel:</p>
                  <ul className="space-y-1 ml-4">
                    <li>• Increasing obstacles and delays</li>
                    <li>• Plans taking longer to materialize</li>
                    <li>• Relationships begin straining</li>
                    <li>• Health deteriorates slowly</li>
                    <li>• Career stagnation</li>
                    <li>• Subtle anxiety, mood shifts</li>
                  </ul>
                </div>
                <p className="rd-small">
                  <strong>Key Challenge:</strong> Most people don't recognize this phase—they think it's just "bad luck"
                </p>
                <div className="rd-card mt-2">
                  <p className="rd-small">Survival Strategy:</p>
                  <ul className="space-y-1">
                    <li> Increase discipline and routine (Saturn respects this)</li>
                    <li> Start laying groundwork for new projects</li>
                    <li> Strengthen family relationships before peak phase</li>
                    <li> Begin health regimen</li>
                    <li> Financial caution (save, don't spend)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Phase 2: Peak - MAXIMUM INTENSITY */}
        <div className="rd-card mb-4">
          <div className="flex items-start gap-4">
            <div className="rd-seal rd-seal--l">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div className="flex-1">
              <h3 className="flex items-center gap-2">
                Phase 2: Sade Sati Peak (Middle 2.5 Years)
                <span className="rd-chip">HARDEST PHASE</span>
              </h3>
              <div className="rd-card space-y-3">
                <p className="rd-small">
                  <strong>What's Happening:</strong> Saturn directly over your Moon sign
                </p>
                <p className="rd-small">
                  <strong>Intensity Level:</strong> <span>Usually the most demanding phase</span>
                </p>
                <div>
                  <p className="rd-small">What You Feel:</p>
                  <ul className="space-y-1 ml-4">
                    <li>• Several duties at once</li>
                    <li>• Plans that take longer than hoped</li>
                    <li>• Less patience in relationships</li>
                    <li>• Less energy than usual</li>
                    <li>• Slower progress at work</li>
                    <li>• Worry and self-doubt. If low mood lasts, see a doctor</li>
                    <li>• Feeling isolated or misunderstood</li>
                  </ul>
                </div>
                <p className="rd-small">
                  <strong>Key Challenge:</strong> This feels like the worst period of your life
                </p>
                <div className="rd-card mt-2">
                  <p className="rd-small">Critical Survival Strategy:</p>
                  <ul className="space-y-1">
                    <li> Accept what you cannot change (non-negotiable)</li>
                    <li> Focus on duty and responsibility</li>
                    <li> Accept smaller victories; expect slow progress</li>
                    <li> Strengthen spiritual/mental practice (meditation essential)</li>
                    <li> Seek professional help (therapist, mentor)</li>
                    <li> Perform Saturn remedies consistently</li>
                    <li> Build support network</li>
                  </ul>
                </div>
                <p className="rd-small mt-2">
                   The peak within this phase is approximately 1 year—the first 6-12 months are typically the hardest
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Phase 3: Descending */}
        <div className="rd-card">
          <div className="flex items-start gap-4">
            <div className="rd-seal rd-seal--l">
              <TrendingDown className="w-7 h-7" />
            </div>
            <div className="flex-1">
              <h3>Phase 3: Sade Sati Descending (Last 2.5 Years)</h3>
              <div className="rd-card space-y-3">
                <p className="rd-small">
                  <strong>What's Happening:</strong> Saturn moves away from your Moon sign
                </p>
                <p className="rd-small">
                  <strong>Intensity Level:</strong> <span>Moderate (easing)</span>
                </p>
                <div>
                  <p className="rd-small">What You Feel:</p>
                  <ul className="space-y-1 ml-4">
                    <li>• Relief begins appearing</li>
                    <li>• Old obstacles start dissolving</li>
                    <li>• New opportunities emerge</li>
                    <li>• Relationships begin healing</li>
                    <li>• Health improves</li>
                    <li>• Career stabilizes or improves</li>
                    <li>• Confidence slowly returns</li>
                  </ul>
                </div>
                <p className="rd-small">
                  <strong>Key Challenge:</strong> You're not fully out yet—impatience can cause setback
                </p>
                <div className="rd-card mt-2">
                  <p className="rd-small">Consolidation Strategy:</p>
                  <ul className="space-y-1">
                    <li> Don't celebrate prematurely</li>
                    <li> Consolidate gains from phase 2 (Saturn rewards you here)</li>
                    <li> Build for long-term (think 10+ years ahead)</li>
                    <li> Share knowledge/mentorship (wisdom gained)</li>
                    <li> Gratitude practice (recognize growth from struggle)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 4: Timeline */}
      <section id="timeline">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Clock className="w-5 h-5" />
          </span>
          Timeline: When Sade Sati Starts & Ends
        </h2>

        <p>
          Saturn spends about 2.5 years in each zodiac sign, but it turns back for part of every year and can return to the sign it has just left. These are its real dates, in Indian time.
        </p>

        {/* Saturn Transit Timeline */}
        <div className="rd-card mb-6">
          <h3>Saturn Transit Timeline (2025-2032)</h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Saturn in Sign</th>
                  <th>Dates</th>
                  <th>Moon Signs Affected</th>
                </tr>
              </thead>
              <tbody>
                {SATURN_SIGNS.map((stay) => (
                  <tr key={stay.from}>
                    <td>{stay.sign}</td>
                    <td>{showDate(stay.from)} to {showDate(stay.to)}</td>
                    <td>{stay.moon}</td>
                  </tr>
                ))}
              </tbody>
            </ReadingTable>
          </div>
          <p className="rd-small mt-3">
            Each Saturn transit affects 3 consecutive Moon signs: one before, one during, and one after
          </p>
        </div>

        <HighlightBox type="important">
          <p className="rd-small">
            <strong>Example:</strong> If your Moon is in Aquarius, Sade Sati began when Saturn entered Capricorn in
            January 2020. The last phase runs while Saturn is in Pisces. Saturn leaves Pisces on {showDate(SATURN_SIGNS[0].to)}, but
            it comes back on {showDate(SATURN_SIGNS[2].from)}, so your Sade Sati truly ends on {showDate(SATURN_SIGNS[2].to)}. Use our <Link href="/tools/sade-sati">Sade Sati Calculator</Link> for YOUR exact timeline.
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 5: Effects */}
      <section id="effects">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Activity className="w-5 h-5" />
          </span>
          Sade Sati Effects: What to Expect
        </h2>

        <p>
          Sade Sati affects all major life areas. Here's the breakdown by domain and phase.
        </p>


        {/* Health Effects Table */}
        <div className="rd-card mb-4">
          <h3 className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Health During Sade Sati
          </h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Phase</th>
                  <th>Common Issues</th>
                  <th>Root Cause</th>
                  <th>Prevention</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Ascending</td>
                  <td>Minor illness, stress</td>
                  <td>Building pressure</td>
                  <td>Exercise, sleep</td>
                </tr>
                <tr>
                  <td>Peak</td>
                  <td>Major illness, chronic issues</td>
                  <td>Maximum stress</td>
                  <td>Medical care, diet</td>
                </tr>
                <tr>
                  <td>Descending</td>
                  <td>Recovery begins</td>
                  <td>Easing pressure</td>
                  <td>Consolidate health</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
          <p className="rd-small mt-3">
            Note: Sade Sati does not cause illness. For any symptom, see a doctor
          </p>
        </div>

        {/* Relationships Effects Table */}
        <div className="rd-card mb-4">
          <h3 className="flex items-center gap-2">
            <Heart className="w-5 h-5" />
            Relationships During Sade Sati
          </h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Phase</th>
                  <th>What Happens</th>
                  <th>Why</th>
                  <th>Response</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Ascending</td>
                  <td>Tension builds</td>
                  <td>Mood becoming serious</td>
                  <td>Communicate more</td>
                </tr>
                <tr>
                  <td>Peak</td>
                  <td>Separation/conflict possible</td>
                  <td>Both stressed, misunderstand</td>
                  <td>Seek counseling</td>
                </tr>
                <tr>
                  <td>Descending</td>
                  <td>Healing or closure</td>
                  <td>Acceptance of change</td>
                  <td>Accept outcome</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
        </div>

        {/* Career Effects Table */}
        <div className="rd-card">
          <h3 className="flex items-center gap-2">
            <Briefcase className="w-5 h-5" />
            Career During Sade Sati
          </h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Phase</th>
                  <th>Typical Experience</th>
                  <th>Saturn's Lesson</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Ascending</td>
                  <td>Stagnation, delays</td>
                  <td>Work harder for gains</td>
                  <td>Increase effort</td>
                </tr>
                <tr>
                  <td>Peak</td>
                  <td>Job loss, major setback possible</td>
                  <td>Redirect your path</td>
                  <td>Rebuild differently</td>
                </tr>
                <tr>
                  <td>Descending</td>
                  <td>New opportunities</td>
                  <td>Reap what you sowed</td>
                  <td>Consolidate</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 6: Survival Strategies & Remedies */}
      <section id="survival">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Shield className="w-5 h-5" />
          </span>
          Survival Strategies & Remedies
        </h2>

        <p>
          Here's how to not just survive Sade Sati, but actually thrive through it. These remedies are done for
          steadiness and patience, the qualities Saturn asks for.
        </p>


        {/* Universal Remedies */}
        <div className="space-y-4 mb-6">
          {/* Remedy 1: Blue Sapphire */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Sparkles className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>Remedy #1: Wear Blue Sapphire (Neelam)</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>How it helps:</strong> Strengthens Saturn, channels energy into wisdom rather than suffering</p>
                  <p className="rd-small"><strong>Cost:</strong> ₹2,000-10,000 (depending on quality)</p>
                  <p className="rd-small"><strong>How to wear:</strong> Silver/platinum ring on middle finger of right hand, Saturday</p>
                  <p className="rd-small mt-2"> Must consult astrologer; can backfire if wrongly placed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 2: Saturn Mantra */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Sparkles className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>Remedy #2: Perform Saturn Mantra</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>Main Mantra:</strong> Om Sham Shani Shanaischharaya Namah</p>
                  <p className="rd-small"><strong>How to chant:</strong> 108 times on Saturday mornings, facing West, meditation posture</p>
                  <p className="rd-small"><strong>Cost:</strong> FREE</p>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 3: Donations */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Heart className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>Remedy #3: Donate on Saturdays</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>What to donate:</strong> Black mustard seeds, black cloth, iron items, sesame oil</p>
                  <p className="rd-small"><strong>How to donate:</strong> Give to temples or needy on Saturdays with gratitude, not desperation</p>
                  <p className="rd-small"><strong>Cost:</strong> Minimal (₹100-500)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 4: Spiritual Practice - MOST IMPORTANT */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Sparkles className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3 className="flex items-center gap-2">
                  Remedy #4: Spiritual Practice
                  <span className="rd-chip">MOST IMPORTANT</span>
                </h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>What to do:</strong> Meditation (30 min daily minimum), Yoga (slow, grounding practices), Journaling (process emotions), Service to others (shift focus outward)</p>
                  <p className="rd-small"><strong>Cost:</strong> FREE</p>
                  <p className="rd-small mt-2"> Saturn respects discipline and inner work above all</p>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 5: Professional Support */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Shield className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>Remedy #5: Professional Support</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>What helps:</strong> Therapy/counseling (process stress), Mentor/guide (gain perspective), Community (reduce isolation)</p>
                  <p className="rd-small"><strong>Cost:</strong> Varies</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <HighlightBox type="important">
          <p className="rd-small">
            <strong>Most Effective Approach:</strong> Prayer and practice together with
            practical action. Don't rely solely on gemstones or rituals—Saturn demands inner transformation and
            disciplined action.
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <CheckCircle className="w-5 h-5" />
          </span>
          Use Saturn's Lessons
        </h2>

        <div className="rd-card mb-6">
          <h3>The Truth About Sade Sati:</h3>
          <p>
            It's not a curse. It's <strong>Saturn's gift wrapped in difficulty</strong>.
          </p>
          <p>
            For 7.5 years, Saturn forces you to: Drop illusions and see reality clearly • Develop discipline and
            responsibility • Learn patience and persistence • Build character through struggle • Create lasting,
            solid foundations
          </p>
          <div className="rd-card">
            <h4>People who complete Sade Sati emerge:</h4>
            <FeatureList
              items={[
                'More mature and wise',
                'Better at handling pressure',
                'Stronger relationships (those that survive are real)',
                'More resilient and confident',
                'With solid achievements (not quick wins)',
              ]}
              variant="check"
            />
          </div>
        </div>

        <div className="rd-card mb-6">
          <p>
            <strong>The difference between those who suffer and those who thrive in Sade Sati is simple:</strong>
          </p>
          <p>Sufferers fight Saturn.</p>
          <p>Thrivers learn from Saturn.</p>
        </div>

        <p>
          Your Sade Sati is not punishment—it's evolution. The 7.5 years will pass whether you understand them or not.
          The difference is: <strong>Will you emerge stronger, or just older?</strong>
        </p>

        <p className="text-center">
          Choose understanding. Choose growth. <span>Choose Saturn's wisdom.</span>
        </p>
      </section>

      {/* Related Tools */}
      <div className="grid md:grid-cols-2 gap-4 mt-8">
        <RelatedToolCard
          title="Kundli Generator"
          description="See Saturn's position in your full birth chart and understand all planetary influences"
          icon={<Calculator className="w-6 h-6" />}
          href="/tools/kundli" />
        <RelatedToolCard
          title="Moon Sign Calculator"
          description="Find your Moon sign—the basis of Sade Sati calculation"
          icon={<Activity className="w-6 h-6" />}
          href="/tools/moon-sign" />
        <RelatedToolCard
          title="Mahadasha Calculator"
          description="Check if Saturn Dasha overlaps with Sade Sati (double intensity)"
          icon={<Clock className="w-6 h-6" />}
          href="/tools/mahadasha" />
        <RelatedToolCard
          title="Lagna Calculator"
          description="Understand how Sade Sati affects your approach to life and personality"
          icon={<TrendingUp className="w-6 h-6" />}
          href="/tools/lagna" />
      </div>

      <div className="rd-card rd-card--dark my-10 text-center">
        <p className="rd-eye">Retrograde-Aware Shani Transit</p>
        <h3>Check Your Shani Sade Sati &amp; Small Panoti</h3>
        <p className="rd-small max-w-xl mx-auto">See exact Rising, Peak, and Setting phase dates, retrograde re-entries, Dhaiya status, and practical Saturday remedies.</p>
        <Link href="/tools/sade-sati" className="rd-btn">
          Open Free Sade Sati Calculator →
        </Link>
      </div>
    </div>
  );
}
