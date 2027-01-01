import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import { Zap, RefreshCcw, Shield, Target, Lightbulb, Star, TrendingUp, CheckCircle, XCircle, Gem, ArrowUp, RotateCcw } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
} from '../blog-content';

interface NeechaBhangaPostProps {
  locale: string;
}

export default function NeechaBhangaPost({ locale }: NeechaBhangaPostProps) {
  return (
    <div className="space-y-8">
      {/* Opening Box */}
      <HighlightBox type="tip">
        <h4>The Ultimate Redemption Yoga</h4>
        <p className="rd-small">
          Neecha Bhanga Yoga is one of the most hopeful yogas in Vedic astrology. If you have a debilitated planet,
          it doesn&apos;t mean suffering—it might mean your greatest hidden strength. The planet that should be weak
          can become MORE powerful than normally strong planets through specific cancellation conditions.
        </p>
      </HighlightBox>

      <StatsCard
        stats={[
          { label: 'Concept', value: 'Weakness → Strength' },
          { label: 'Conditions', value: 'Several' },
          { label: 'Planets Affected', value: '7 Main' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      {/* Section 1: What Is Neecha Bhanga Yoga */}
      <section id="what-is-neecha-bhanga">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <RefreshCcw className="w-5 h-5" />
          </span>
          What Is Neecha Bhanga Yoga?
        </h2>

        <p>
          <strong>Neecha = Low/Debilitated. Bhanga = Cancellation.</strong> Neecha Bhanga Yoga is a <strong>cancellation of planetary debilitation</strong> through specific planetary combinations. It transforms weakness into extraordinary strength.
        </p>


        {/* The Metaphor */}
        <div className="rd-card mt-6">
          <h3 className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Understanding the Transformation
          </h3>
          <div className="space-y-3">
            <div className="rd-card flex items-center gap-3">
              <XCircle className="rd-no w-6 h-6" />
              <span><strong>Debilitated planet:</strong> Prisoner in cell, restricted and weak</span>
            </div>
            <div className="rd-card flex items-center gap-3">
              <Zap className="w-6 h-6" />
              <span><strong>Neecha Bhanga Yoga:</strong> Prison door opens, prisoner breaks free</span>
            </div>
            <div className="rd-card flex items-center gap-3">
              <CheckCircle className="rd-yes w-6 h-6" />
              <span><strong>Result:</strong> Weakness transforms into unexpected strength</span>
            </div>
          </div>
        </div>

        {/* Debilitation Table */}
        <div className="rd-card mt-6">
          <h3 className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Planet Debilitation Signs
          </h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Planet</th>
                  <th>Debilitated In</th>
                  <th>Impact When Weak</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Sun</td>
                  <td>Libra</td>
                  <td>Weak authority, confidence issues</td>
                </tr>
                <tr>
                  <td>Moon</td>
                  <td>Scorpio</td>
                  <td>Emotional turbulence, mental unrest</td>
                </tr>
                <tr>
                  <td>Mars</td>
                  <td>Cancer</td>
                  <td>Weak courage, initiative struggles</td>
                </tr>
                <tr>
                  <td>Mercury</td>
                  <td>Pisces</td>
                  <td>Communication challenges, confusion</td>
                </tr>
                <tr>
                  <td>Jupiter</td>
                  <td>Capricorn</td>
                  <td>Wisdom blocked, spiritual challenges</td>
                </tr>
                <tr>
                  <td>Venus</td>
                  <td>Virgo</td>
                  <td>Relationship struggles, pleasure issues</td>
                </tr>
                <tr>
                  <td>Saturn</td>
                  <td>Aries</td>
                  <td>Weak discipline, patience issues</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
        </div>

        <HighlightBox type="note">
          <p className="rd-small">
            <strong>Hinglish Reality:</strong> &quot;Neecha Bhanga Yoga matlab ek prison se freedom. Jo planet normally weak hota, Neecha Bhanga se woh super-strong ban jata hai. Aur jab weak planet strong hota hai through Neecha Bhanga, toh woh aapko jo strength deta hai, woh dusre logo ki normal strength se 100 baar zyada powerful hota hai.&quot;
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
          How to Check If You Have Neecha Bhanga
        </h2>

        <p>
          You need your complete birth chart showing all planetary placements. Use our <Link href="/tools/kundli">Kundli Calculator</Link> to see which planets are debilitated and whether they have cancellation conditions.
        </p>


        {/* Cancellation Conditions Table */}
        <div className="rd-card rd-card--good mt-6">
          <h3 className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            Cancellation Conditions
          </h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Condition</th>
                  <th>Details</th>
                  <th>In tradition</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Exaltation Lord Strong</td>
                  <td>Lord of planet&apos;s exaltation sign is powerful</td>
                  <td>Supports</td>
                </tr>
                <tr>
                  <td>Debilitation Lord Strong</td>
                  <td>Lord of debilitation sign is very powerful</td>
                  <td>Cancels</td>
                </tr>
                <tr>
                  <td>Planet is Retrograde</td>
                  <td>Debilitated planet moving backward</td>
                  <td>Some traditions only</td>
                </tr>
                <tr>
                  <td>Benefic Aspect</td>
                  <td>Jupiter/Venus/Mercury aspects weak planet</td>
                  <td>Supports</td>
                </tr>
                <tr>
                  <td>Multiple Conditions</td>
                  <td>2-3 conditions combine together</td>
                  <td>Strongest case</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
        </div>

        {/* CTA Card */}
        <RelatedToolCard
          title="Check Your Neecha Bhanga Yoga"
          description="Discover if your debilitation is canceled and unleash your hidden strength"
          href="/tools/yoga-calculator"
        />
      </section>

      <SectionDivider />

      {/* Section 3: The 5 Conditions */}
      <section id="conditions">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Shield className="w-5 h-5" />
          </span>
          The Conditions for Cancellation
        </h2>


        {/* Condition Cards */}
        <div className="space-y-4 mt-6">
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                1
              </div>
              <div>
                <h4>Exaltation Lord Strong</h4>
                <p className="rd-small">When the lord of the planet&apos;s exalted sign is powerful, debilitation starts weakening.</p>
                <p className="rd-small">Example: Mars debilitated in Cancer. Exaltation lord Sun (Mars exalts in Aries) being strong helps Mars.</p>
              </div>
            </div>
          </div>

          <div className="rd-card rd-card--good">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                2
              </div>
              <div>
                <h4>Debilitation Lord Strong (Most Powerful!)</h4>
                <p className="rd-small">When the lord of the debilitation sign is extremely powerful, complete strength reversal happens!</p>
                <p className="rd-small">Example: Jupiter debilitated in Capricorn. Saturn (Capricorn lord) being very strong cancels Jupiter completely.</p>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                3
              </div>
              <div>
                <h4 className="flex items-center gap-2">
                  <RotateCcw className="w-4 h-4" />
                  Retrograde Debilitated Planet
                </h4>
                <p className="rd-small">Retrograde motion gives the planet different strength—weakness can reverse entirely!</p>
                <p className="rd-small">Planet functions like exalted planet sometimes when retrograde.</p>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                4
              </div>
              <div>
                <h4>Benefic Aspect on Debilitated Planet</h4>
                <p className="rd-small">Strong benefics (Jupiter, Venus, Mercury) aspecting the weak planet provide external support.</p>
                <p className="rd-small">Obstacles lessen, planet functions better than expected.</p>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                5
              </div>
              <div>
                <h4>Multiple Cancellation Conditions</h4>
                <p className="rd-small">When 2-3 conditions combine, complete cancellation becomes possible—creating exceptional strength!</p>
                <p className="rd-small">Debilitated planet can become more powerful than normally strong planets.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 4: When Debilitation Gets Canceled */}
      <section id="when-canceled">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <TrendingUp className="w-5 h-5" />
          </span>
          When Debilitation Gets Canceled
        </h2>

        <p>
          Timing matters significantly. The <Link href="/tools/mahadasha">Mahadasha period</Link> of the debilitated planet is when you&apos;ll see the real effects—either struggle or opportunity depending on Neecha Bhanga.
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="rd-card rd-card--warn">
            <h3 className="flex items-center gap-2">
              <XCircle className="w-5 h-5" />
              Without Neecha Bhanga
            </h3>
            <p className="rd-small">Difficult 6-20 year Mahadasha period:</p>
            <ul className="space-y-1">
              <li className="flex items-center gap-2"><XCircle className="rd-no w-4 h-4" /> Obstacles increase</li>
              <li className="flex items-center gap-2"><XCircle className="rd-no w-4 h-4" /> Planet&apos;s problems manifest fully</li>
              <li className="flex items-center gap-2"><XCircle className="rd-no w-4 h-4" /> Constant struggles in that area</li>
            </ul>
          </div>

          <div className="rd-card rd-card--good">
            <h3 className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              With Neecha Bhanga
            </h3>
            <p className="rd-small">Opportunity period 6-20 years:</p>
            <ul className="space-y-1">
              <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Hidden power emerges</li>
              <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Struggle transforms to success</li>
              <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Extraordinary growth possible</li>
            </ul>
          </div>
        </div>

        <HighlightBox type="important">
          <p>Neecha Bhanga Works Best When:</p>
          <ul className="space-y-1 mt-2">
            <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> You&apos;re aware of your hidden strength</li>
            <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> You work consciously with the weakness</li>
            <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> You accept the struggle as teaching</li>
            <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> You develop mastery through effort</li>
          </ul>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 5: Hidden Strength */}
      <section id="hidden-strength">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          Hidden Strength in Weak Planets
        </h2>

        <p>
          This is the beautiful part: weak planets with Neecha Bhanga develop <strong>extraordinary strength</strong>. The struggle teaches what easy success never can—patience, creativity, wisdom, compassion.
        </p>

        {/* Why Weakness Becomes Power */}
        <div className="rd-card">
          <h3 className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            Why Weakness Becomes Power
          </h3>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="rd-card flex items-center gap-2">
              <ArrowUp className="rd-yes w-5 h-5" />
              <span className="rd-small"><strong>Patience</strong> through obstacle</span>
            </div>
            <div className="rd-card flex items-center gap-2">
              <ArrowUp className="rd-yes w-5 h-5" />
              <span className="rd-small"><strong>Creativity</strong> through limitation</span>
            </div>
            <div className="rd-card flex items-center gap-2">
              <ArrowUp className="rd-yes w-5 h-5" />
              <span className="rd-small"><strong>Strength</strong> through hardship</span>
            </div>
            <div className="rd-card flex items-center gap-2">
              <ArrowUp className="rd-yes w-5 h-5" />
              <span className="rd-small"><strong>Wisdom</strong> through difficulty</span>
            </div>
            <div className="rd-card flex items-center gap-2 md:col-span-2">
              <ArrowUp className="rd-yes w-5 h-5" />
              <span className="rd-small"><strong>Compassion</strong> through struggle</span>
            </div>
          </div>
        </div>

        {/* Examples */}
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="rd-card">
            <h4>Debilitated Mars + Neecha Bhanga</h4>
            <p className="rd-small"><em>Normal Mars:</em> Warrior mentality</p>
            <p className="rd-small"><strong>Neecha Bhanga Mars:</strong> Warrior who learned peace—unbeatable when needed</p>
          </div>
          <div className="rd-card">
            <h4>Debilitated Venus + Neecha Bhanga</h4>
            <p className="rd-small"><em>Normal Venus:</em> Natural charm, easy love</p>
            <p className="rd-small"><strong>Neecha Bhanga Venus:</strong> Hard-won relationship mastery, deep love understanding</p>
          </div>
          <div className="rd-card">
            <h4>Debilitated Saturn + Neecha Bhanga</h4>
            <p className="rd-small"><em>Normal Saturn:</em> Natural discipline</p>
            <p className="rd-small"><strong>Neecha Bhanga Saturn:</strong> Discipline learned through failure—unstoppable persistence</p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 6: Maximizing */}
      <section id="maximizing">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <TrendingUp className="w-5 h-5" />
          </span>
          Maximizing Your Neecha Bhanga
        </h2>


        {/* Strategy Cards */}
        <div className="space-y-4 mt-6">
          <div className="rd-card">
            <h3>Strategy #1: Understand Your Weak Planet</h3>
            <p className="rd-small">Learn everything about what it governs, how it normally manifests, why it struggles, and its hidden potential. If Mars is debilitated, understand Mars energy: courage, initiative, competition, action.</p>
          </div>

          <div className="rd-card">
            <h3>Strategy #2: Work With, Not Against, Weakness</h3>
            <div className="rd-small space-y-2">
              <p className="flex items-center gap-2"><XCircle className="rd-no w-4 h-4" /> Debilitated Mars person trying to be naturally aggressive = Forced, inauthentic</p>
              <p className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Debilitated Mars person developing hard-won courage = Genuine, powerful</p>
            </div>
          </div>

          <div className="rd-card">
            <h3>Strategy #3: Use the Struggle as Teacher</h3>
            <p className="rd-small">Ask yourself:</p>
            <ul className="space-y-1">
              <li>• What is this weakness teaching me?</li>
              <li>• What strength am I developing through struggle?</li>
              <li>• How can I master this area?</li>
            </ul>
          </div>

          <div className="rd-card">
            <h3>Strategy #4: Activate During Mahadasha</h3>
            <p className="rd-small">When your debilitated planet&apos;s <Link href="/tools/mahadasha">Mahadasha</Link> comes:</p>
            <ul className="space-y-1">
              <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Accept major life changes</li>
              <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Work actively in that planet&apos;s area</li>
              <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Take calculated risks—this is your redemption period</li>
            </ul>
          </div>

          <div className="rd-card rd-card--good">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Gem className="w-7 h-7" />
              </div>
              <div>
                <h3>Strategy #5: Strengthen Supporting Planets</h3>
                <p className="rd-small">Strengthen the planets that support your Neecha Bhanga:</p>
                <ul className="space-y-1">
                  <li>• Exaltation lord (wear its gemstone)</li>
                  <li>• Debilitation lord (if strong)</li>
                  <li>• Benefics aspecting it</li>
                  <li>• House lords supporting it</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Zap className="w-5 h-5" />
          </span>
          Strength Through Struggle
        </h2>


        <p>
          <strong>Here&apos;s the beautiful truth about Neecha Bhanga Yoga:</strong> Your weakness is not a curse—it&apos;s a <strong>hidden strength waiting to be unlocked</strong>. People with Neecha Bhanga often achieve more than those with normally strong planets because struggle teaches mastery.
        </p>

        <HighlightBox type="tip">
          <p>People with Neecha Bhanga achieve more because:</p>
          <ul className="space-y-1 mt-2">
            <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Struggle teaches mastery</li>
            <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Difficulty builds character</li>
            <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Limitation forces creativity</li>
            <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Weakness becomes invincible strength</li>
          </ul>
        </HighlightBox>

        <RelatedToolCard
          title="Unlock Your Hidden Strength"
          description="Check if your debilitation is canceled and unleash extraordinary power"
          href="/tools/yoga-calculator"
        />

        {/* Related Tools */}
        <div className="mt-8">
          <h3>Related Tools for Complete Understanding</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <Link href="/tools/kundli" className="rd-card">
              <p>Kundli Generator</p>
              <p className="rd-small">See all planetary placements and debilitation</p>
            </Link>
            <Link href="/tools/mahadasha" className="rd-card">
              <p>Mahadasha Calculator</p>
              <p className="rd-small">Know when weak planet&apos;s period comes</p>
            </Link>
            <Link href="/tools/raj-yoga" className="rd-card">
              <p>Raj Yoga Calculator</p>
              <p className="rd-small">See all positive yogas in your chart</p>
            </Link>
            <Link href="/tools/lagna" className="rd-card">
              <p>Lagna Calculator</p>
              <p className="rd-small">Understand overall chart strength</p>
            </Link>
          </div>
        </div>

        <p className="text-center mt-8">
          Your weakness is your path to mastery. Embrace it. Develop it. Become extraordinary.
        </p>
      </section>
    </div>
  );
}
