import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import { Calculator, Heart, Users, AlertTriangle, Shield, Star, Target, Gem, Sparkles, CheckCircle, XCircle } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
  ComparisonTable,
} from '../blog-content';

interface ManglikPostProps {
  locale: string;
}

export default function ManglikPost({ locale }: ManglikPostProps) {
  return (
    <div className="space-y-8">
      {/* Opening Warning Box */}
      <HighlightBox type="warning">
        <h4>The Brutal Truth About Manglik Dosha</h4>
        <p className="rd-small">
          Much of what you may have heard is fear, not tradition. Manglik Dosha is one point read in a chart, and the classical texts list many exceptions to it.
          It doesn't mean you're cursed, can't marry, or will cause spouse death. It means you need awareness,
          communication, and compatibility. Thousands of Mangliks have happy marriages. Let's separate fact from fear.
        </p>
      </HighlightBox>

      <StatsCard
        stats={[
          { label: 'Counted From Lagna', value: 'About half of charts' },
          { label: 'Manglik Houses', value: '1, 2, 4, 7, 8, 12' },
          { label: 'Checked From', value: 'Lagna, Moon, Venus' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      {/* Section 1: What Is Manglik Dosha */}
      <section id="what-is-manglik">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <AlertTriangle className="w-5 h-5" />
          </span>
          What Is Manglik Dosha?
        </h2>

        <p>
          <strong>Manglik Dosha (or Mangal Dosha)</strong> is an astrological "affliction" caused by <Link href="/tools/kundli">Mars being placed in specific houses</Link> in your birth chart. Mars represents courage, passion, conflict, energy, and aggression—the planet of the warrior, bold and direct, sometimes explosive.
        </p>

        <p>
          When Mars is placed in certain houses (1st, 4th, 7th, 8th, 12th), it creates what's called "Manglik Dosha." Think of Mars as a soldier: well-placed Mars is a disciplined protector bringing courage and strength; afflicted Mars (Manglik) is a soldier with anger management issues, bringing conflict to the home.
        </p>


        {/* Mars Houses Impact Table */}
        <div className="rd-card">
          <h3 className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Why These 5 Houses Create Manglik Dosha
          </h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>House</th>
                  <th>Governs</th>
                  <th>Mars Effect</th>
                  <th>Marriage Impact</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1st (Lagna)</td>
                  <td>Self, personality, approach</td>
                  <td>Aggressive personality</td>
                  <td>Dominant, impatient partner</td>
                </tr>
                <tr>
                  <td>4th House</td>
                  <td>Home, mother, comfort, peace</td>
                  <td>Conflict at home</td>
                  <td>Home life turbulent</td>
                </tr>
                <tr>
                  <td>7th House</td>
                  <td>Marriage, partnerships</td>
                  <td>Marital conflict</td>
                  <td>STRONGEST MANGLIK</td>
                </tr>
                <tr>
                  <td>8th House</td>
                  <td>Longevity, intimacy, secrets</td>
                  <td>Hidden aggression</td>
                  <td>Intimacy struggles, secrecy</td>
                </tr>
                <tr>
                  <td>12th House</td>
                  <td>Losses, isolation, expenses</td>
                  <td>Expenses, arguments</td>
                  <td>Marriage expenses, isolation</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
          <p className="rd-small mt-3">
            Mars in the 7th house creates the most intense Manglik Dosha as it directly impacts marriage
          </p>
        </div>

        <HighlightBox type="note">
          <p className="rd-small">
            <strong>Reality Check:</strong> "Log kehte hain 'Manglik hai toh shadi nahi hogi.'
            Yeh pure galat hai! Manglik dosha matlab Mars ek alag tarike se placed hai. Married Mangliks hazaaron log hain
            jo bilkul khush hain. Dosha scary lagta hai, par real mein yeh sirf ek warning sign hai."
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
          How to Check If You Have Manglik Dosha
        </h2>

        <p>
          The only way to know for sure is to check your actual birth chart. You need your exact birth date, time, and location—precision matters just like <Link href="/tools/lagna">Lagna calculation</Link>.
        </p>

        {/* Step-by-step checking process */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                1
              </div>
              <div className="flex-1">
                <h3>Generate Birth Chart</h3>
                <p className="rd-small">
                  Use our <Link href="/tools/kundli">Kundli Calculator</Link> to generate your complete birth chart with all planetary positions.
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
                <h3>Locate Mars Position</h3>
                <p className="rd-small">
                  Find where Mars is placed: Which zodiac sign? Which house? Is Mars strong or weak in that position?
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
                <h3>Check Unfavorable Houses</h3>
                <p className="rd-small">
                  Mars in <strong>1st, 4th, 7th, 8th, or 12th house</strong> → Manglik Dosha present.
                  Mars in <strong>2nd, 3rd, 5th, 6th, 9th, 10th, 11th</strong> → No Manglik Dosha.
                </p>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                4
              </div>
              <div className="flex-1">
                <h3>Verify Strength Level</h3>
                <p className="rd-small">
                  Not all Manglik Doshas are equal. Strong Mars (Leo) = Strong dosha. Weak Mars (Libra) = Moderate dosha. Use our <Link href="/tools/manglik">Manglik Calculator</Link> for instant analysis.
                </p>
              </div>
            </div>
          </div>
        </div>

        <RelatedToolCard
          title="Manglik Dosha Calculator"
          description="Get instant Manglik analysis: Yes/No status, strength level, house placement, and personalized marriage guidance"
          icon={<Calculator className="w-6 h-6" />}
          href="/tools/manglik" />
      </section>

      <SectionDivider />

      {/* Section 3: Mars Placement Details */}
      <section id="mars-placement">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Target className="w-5 h-5" />
          </span>
          Mars Placement: Where Manglik Becomes Active
        </h2>

        <p>
          Here's the complete breakdown of Mars in each Manglik house and its specific implications for your marriage.
        </p>

        {/* Individual Mars placement cards */}
        <div className="space-y-4 mb-6">
          {/* Mars in 1st House */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <span>1</span>
              </div>
              <div className="flex-1">
                <h3>Mars in 1st House (Lagna)</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>Manglik Status:</strong> YES (Dosha present)</p>
                  <p className="rd-small"><strong>Effect:</strong> Aggressive, impatient, dominant personality</p>
                  <p className="rd-small"><strong>Challenge:</strong> Partner may feel overwhelmed by your intensity</p>
                  <p className="rd-small"><strong>Positive:</strong> Natural protector and initiator</p>
                  <p className="rd-small"><strong>Marriage Outlook:</strong> Works well with equally strong partner (Fire signs)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mars in 4th House */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <span>4</span>
              </div>
              <div className="flex-1">
                <h3>Mars in 4th House</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>Manglik Status:</strong> YES (Dosha present)</p>
                  <p className="rd-small"><strong>Effect:</strong> Conflict at home, disagreements about family/property</p>
                  <p className="rd-small"><strong>Challenge:</strong> Home feels like battleground rather than sanctuary</p>
                  <p className="rd-small"><strong>Positive:</strong> You fight for family welfare</p>
                  <p className="rd-small"><strong>Marriage Outlook:</strong> Needs calm, diplomatic partner to balance home energy</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mars in 7th House - STRONGEST */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <span>7</span>
              </div>
              <div className="flex-1">
                <h3 className="flex items-center gap-2">
                  Mars in 7th House
                  <span className="rd-chip">STRONGEST MANGLIK</span>
                </h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>Manglik Status:</strong> YES - MAXIMUM INTENSITY</p>
                  <p className="rd-small"><strong>Effect:</strong> Direct marital conflict, passion turns to arguments</p>
                  <p className="rd-small"><strong>Challenge:</strong> Highest rate of marriage discord if incompatible</p>
                  <p className="rd-small"><strong>Positive:</strong> Intense passion, strong physical connection</p>
                  <p className="rd-small"><strong>Marriage Outlook:</strong> Requires VERY compatible partner; strongly consider dual-Manglik marriage</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mars in 8th House */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <span>8</span>
              </div>
              <div className="flex-1">
                <h3>Mars in 8th House</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>Manglik Status:</strong> YES (Dosha present)</p>
                  <p className="rd-small"><strong>Effect:</strong> Hidden conflicts, secrecy, intimacy issues</p>
                  <p className="rd-small"><strong>Challenge:</strong> Partner feels you're emotionally unavailable or secretive</p>
                  <p className="rd-small"><strong>Positive:</strong> Deep, transformative relationships possible</p>
                  <p className="rd-small"><strong>Marriage Outlook:</strong> Needs trust-building and transparency in partnership</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mars in 12th House */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <span>12</span>
              </div>
              <div className="flex-1">
                <h3>Mars in 12th House</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>Manglik Status:</strong> YES (Dosha present)</p>
                  <p className="rd-small"><strong>Effect:</strong> Expenses, losses, feeling distant from partner</p>
                  <p className="rd-small"><strong>Challenge:</strong> Financial strain, emotional distance in marriage</p>
                  <p className="rd-small"><strong>Positive:</strong> Spiritual depth, sacrifice for others</p>
                  <p className="rd-small"><strong>Marriage Outlook:</strong> Works if partner shares spiritual values</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <HighlightBox type="tip">
          <p className="rd-small">
            <strong>Safe Houses:</strong> Mars in 2nd, 3rd, 5th, 6th, 9th, 10th, or 11th house =
            NO Manglik Dosha. In these positions, Mars actually HELPS! For example, Mars in 3rd house gives excellent
            communication skills, and Mars in 6th house provides ability to overcome obstacles.
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 4: Myths vs Reality */}
      <section id="myths-vs-reality">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <AlertTriangle className="w-5 h-5" />
          </span>
          Myths vs Reality: Debunking Manglik Fear
        </h2>

        <p>
          Let's separate fiction from fact and end the unnecessary panic around Manglik Dosha.
        </p>


        {/* Myths cards */}
        <div className="space-y-4 mb-6">
          {/* Myth 1 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <XCircle className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3>Myth #1: "Mangliks can never marry"</h3>
                <div className="rd-card">
                  <p className="rd-small"><strong>Reality:</strong> FALSE. Thousands of Mangliks are happily married.</p>
                  <p className="rd-small">
                    Counted from the Lagna alone, about half of all charts have it. If none could marry, the world wouldn't exist.
                    This is the most damaging myth spread by fear-mongering.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Myth 2 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3>Myth #2: "Manglik must marry only another Manglik"</h3>
                <div className="rd-card">
                  <p className="rd-small"><strong>Reality:</strong> PARTIALLY TRUE, but not absolute.</p>
                  <p className="rd-small">
                    Manglik CAN marry non-Manglik successfully if Venus/Moon compatibility is strong, both have emotional maturity,
                    and communication is prioritized. Tradition prefers two Mangliks together, because the dosha is then taken as cancelled.
                    No one has measured which marriages last longer.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Myth 3 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <XCircle className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3>Myth #3: "Manglik brings death to spouse"</h3>
                <div className="rd-card">
                  <p className="rd-small"><strong>Reality:</strong> FALSE. Completely invented fear.</p>
                  <p className="rd-small">
                    Manglik Dosha causes conflict tendency, NOT death. No authentic Vedic text predicts spouse death from Manglik.
                    This myth was created by astrologers selling expensive remedies and superstition passed without verification.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Myth 4 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <XCircle className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3>Myth #4: "Manglik needs expensive rituals/remedies"</h3>
                <div className="rd-card">
                  <p className="rd-small"><strong>Reality:</strong> MISLEADING. Expensive rituals are unnecessary.</p>
                  <p className="rd-small">
                    Effective remedies are simple and affordable: Red Coral (₹500-1000), Hanuman Puja (free), marrying compatible
                    partner (FREE), conscious communication (FREE). Don't fall for ₹50,000+ rituals.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Myth 5 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3>Myth #5: "Manglik is a curse from past life"</h3>
                <div className="rd-card">
                  <p className="rd-small"><strong>Reality:</strong> SIMPLISTIC. Not a curse, just planetary influence.</p>
                  <p className="rd-small">
                    Your birth chart is your karmic setup. Manglik Dosha is a learning opportunity about control, passion, and
                    communication. It's not punishment—it's your chart saying "Work on this area for growth."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Marriage Impact & Compatibility */}
      <section id="marriage-impact">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Heart className="w-5 h-5" />
          </span>
          Marriage Impact & Compatibility
        </h2>

        <p>
          Here's the real, practical impact of Manglik Dosha on marriage—both Manglik+Non-Manglik and Manglik+Manglik combinations.
        </p>


        {/* Manglik + Non-Manglik */}
        <div className="rd-card mb-6">
          <h3 className="flex items-center gap-2">
            <Users className="w-6 h-6" />
            Manglik + Non-Manglik Marriage
          </h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Factor</th>
                  <th>Impact</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Conflict Level</td>
                  <td>Higher than average</td>
                  <td>Requires extra communication</td>
                </tr>
                <tr>
                  <td>Passion</td>
                  <td>Very high</td>
                  <td>Can be positive or explosive</td>
                </tr>
                <tr>
                  <td>Compatibility</td>
                  <td>Depends on other factors</td>
                  <td>Check the exceptions first</td>
                </tr>
                <tr>
                  <td>What Works</td>
                  <td>Mutual respect, patience</td>
                  <td>Both partners committed</td>
                </tr>
                <tr>
                  <td>Red Flags</td>
                  <td>Anger issues, dominance</td>
                  <td>Need pre-marriage counseling</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
          <div className="rd-card mt-4">
            <p className="rd-small"><strong>Success Formula:</strong></p>
            <FeatureList
              items={[
                'Strong Moon/Venus compatibility between charts',
                'Non-Manglik partner has strong, stable chart',
                'Both acknowledge Manglik tendency openly',
                'Both commit to conscious communication practice',
                'Pre-marriage counseling (even non-astrological)',
              ]}
              variant="check"
            />
          </div>
        </div>

        {/* Manglik + Manglik */}
        <div className="rd-card mb-6">
          <h3 className="flex items-center gap-2">
            <Heart className="w-6 h-6" />
            Manglik + Manglik Marriage (Dual-Manglik)
          </h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Factor</th>
                  <th>Impact</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Conflict Level</td>
                  <td>Both understand Mars energy</td>
                  <td>Natural balance</td>
                </tr>
                <tr>
                  <td>Passion</td>
                  <td>VERY high</td>
                  <td>Both handle intensity well</td>
                </tr>
                <tr>
                  <td>Compatibility</td>
                  <td>Excellent for Mars balance</td>
                  <td>Dosha taken as cancelled</td>
                </tr>
                <tr>
                  <td>What Works</td>
                  <td>Matched energy, no judgment</td>
                  <td>Both Mars-driven naturally</td>
                </tr>
                <tr>
                  <td>Challenge</td>
                  <td>Can become too fiery</td>
                  <td>Need calm family support</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
          <div className="rd-card mt-4">
            <p className="rd-small"><strong>Why Dual-Manglik Works So Well:</strong></p>
            <ul className="space-y-1">
              <li className="flex items-start gap-2">
                <Star className="w-4 h-4 mt-0.5" />
                <span>Both partners have Mars-driven personalities—neither feels judged</span>
              </li>
              <li className="flex items-start gap-2">
                <Star className="w-4 h-4 mt-0.5" />
                <span>They understand each other's aggression and intensity naturally</span>
              </li>
              <li className="flex items-start gap-2">
                <Star className="w-4 h-4 mt-0.5" />
                <span>Passion doesn't translate to conflict because both accept it</span>
              </li>
              <li className="flex items-start gap-2">
                <Star className="w-4 h-4 mt-0.5" />
                <span>Tradition takes the dosha as cancelled when both are Manglik</span>
              </li>
            </ul>
          </div>
        </div>

        <RelatedToolCard
          title="Marriage Matching Calculator"
          description="Check Nakshatra Milan (Guna Milan) compatibility with your partner—essential for Manglik marriages"
          icon={<Heart className="w-6 h-6" />}
          href="/tools/marriage-matching" />
      </section>

      <SectionDivider />

      {/* Section 6: Remedies */}
      <section id="remedies">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Shield className="w-5 h-5" />
          </span>
          Manglik Remedies That Actually Work
        </h2>

        <p>
          Not all remedies are equal. Here's what genuinely helps—from gemstones to conscious communication—ranked by effectiveness.
        </p>


        {/* Top 5 Remedies */}
        <div className="space-y-4 mb-6">
          {/* Remedy 1: Red Coral */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Gem className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>Remedy #1: Wear Red Coral (Moonga)</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>How it helps:</strong> Strengthens Mars, channels energy constructively</p>
                  <p className="rd-small"><strong>Cost:</strong> ₹500-5,000 (affordable)</p>
                  <p className="rd-small"><strong>How to wear:</strong> Copper/gold ring on right hand ring finger, Tuesday, with mantra "Om Kram Kreem Kraum Sah Bhaumaya Namah" (108 times)</p>
                  <p className="rd-small mt-2"> Consult astrologer before wearing—not suitable for everyone</p>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 2: Hanuman Puja */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Sparkles className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>Remedy #2: Perform Hanuman Puja (Tuesday)</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>How it helps:</strong> Hanuman is Mars-ruled deity; channels Mars into protection</p>
                  <p className="rd-small"><strong>Cost:</strong> FREE (any temple)</p>
                  <p className="rd-small"><strong>How to do:</strong> Visit Hanuman temple on Tuesday, light ghee lamp, offer flowers, chant Hanuman Chalisa (40 times)</p>
                  <p className="rd-small mt-2"> Best practice: Do weekly for 40 days for maximum effect</p>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 3: Compatible Partner - BEST */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Heart className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3 className="flex items-center gap-2">
                  Remedy #3: Marry a Compatible Partner
                  <span className="rd-chip">MOST EFFECTIVE</span>
                </h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>How it helps:</strong> Compatibility IS the remedy; shared chart patterns reduce conflict</p>
                  <p className="rd-small"><strong>Cost:</strong> FREE</p>
                  <p className="rd-small"><strong>What to check:</strong> Partner's Venus/Moon compatibility, <Link href="/tools/marriage-matching">Marriage Matching</Link>, 7th house compatibility</p>
                  <p className="rd-small mt-2"> This is the BEST remedy—better than any gemstone or ritual</p>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 4: Conscious Communication */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Users className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>Remedy #4: Conscious Communication in Marriage</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>How it helps:</strong> Mars = conflict tendency; awareness prevents manifestation</p>
                  <p className="rd-small"><strong>Cost:</strong> FREE</p>
                  <p className="rd-small"><strong>What to practice:</strong> Daily check-ins, express anger before it builds, listen without judgment, use "I feel" statements, weekly relationship reflection</p>
                  <p className="rd-small mt-2"> Awareness + communication fixes Manglik better than expensive rituals</p>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 5: Donations */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Sparkles className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3>Remedy #5: Donate Red Items on Tuesdays</h3>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>How it helps:</strong> Donation channels Mars energy toward charity/positive action</p>
                  <p className="rd-small"><strong>Cost:</strong> FREE to minimal</p>
                  <p className="rd-small"><strong>What to donate:</strong> Red cloth, red flowers, red lentils (masoor dal), turmeric</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <HighlightBox type="important">
          <p className="rd-small">
            <strong>The Truth:</strong> Don't fall for astrologers selling ₹50,000+ rituals.
            The most effective remedies are FREE: choosing a compatible partner and practicing conscious communication.
            These address the root cause better than any gemstone or expensive puja.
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
          Your Manglik Marriage Is Possible
        </h2>

        <div className="rd-card mb-6">
          <h3>Here's What We Know for Certain:</h3>
          <FeatureList
            items={[
              'Manglik Dosha is real—Mars in certain houses creates conflict tendency',
              "It's NOT a curse or death sentence for your marriage",
              'Thousands of Mangliks have happy, successful marriages',
              'Compatibility, communication, and awareness matter MORE than remedies',
              'When both are Manglik, tradition takes the dosha as cancelled',
              'Simple remedies (Red Coral, Hanuman Puja) help when combined with action',
            ]}
            variant="check"
          />
        </div>

        <div className="rd-card mb-6">
          <h3>What Actually Prevents Manglik Marriage Problems:</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="rd-card">
              <p className="rd-small"> Choosing compatible partner</p>
              <p className="rd-small">Check Venus/Moon compatibility and <Link href="/tools/marriage-matching">Marriage Matching</Link></p>
            </div>
            <div className="rd-card">
              <p className="rd-small"> Emotional maturity</p>
              <p className="rd-small">Both partners handle conflict consciously</p>
            </div>
            <div className="rd-card">
              <p className="rd-small"> Communication practice</p>
              <p className="rd-small">Daily check-ins, express feelings early</p>
            </div>
            <div className="rd-card">
              <p className="rd-small"> Mars awareness</p>
              <p className="rd-small">Understand your intensity tendency</p>
            </div>
          </div>
        </div>

        <p>
          Your Manglik Dosha doesn't predict your marriage's fate. <strong>Your choices do.</strong>
        </p>

        <p>
          Your Manglik Dosha is not your destiny—it's just information. Use it to understand yourself better, choose your
          partner consciously using <Link href="/tools/kundli">Kundli analysis</Link>,
          and commit to communication. That's the real remedy. <strong>Your marriage is possible.
          Go make it happen.</strong>
        </p>
      </section>

      {/* Related Tools */}
      <div className="grid md:grid-cols-2 gap-4 mt-8">
        <RelatedToolCard
          title="Kundli Generator"
          description="See Mars position in your complete birth chart and understand all planetary influences"
          icon={<Calculator className="w-6 h-6" />}
          href="/tools/kundli" />
        <RelatedToolCard
          title="Marriage Matching"
          description="Check Nakshatra Milan (Guna Milan) compatibility with your partner"
          icon={<Heart className="w-6 h-6" />}
          href="/tools/marriage-matching" />
        <RelatedToolCard
          title="Lagna Calculator"
          description="Understand how your ascendant influences relationship dynamics"
          icon={<Target className="w-6 h-6" />}
          href="/tools/lagna" />
        <RelatedToolCard
          title="Mahadasha Calculator"
          description="Check your current life period—affects marriage timing significantly"
          icon={<Star className="w-6 h-6" />}
          href="/tools/mahadasha" />
      </div>

      <div className="rd-card rd-card--dark my-10 text-center">
        <p className="rd-eye">3-Reference Kuja Dosha Check</p>
        <h3>Check Manglik Dosha &amp; Classical Cancellations</h3>
        <p className="rd-small max-w-xl mx-auto">Test Mars from Lagna, Moon, and Venus side-by-side and review all classical cancellation and softening conditions.</p>
        <Link href="/tools/manglik" className="rd-btn">
          Open Free Manglik Checker →
        </Link>
      </div>
    </div>
  );
}
