import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import { Brain, Lightbulb, AlertTriangle, Target, Shield, BookOpen, Users, Gem, Eye, CheckCircle, XCircle, Star, Sparkles } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
} from '../blog-content';

interface GuruChandalPostProps {
  locale: string;
}

export default function GuruChandalPost({ locale }: GuruChandalPostProps) {
  return (
    <div className="space-y-8">
      {/* Opening Warning Box */}
      <HighlightBox type="warning">
        <h4>Why Do Intelligent People Follow Wrong Paths?</h4>
        <p className="rd-small">
          Guru Chandal Yoga doesn&apos;t mean you lack intelligence—it means you struggle to distinguish true wisdom from false beliefs.
          Jupiter (Guru) represents wisdom and righteousness, while Rahu (Chandal) represents illusion and deception.
          When they conflict, you might passionately pursue paths that don&apos;t serve you. Let&apos;s understand this yoga and develop clarity.
        </p>
      </HighlightBox>

      <StatsCard
        stats={[
          { label: 'Core Conflict', value: 'Wisdom vs Illusion' },
          { label: 'Key Remedy', value: 'Discernment' },
          { label: 'Recovery Time', value: '6-24 months' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      {/* Section 1: What Is Guru Chandal Yoga */}
      <section id="what-is-guru-chandal">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Brain className="w-5 h-5" />
          </span>
          What Is Guru Chandal Yoga?
        </h2>

        <p>
          <strong>Guru = Jupiter (Teacher/Wisdom). Chandal = Rahu (Low-born/Deceiver).</strong> Guru Chandal Yoga is a <strong>conflict between true wisdom and false beliefs</strong>. It occurs when Jupiter and Rahu are in conjunction or strong aspect in your <Link href="/tools/kundli">birth chart</Link>.
        </p>


        {/* How It Forms */}
        <div className="rd-card mt-6">
          <h3 className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            How Guru Chandal Forms
          </h3>
          <div className="space-y-3">
            <div className="rd-card flex items-center gap-3">
              <div className="rd-seal">1</div>
              <span><strong>Conjunction:</strong> Jupiter and Rahu in the same house</span>
            </div>
            <div className="rd-card flex items-center gap-3">
              <div className="rd-seal">2</div>
              <span><strong>Aspect:</strong> Jupiter and Rahu in 5/9 aspect relationship</span>
            </div>
            <div className="rd-card flex items-center gap-3">
              <div className="rd-seal">3</div>
              <span><strong>Imbalance:</strong> Jupiter weak and Rahu strong in chart</span>
            </div>
          </div>
        </div>

        {/* Jupiter vs Rahu Comparison */}
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Lightbulb className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>Jupiter (Guru) Represents</h3>
                <ul className="space-y-1">
                  <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Wisdom, truth, dharma</li>
                  <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Righteousness, guidance</li>
                  <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Expansion through knowledge</li>
                  <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Spiritual growth</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Eye className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>Rahu (Chandal) Represents</h3>
                <ul className="space-y-1">
                  <li className="flex items-center gap-2"><XCircle className="rd-no w-4 h-4" /> Illusion, deception</li>
                  <li className="flex items-center gap-2"><XCircle className="rd-no w-4 h-4" /> False knowledge</li>
                  <li className="flex items-center gap-2"><XCircle className="rd-no w-4 h-4" /> Deceptive expansion</li>
                  <li className="flex items-center gap-2"><XCircle className="rd-no w-4 h-4" /> Spiritual confusion</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <HighlightBox type="note">
          <p className="rd-small">
            <strong>Hinglish Reality:</strong> &quot;Guru Chandal Yoga ka matlab aap intelligent ho sakte ho, lekin galat direction mein jaate ho. Samjhdar ho sakte ho, lekin galat advice follow karte ho. Jupiter ka wisdom aur Rahu ka deception ladai karte hain—aur zyada tar time Rahu jeet jata hai.&quot;
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 2: How to Check */}
      <section id="how-to-check">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Target className="w-5 h-5" />
          </span>
          How to Check If You Have Guru Chandal
        </h2>

        <p>
          You need your complete birth chart showing Jupiter and Rahu positions. Use our <Link href="/tools/kundli">Kundli Calculator</Link> to generate your full birth chart with accurate planetary positions.
        </p>


        {/* Configuration Table */}
        <div className="rd-card mt-6">
          <h3 className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Guru Chandal Configuration Strength
          </h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Configuration</th>
                  <th>Guru Chandal?</th>
                  <th>Strength</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Jupiter & Rahu in same house</td>
                  <td>YES</td>
                  <td>STRONG</td>
                </tr>
                <tr>
                  <td>Jupiter & Rahu in 5/9 aspect</td>
                  <td>YES</td>
                  <td>Moderate</td>
                </tr>
                <tr>
                  <td>Jupiter weak, Rahu strong, close</td>
                  <td>YES</td>
                  <td>Moderate</td>
                </tr>
                <tr>
                  <td>Jupiter strong, Rahu weak, far</td>
                  <td>NO/Weak</td>
                  <td>Minimal</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
        </div>

        {/* Strength Indicators */}
        <div className="rd-card mt-6">
          <h3>Guru Chandal is Stronger When:</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="rd-card flex items-center gap-2">
              <CheckCircle className="rd-no w-5 h-5" />
              <span className="rd-small">Rahu is strong (exalted/own sign)</span>
            </div>
            <div className="rd-card flex items-center gap-2">
              <CheckCircle className="rd-no w-5 h-5" />
              <span className="rd-small">Jupiter is weak (debilitated)</span>
            </div>
            <div className="rd-card flex items-center gap-2">
              <CheckCircle className="rd-no w-5 h-5" />
              <span className="rd-small">They&apos;re in same house</span>
            </div>
            <div className="rd-card flex items-center gap-2">
              <CheckCircle className="rd-no w-5 h-5" />
              <span className="rd-small">Multiple negative aspects present</span>
            </div>
          </div>
        </div>

        {/* CTA Card */}
        <RelatedToolCard
          title="Check Your Guru Chandal Yoga"
          description="Instantly discover if Jupiter-Rahu conflict creates spiritual confusion in your chart"
          href="/tools/yoga-calculator"
        />
      </section>

      <SectionDivider />

      {/* Section 3: Root Cause */}
      <section id="root-cause">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <BookOpen className="w-5 h-5" />
          </span>
          The Root Cause: Jupiter-Rahu Conflict
        </h2>

        <p>
          Understanding the conflict helps you manage it. This yoga indicates <strong>past life karma</strong> of pursuing false knowledge, a <strong>this life lesson</strong> to develop discernment, and a <strong>spiritual test</strong> between truth and illusion.
        </p>


        {/* Confusion Mechanism Stages */}
        <div className="space-y-4 mt-6">
          <div className="rd-card rd-card--warn">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                1
              </div>
              <div>
                <h4>Stage 1: Attraction to False Knowledge</h4>
                <p className="rd-small">Rahu makes false beliefs seem attractive. Jupiter makes you think it&apos;s wisdom. Result: You pursue them passionately.</p>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                2
              </div>
              <div>
                <h4>Stage 2: Wasted Effort</h4>
                <p className="rd-small">You work hard toward wrong goals. Realize too late they&apos;re not serving you. Energy and time wasted.</p>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                3
              </div>
              <div>
                <h4>Stage 3: Disappointment</h4>
                <p className="rd-small">Plans fail despite good intentions. Teachers betray or mislead you. Spiritual confusion deepens.</p>
              </div>
            </div>
          </div>

          <div className="rd-card rd-card--good">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                4
              </div>
              <div>
                <h4>Stage 4: Learning (If You&apos;re Conscious)</h4>
                <p className="rd-small">Recognition of pattern. Development of discernment. Return to true wisdom.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 4: Manifestations */}
      <section id="manifestations">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Users className="w-5 h-5" />
          </span>
          Real-Life Manifestations
        </h2>

        <p>
          Here&apos;s how Guru Chandal Yoga actually shows up in different areas of life. Understanding these patterns helps you recognize and address them early.
        </p>

        {/* Manifestation Cards */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="rd-card">
            <h3 className="flex items-center gap-2">
              <Star className="w-5 h-5" />
              In Spirituality
            </h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><XCircle className="rd-no w-4 h-4 mt-0.5" /> Attraction to cults or false gurus</li>
              <li className="flex items-start gap-2"><XCircle className="rd-no w-4 h-4 mt-0.5" /> Following extreme spiritual ideologies</li>
              <li className="flex items-start gap-2"><XCircle className="rd-no w-4 h-4 mt-0.5" /> Spiritual confusion, jumping between paths</li>
              <li className="flex items-start gap-2"><XCircle className="rd-no w-4 h-4 mt-0.5" /> Money wasted on fraudulent services</li>
            </ul>
            <p className="rd-small mt-3">Example: Drawn to a &quot;spiritual teacher&quot; who turns out to be exploitative</p>
          </div>

          <div className="rd-card">
            <h3 className="flex items-center gap-2">
              <Brain className="w-5 h-5" />
              In Beliefs & Worldview
            </h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><XCircle className="rd-no w-4 h-4 mt-0.5" /> Holding onto beliefs that don&apos;t serve you</li>
              <li className="flex items-start gap-2"><XCircle className="rd-no w-4 h-4 mt-0.5" /> Stubbornly defending false ideas</li>
              <li className="flex items-start gap-2"><XCircle className="rd-no w-4 h-4 mt-0.5" /> Difficulty accepting truth</li>
              <li className="flex items-start gap-2"><XCircle className="rd-no w-4 h-4 mt-0.5" /> Spreading misinformation unknowingly</li>
            </ul>
            <p className="rd-small mt-3">Example: Evidence proves belief wrong, yet you keep believing</p>
          </div>

          <div className="rd-card">
            <h3 className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              In Career & Finance
            </h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><XCircle className="rd-no w-4 h-4 mt-0.5" /> Following bad business advice</li>
              <li className="flex items-start gap-2"><XCircle className="rd-no w-4 h-4 mt-0.5" /> Investing in scams or fraudulent schemes</li>
              <li className="flex items-start gap-2"><XCircle className="rd-no w-4 h-4 mt-0.5" /> Trusting untrustworthy advisors</li>
              <li className="flex items-start gap-2"><XCircle className="rd-no w-4 h-4 mt-0.5" /> Wasting money on worthless programs</li>
            </ul>
            <p className="rd-small mt-3">Example: Invest life savings in a &quot;sure thing&quot; that&apos;s a scam</p>
          </div>

          <div className="rd-card">
            <h3 className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              In Relationships
            </h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><XCircle className="rd-no w-4 h-4 mt-0.5" /> Attracted to manipulative partners</li>
              <li className="flex items-start gap-2"><XCircle className="rd-no w-4 h-4 mt-0.5" /> Following partner&apos;s false guidance</li>
              <li className="flex items-start gap-2"><XCircle className="rd-no w-4 h-4 mt-0.5" /> Enabling destructive behavior</li>
              <li className="flex items-start gap-2"><XCircle className="rd-no w-4 h-4 mt-0.5" /> Staying in unhealthy relationships</li>
            </ul>
            <p className="rd-small mt-3">Example: Stay with partner believing they&apos;ll change despite betrayal</p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: False Beliefs & Wasted Potential */}
      <section id="false-beliefs">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <AlertTriangle className="w-5 h-5" />
          </span>
          False Beliefs & Wasted Potential
        </h2>

        <p>
          The biggest impact of Guru Chandal is <strong>wasted potential</strong>. You have intelligence (Jupiter), ambition (Rahu), and drive to succeed—but you direct it toward wrong goals, false beliefs, and deceptive paths. The result: <strong>Maximum effort toward minimum results</strong>.
        </p>

        {/* False Belief Patterns Table */}
        <div className="rd-card rd-card--warn">
          <h3 className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Common False Belief Patterns & Real Costs
          </h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>False Belief</th>
                  <th>Real Cost</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>&quot;This guru will enlighten me&quot;</td>
                  <td>Lost money, time, spiritual confusion</td>
                </tr>
                <tr>
                  <td>&quot;This business scheme is guaranteed&quot;</td>
                  <td>Financial loss, opportunity cost</td>
                </tr>
                <tr>
                  <td>&quot;This partner loves me despite evidence&quot;</td>
                  <td>Emotional damage, wasted years</td>
                </tr>
                <tr>
                  <td>&quot;This ideology has all answers&quot;</td>
                  <td>Closed-mindedness, spiritual stagnation</td>
                </tr>
                <tr>
                  <td>&quot;This teacher knows better&quot;</td>
                  <td>Surrendered personal power</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
        </div>

        <HighlightBox type="important">
          <p>The Core Problem:</p>
          <p className="rd-small">
            You have all the ingredients for success—intelligence, drive, ambition—but they&apos;re directed toward wrong targets.
            It&apos;s like being an excellent navigator with a broken compass. The solution isn&apos;t more effort; it&apos;s fixing the compass through discernment.
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 6: Remedies */}
      <section id="remedies">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Shield className="w-5 h-5" />
          </span>
          Guru Chandal Yoga Remedies
        </h2>


        {/* Remedy 1: Strengthen Jupiter */}
        <div className="rd-card mt-6">
          <div className="flex items-start gap-4">
            <div className="rd-seal rd-seal--l">
              <Gem className="w-7 h-7" />
            </div>
            <div className="flex-1">
              <h3>
                Remedy #1: Strengthen Jupiter (Most Important)
              </h3>
              <p className="rd-small">Strengthening Jupiter counteracts Rahu&apos;s deception</p>
              <div className="rd-card space-y-3">
                <div>
                  <p className="rd-small">Yellow Sapphire (Pukhraj)</p>
                  <p className="rd-small">Cost: ₹3,000-15,000 | Metal: Gold | Finger: Index (right hand) | Day: Thursday</p>
                </div>
                <div>
                  <p className="rd-small">Jupiter Mantra</p>
                  <p className="rd-card">Om Gram Greem Graum Sah Guravay Namah</p>
                  <p className="rd-small">108 times daily, Thursday mornings, 40 days minimum</p>
                </div>
                <div>
                  <p className="rd-small">Jupiter Puja</p>
                  <p className="rd-small">Cost: ₹2,000-5,000 | Thursday ritual | Offerings: Yellow flowers, turmeric, honey</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Remedy 2: Weaken Rahu */}
        <div className="rd-card mt-4">
          <div className="flex items-start gap-4">
            <div className="rd-seal rd-seal--l">
              <Eye className="w-7 h-7" />
            </div>
            <div className="flex-1">
              <h3>
                Remedy #2: Weaken Rahu (Secondary)
              </h3>
              <p className="rd-small">Reducing Rahu&apos;s influence limits deceptive patterns</p>
              <div className="rd-card space-y-3">
                <div>
                  <p className="rd-small">Gomed (Hessonite) - Use with caution</p>
                  <p className="rd-small">Cost: ₹2,000-8,000 | Consult astrologer first (can backfire)</p>
                </div>
                <div>
                  <p className="rd-small">Rahu Mantra</p>
                  <p className="rd-card">Om Bhram Bhreem Bhroum Sah Rahave Namah</p>
                  <p className="rd-small">108 times Saturdays, 40 days</p>
                </div>
                <div>
                  <p className="rd-small">Naga Puja</p>
                  <p className="rd-small">Cost: ₹2,000-5,000 | Ritual for serpent pacification</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Remedy 3: Develop Discernment */}
        <div className="rd-card rd-card--good mt-4">
          <div className="flex items-start gap-4">
            <div className="rd-seal rd-seal--l">
              <Sparkles className="w-7 h-7" />
            </div>
            <div className="flex-1">
              <h3>
                Remedy #3: Develop Discernment (Most Powerful)
              </h3>
              <p className="rd-small">Real remedy is learning to distinguish truth from illusion</p>
              <div className="rd-card rd-card--good space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="rd-yes w-4 h-4" />
                  <span className="rd-small"><strong>Meditation:</strong> 30 mins daily on inner wisdom vs external confusion</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="rd-yes w-4 h-4" />
                  <span className="rd-small"><strong>Study:</strong> Read authentic spiritual texts, learn from verified teachers</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="rd-yes w-4 h-4" />
                  <span className="rd-small"><strong>Critical Thinking:</strong> Question everything, research claims, test beliefs</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="rd-yes w-4 h-4" />
                  <span className="rd-small"><strong>Mentorship:</strong> Find genuine, ethical guides with verified integrity</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Remedy 4: Behavioral Correction */}
        <div className="rd-card mt-4">
          <h3 className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Remedy #4: Behavioral Correction
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="rd-small rd-no">STOP:</p>
              <ul className="space-y-1">
                <li className="flex items-center gap-2"><XCircle className="rd-no w-4 h-4" /> Following unverified gurus</li>
                <li className="flex items-center gap-2"><XCircle className="rd-no w-4 h-4" /> Pursuing schemes/shortcuts</li>
                <li className="flex items-center gap-2"><XCircle className="rd-no w-4 h-4" /> Defending false beliefs stubbornly</li>
              </ul>
            </div>
            <div>
              <p className="rd-small rd-yes">START:</p>
              <ul className="space-y-1">
                <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Practice humility about knowledge</li>
                <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Question deceptive patterns</li>
                <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Choose trusted, verified guides</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Lightbulb className="w-5 h-5" />
          </span>
          Reclaim Your Clarity
        </h2>


        <p>
          <strong>Here&apos;s the truth about Guru Chandal Yoga:</strong> It&apos;s not a permanent handicap. It&apos;s a <strong>classroom where you learn discernment</strong>. The confusion you experience is meant to teach you the importance of questioning, value of verification, danger of blind belief, and power of personal wisdom.
        </p>

        <HighlightBox type="tip">
          <p>People with Guru Chandal who master it often become:</p>
          <ul className="space-y-1 mt-2">
            <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Incredible teachers (knowing what NOT to teach)</li>
            <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Excellent judges of character</li>
            <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Wise decision-makers</li>
            <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Spiritual anchors for others</li>
          </ul>
        </HighlightBox>

        <RelatedToolCard
          title="Discover Your Guru Chandal Yoga"
          description="Understand Jupiter-Rahu conflict and develop clarity for true wisdom"
          href="/tools/yoga-calculator"
        />

        {/* Related Tools */}
        <div className="mt-8">
          <h3>Related Tools for Complete Understanding</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <Link href="/tools/kundli" className="rd-card">
              <p>Kundli Generator</p>
              <p className="rd-small">See Jupiter-Rahu positions in your chart</p>
            </Link>
            <Link href="/tools/mahadasha" className="rd-card">
              <p>Mahadasha Calculator</p>
              <p className="rd-small">Check Jupiter/Rahu periods when yoga activates</p>
            </Link>
            <Link href="/tools/raj-yoga" className="rd-card">
              <p>Raj Yoga Calculator</p>
              <p className="rd-small">Balance with positive yogas</p>
            </Link>
            <Link href="/tools/lagna" className="rd-card">
              <p>Lagna Calculator</p>
              <p className="rd-small">See ascendant&apos;s role in discernment</p>
            </Link>
          </div>
        </div>

        <p className="text-center mt-8">
          Your wisdom is hidden beneath the illusion. Find it.
        </p>
      </section>
    </div>
  );
}
