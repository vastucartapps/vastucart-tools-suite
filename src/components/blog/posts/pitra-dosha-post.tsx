import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import { Calculator, Users, Heart, Briefcase, Activity, AlertTriangle, CheckCircle, Sparkles, Shield, TrendingUp, Target } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
  ComparisonTable,
} from '../blog-content';

interface PitraDoshaPostProps {
  locale: string;
}

export default function PitraDoshaPost({ locale }: PitraDoshaPostProps) {
  return (
    <div className="space-y-8">
      {/* Opening Box */}
      <HighlightBox type="important">
        <h4>Your Challenges May Not Be Yours Alone</h4>
        <p className="rd-small">
          If your family has struggled with the same problems for 2-3 generations, you may have Pitra Dosha—ancestral
          karma passed down through your family line. But here's the empowering truth: Understanding ancestral patterns
          is the first step to breaking them. Unlike other karmic debts, Pitra Dosha can be completely resolved in 1-3
          years through specific remedies.
        </p>
      </HighlightBox>

      <StatsCard
        stats={[
          { label: 'Resolution Time', value: '1-3 Years' },
          { label: 'Causes', value: '4 Main' },
          { label: 'Remedies', value: '5 Powerful' },
          { label: 'Cost', value: 'FREE-₹5K' },
        ]}
      />

      {/* Section 1: What Is Pitra Dosha */}
      <section id="what-is-pitra">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <AlertTriangle className="w-5 h-5" />
          </span>
          What Is Pitra Dosha?
        </h2>

        <p>
          <strong>Pitra = Ancestors. Dosha = Debt or Flaw.</strong>
        </p>

        <p>
          Pitra Dosha is a <strong>karmic obligation inherited from your ancestors</strong>. In Vedic astrology, the
          universe operates on karma: good actions create positive karma, bad actions or unfulfilled duties create
          negative karma—and this karma doesn't disappear, it passes to the next generation.
        </p>


        <div className="rd-card mb-6">
          <h3>How Ancestral Debt Works</h3>
          <p className="rd-small">
            If your ancestors broke promises, mistreated others, neglected responsibilities, died with unresolved
            conflicts, or betrayed someone's trust—their unpaid karma becomes YOUR burden.
          </p>
          <div className="rd-card">
            <p className="rd-small">Think of it like inherited financial debt:</p>
            <ul className="space-y-1">
              <li>• Your ancestor borrowed money but didn't repay</li>
              <li>• The debt gets passed to the next generation</li>
              <li>• You inherit the responsibility</li>
              <li>• The chain continues until someone pays it back</li>
            </ul>
          </div>
        </div>

        {/* Astrological Causes */}
        <div className="rd-card mb-6">
          <h3>Astrological Causes of Pitra Dosha</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rd-card">
              <p>1. Rahu/Ketu in 9th House</p>
              <p className="rd-small">Most common cause. Indicates unresolved ancestral issues in the dharma house.</p>
            </div>
            <div className="rd-card">
              <p>2. Debilitated Sun</p>
              <p className="rd-small">Sun in Libra (weakest). Weak father line, weak ancestral authority.</p>
            </div>
            <div className="rd-card">
              <p>3. Weak 9th House</p>
              <p className="rd-small">9th house = ancestors. Afflicted planets here indicate ancestral debt.</p>
            </div>
            <div className="rd-card">
              <p>4. Weak/Retrograde Jupiter</p>
              <p className="rd-small">Jupiter = dharma. Weak Jupiter means inability to complete ancestral duties.</p>
            </div>
          </div>
        </div>

        <HighlightBox type="tip">
          <p className="rd-small">
            <strong>Liberating Truth:</strong> Unlike other doshas, Pitra Dosha is COMPLETELY
            CURABLE through specific ancestral remedies. Once you acknowledge, perform remedies, and resolve the debt,
            it completely disappears—and your life transforms.
          </p>
        </HighlightBox>

        <HighlightBox type="note">
          <p className="rd-small">
            <strong>Hinglish Reality:</strong> "Pitra Dosha ka matlab yeh nahi ki aap 'unlucky'
            ho. Matlab aapke ancestors ne kuch unfinished business chod di, aur voh karma ab aapke paas aa gaya. Lekin
            shukar hai, aap isko resolve kar sakte ho. Jab aap apne ancestors ke liye proper rituals karte ho, toh unka
            dosha khatam hota hai—aur aapka life badal jata hai."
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
          How to Check If You Have Pitra Dosha
        </h2>

        <p>
          You need to examine your <Link href="/tools/kundli">birth chart</Link> for specific planetary placements. Generate your complete Kundli with exact birth date, time, and location.
        </p>

        {/* Step-by-step cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <div className="rd-card">
            <div className="rd-seal mb-3">
              1
            </div>
            <h3>Generate Chart</h3>
            <p className="rd-small">
              Use <Link href="/tools/kundli">Kundli Calculator</Link> for full natal chart.
            </p>
          </div>

          <div className="rd-card">
            <div className="rd-seal mb-3">
              2
            </div>
            <h3>Check 9th House</h3>
            <p className="rd-small">
              Look for Rahu/Ketu in 9th house (ancestral house).
            </p>
          </div>

          <div className="rd-card">
            <div className="rd-seal mb-3">
              3
            </div>
            <h3>Check Sun/Jupiter</h3>
            <p className="rd-small">
              Verify if Sun is debilitated or Jupiter is weak/retrograde.
            </p>
          </div>

          <div className="rd-card">
            <div className="rd-seal mb-3">
              4
            </div>
            <h3>Use Calculator</h3>
            <p className="rd-small">
              <Link href="/tools/pitra-dosha">Pitra Dosha Calculator</Link> analyzes instantly.
            </p>
          </div>
        </div>

        {/* Indicator strength table */}
        <div className="rd-card mb-6">
          <h3>Pitra Dosha Strength Levels</h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Indicator</th>
                  <th>Presence</th>
                  <th>Strength</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Rahu/Ketu in 9th</td>
                  <td>Yes</td>
                  <td>Strong Pitra Dosha</td>
                </tr>
                <tr>
                  <td>Debilitated Sun</td>
                  <td>Yes</td>
                  <td>Moderate Pitra Dosha</td>
                </tr>
                <tr>
                  <td>Weak Jupiter</td>
                  <td>Yes</td>
                  <td>Moderate Pitra Dosha</td>
                </tr>
                <tr>
                  <td>Multiple indicators</td>
                  <td>Yes</td>
                  <td>Very Strong Pitra Dosha</td>
                </tr>
                <tr>
                  <td>No indicators</td>
                  <td>No</td>
                  <td>No Pitra Dosha</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
        </div>

        <RelatedToolCard
          title="Pitra Dosha Calculator"
          description="Instant analysis: Yes/No status, strength level, ancestral line affected, and specific remedies"
          icon={<Calculator className="w-6 h-6" />}
          href="/tools/pitra-dosha" />
      </section>

      <SectionDivider />

      {/* Section 3: Family patterns */}
      <section id="patterns">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Users className="w-5 h-5" />
          </span>
          Do Family Problems Prove Pitra Dosha?
        </h2>

        <p>
          No. Money worries, a difficult marriage, trouble having children or an illness that runs in the family happen in every kind of family. They have ordinary causes, and most of them can be helped by the right person.
        </p>

        <FeatureList
          items={[
            'Illness in the family: see a doctor and share the family history',
            'Trouble having children: see a doctor, both partners together',
            'Low mood or anxiety: talk to someone you trust and to a doctor',
            'Debt or losses: a plan and a savings habit help most',
            'Quarrels at home: a calm talk, or a counsellor',
          ]}
          variant="check"
        />

        <p>
          No one in your family is to blame, and nobody inherits a punishment. In a birth chart, only the position of the Sun, Rahu, Ketu and the 9th house decides whether the dosha is said to be present.
        </p>

      </section>

      <SectionDivider />

      {/* Section 4: What tradition says */}
      <section id="how-affects">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Target className="w-5 h-5" />
          </span>
          What the Tradition Says
        </h2>

        <p>
          The idea behind Pitra Dosha is remembrance. Hindu families honour their ancestors as one of the debts of gratitude a person is born with, along with those owed to the gods and to teachers. A chart with this sign is read as a reminder to keep that custom.
        </p>

        <p>
          Astrologers connect it with the matters of the Sun and the 9th house: the father, elders, blessings and good fortune. How it is read depends on the rest of the chart. About one chart in four has it, and most of those people live ordinary, happy lives.
        </p>

      </section>

      <SectionDivider />

      {/* Section 5: Keeping the custom */}
      <section id="breaking-cycles">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <TrendingUp className="w-5 h-5" />
          </span>
          How Families Keep the Custom
        </h2>

        <p>
          You can honour your ancestors whether or not your chart shows this sign. Nothing bad follows if you cannot.
        </p>

        <FeatureList
          items={[
            'Remember them by name on their death anniversary or in Pitru Paksha',
            'Offer water and sesame (tarpan) on the new moon day, if that is your custom',
            'Give a meal to someone who needs it, in their memory',
            'Record the stories of the elders for the children',
            'Look after the parents and grandparents who are with you now',
          ]}
          variant="check"
        />
      </section>

      <SectionDivider />

      {/* Section 6: Remedies */}
      <section id="remedies">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Shield className="w-5 h-5" />
          </span>
          Pitra Dosha Remedies (5 Powerful Solutions)
        </h2>

        <p>
          These are the most effective remedies for resolving ancestral karma. Unlike other doshas, Pitra Dosha
          responds powerfully to ancestral rituals and can be completely resolved.
        </p>


        {/* 5 Remedies */}
        <div className="space-y-4 mb-6">
          {/* Remedy 1: Shradh - MOST POWERFUL */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Sparkles className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3 className="flex items-center gap-2">
                  Remedy #1: Perform Shradh Ritual
                  <span className="rd-chip">MOST POWERFUL</span>
                </h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>What it is:</strong> Sacred ritual honoring deceased ancestors</p>
                  <p className="rd-small"><strong>Cost:</strong> ₹1,000-5,000 (priest fees)</p>
                  <p className="rd-small"><strong>When:</strong> New moon day (Amavasya) monthly or ancestor's death anniversary</p>
                  <p className="rd-small"><strong>How:</strong> Invite Brahmin priest, offer food (khichdi, tilkul, black sesame), chant `Om Pitru Devaya Namaha`, feed 3-5 Brahmins</p>
                  <p className="rd-small"><strong>Why it works:</strong> Directly communicates with ancestors and fulfills incomplete desires</p>
                  <p className="rd-small mt-2"> Continue monthly/annually for 1-3 years until dosha resolves</p>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 2: Donations */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Heart className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>Remedy #2: Donate in Ancestor's Name</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>What to donate:</strong> Food (rice, wheat, lentils), clothes, medical help, education to poor children</p>
                  <p className="rd-small"><strong>Cost:</strong> ₹500-5,000 per month</p>
                  <p className="rd-small"><strong>When:</strong> On Amavasya (new moon) days</p>
                  <p className="rd-small"><strong>Intention:</strong> "I donate this in the name of my ancestors"—give with genuine compassion</p>
                  <p className="rd-small"><strong>Why it works:</strong> Creates positive karma that cancels negative ancestral debt</p>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 3: Yellow Sapphire */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Sparkles className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>Remedy #3: Wear Yellow Sapphire (Pukhraj)</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>For whom:</strong> People with weak Jupiter in chart</p>
                  <p className="rd-small"><strong>Cost:</strong> ₹3,000-15,000</p>
                  <p className="rd-small"><strong>How to wear:</strong> Gold/yellow metal ring on index finger of right hand, Thursday</p>
                  <p className="rd-small"><strong>Mantra:</strong> `Om Gram Greem Graum Sah Guravay Namah` (108 times)</p>
                  <p className="rd-small"><strong>Why it works:</strong> Strengthens Jupiter, planet of dharma and ancestral duty</p>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 4: Aditya Hridayam */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Sparkles className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>Remedy #4: Chant Aditya Hridayam (Sun Prayer)</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>For whom:</strong> Those with weak Sun in chart</p>
                  <p className="rd-small"><strong>What to chant:</strong> Aditya Hridayam (12-line hymn to Sun God)</p>
                  <p className="rd-small"><strong>When:</strong> Every morning facing East at sunrise</p>
                  <p className="rd-small"><strong>Duration:</strong> 40 days minimum, ideally 120 days</p>
                  <p className="rd-small"><strong>Cost:</strong> FREE</p>
                  <p className="rd-small"><strong>Why it works:</strong> Sun represents father/ancestors/dharma. Strengthens ancestral line and restores paternal blessings</p>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 5: Pilgrimage */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Target className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>Remedy #5: Pilgrimage to Sacred Sites</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>Recommended:</strong> Gaya (Bodh Gaya) - most powerful, Varanasi, Kurukshetra, Rishikesh</p>
                  <p className="rd-small"><strong>Cost:</strong> ₹10,000-50,000 (travel + accommodation + rituals)</p>
                  <p className="rd-small"><strong>Duration:</strong> 3-7 days</p>
                  <p className="rd-small"><strong>Ritual:</strong> Perform Pind Daan (offering rice balls) for ancestors at sacred sites</p>
                  <p className="rd-small"><strong>Why it works:</strong> These sites have concentrated spiritual energy for ancestral liberation</p>
                </div>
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
            <CheckCircle className="w-5 h-5" />
          </span>
          Heal Your Family Line
        </h2>

        <div className="rd-card mb-6">
          <h3>The Liberating Truth About Pitra Dosha:</h3>
          <p>
            Your family's repeating problems are <strong>not random misfortune. They're
            ancestral karma asking for resolution.</strong>
          </p>
          <p>
            And unlike most karmic debts that take lifetimes to resolve, <strong>Pitra Dosha
            can be resolved in 1-3 years through conscious remedies.</strong>
          </p>
          <div className="rd-card">
            <h4>This means:</h4>
            <FeatureList
              items={[
                'You can stop the cycle TODAY',
                'Your children won\'t inherit the same problems',
                'Your family line can heal and prosper',
                'Generations of struggle can end with YOU',
              ]}
              variant="check"
            />
          </div>
        </div>

        <div className="rd-card mb-6">
          <p>
            <strong>The question isn't "Can I escape ancestral karma?"</strong>
          </p>
          <p>
            The question is "Will I be the generation that finally resolves it?"
          </p>
          <p>
            When you perform Shradh, donate in ancestor's name, chant for ancestors, and honor their memory—you're not
            doing it for them. <strong>You're doing it for yourself and your descendants.</strong>
          </p>
        </div>

        <p>
          Your family's suffering doesn't have to continue. Break the cycle. Heal your ancestors. Free your descendants.
        </p>

        <p className="text-center">
          <span>The power to change your family line starts with you.</span>
        </p>
      </section>

      {/* Related Tools */}
      <div className="grid md:grid-cols-2 gap-4 mt-8">
        <RelatedToolCard
          title="Kundli Generator"
          description="See your 9th house (ancestral house) and Jupiter placement to understand Pitra Dosha"
          icon={<Calculator className="w-6 h-6" />}
          href="/tools/kundli" />
        <RelatedToolCard
          title="Sade Sati Calculator"
          description="Saturn may test your ancestral karma resolution during its 7.5-year cycle"
          icon={<Shield className="w-6 h-6" />}
          href="/tools/sade-sati" />
        <RelatedToolCard
          title="Lagna Calculator"
          description="Understand how ancestral patterns affect your personality and approach to life"
          icon={<Target className="w-6 h-6" />}
          href="/tools/lagna" />
        <RelatedToolCard
          title="Mahadasha Calculator"
          description="Check if Jupiter Dasha is activating ancestral issues in your life timeline"
          icon={<TrendingUp className="w-6 h-6" />}
          href="/tools/mahadasha" />
      </div>

      <div className="rd-card rd-card--dark my-10 text-center">
        <p className="rd-eye">Calm Ancestral Reading</p>
        <h3>Check Pitra Dosha &amp; Shradh Remedies</h3>
        <p className="rd-small max-w-xl mx-auto">Review primary and secondary classical chart indicators clearly framed with constructive remembrance practices.</p>
        <Link href="/tools/pitra-dosha" className="rd-btn">
          Open Free Pitra Dosha Checker →
        </Link>
      </div>
    </div>
  );
}
