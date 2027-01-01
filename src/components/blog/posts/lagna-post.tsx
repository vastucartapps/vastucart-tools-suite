import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import { Calculator, Eye, Users, Sun, Moon, Star, Sparkles, Shield, TrendingUp, Target, Compass, Gem, Zap } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
  ComparisonTable,
} from '../blog-content';

interface LagnaPostProps {
  locale: string;
}

export default function LagnaPost({ locale }: LagnaPostProps) {
  return (
    <div className="space-y-8">
      {/* Introduction */}
      <div>
        <p>
          You meet someone for the first time, and within seconds, you form an impression.
          That's <strong>Lagna</strong>—not the full picture of who you are, but how the world perceives you in that first moment.
        </p>

        <p>
          Your <strong>Lagna (Ascendant or Rising Sign)</strong> is the zodiac sign that was rising on the eastern horizon at the exact moment you were born.
          It's like the <strong>opening scene of a movie</strong>—it sets the tone, establishes the mood, and shapes how audiences (people in your life) interpret everything that follows.
        </p>

        <HighlightBox type="warning">
          <h4 className="flex items-center gap-2">
            <Eye className="w-5 h-5" />
            Critical Insight
          </h4>
          <p>
            Your Lagna is NOT your real personality. It's your <strong>public persona</strong>—how you present yourself, how strangers see you, and how you unconsciously approach life's challenges.
          </p>
        </HighlightBox>

        <p>
          Many people think they understand themselves by their Sun sign or Moon sign alone. But without understanding their <strong>Lagna</strong>, they miss the crucial "first layer" that governs:
        </p>

        <FeatureList
          variant="check"
          items={[
            'Your physical appearance and body language',
            'How others perceive your confidence, energy, and approach',
            'The natural instincts you fall back on when under pressure',
            'Your approach to new situations and challenges',
          ]}
        />
      </div>

      <StatsCard
        stats={[
          { label: 'Changes Every', value: '2 Hours' },
          { label: 'Changes Sign', value: 'About every 2 hours' },
          { label: 'Houses', value: '12' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      <SectionDivider />

      {/* Section 1: What Is Lagna */}
      <section id="what-is-lagna">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Eye className="w-5 h-5" />
          </span>
          What Is Lagna (Ascendant)?
        </h2>

        <div className="mb-6">
          <p>
            Your <strong>Lagna (Ascendant/Rising Sign)</strong> is the zodiac sign that was on the <strong>eastern horizon at your exact birth time</strong>.
          </p>

          <p>
            Think of your birth chart as a wheel with 12 houses. The <strong>1st house</strong> (Lagna house) is where your chart begins, and it represents your approach to life, first impression, physical appearance, and how you naturally show up in the world.
          </p>
        </div>

        <div className="rd-card mb-6">
          <h3>
            Why Lagna Matters Most in Vedic Astrology
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="rd-seal">
                <Target className="w-4 h-4" />
              </div>
              <div>
                <p>It's Your Chart's Foundation</p>
                <p className="rd-small">Your entire birth chart is read FROM your Lagna. Every house, planet, and aspect is measured relative to it.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rd-seal">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <p>It Governs First Impressions</p>
                <p className="rd-small">In the first meeting, people see your Lagna, not your Moon or Sun sign.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rd-seal">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <p>It Shapes Your Instinctive Response</p>
                <p className="rd-small">When you're in danger or sudden situation, your Lagna takes over—not your Moon sign.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rd-seal">
                <Eye className="w-4 h-4" />
              </div>
              <div>
                <p>It Determines Physical Traits</p>
                <p className="rd-small">Height, build, facial features, and energy are governed by your Lagna.</p>
              </div>
            </div>
          </div>
        </div>

        <HighlightBox type="note">
          <h4>Lagna is the "Mask" You Wear</h4>
          <p>Your birth chart tells three levels of truth:</p>
          <ul className="space-y-1 mb-0">
            <li><strong>Lagna (Ascendant):</strong> Your public persona, how others see you</li>
            <li><strong>Moon Sign (Rashi):</strong> Your inner emotional world, your true feelings</li>
            <li><strong>Sun Sign:</strong> Your core identity, your life purpose</li>
          </ul>
          <p className="mt-3">
            Most people only know their Sun sign and feel confused when it doesn't match their actual behavior. The answer is your <strong>Lagna</strong>.
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 2: How to Calculate */}
      <section id="how-to-calculate">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Calculator className="w-5 h-5" />
          </span>
          How to Calculate Your Lagna
        </h2>

        <div className="mb-6">
          <p>
            Lagna calculation requires <strong>three critical pieces of information</strong>—and accuracy is non-negotiable.
          </p>
        </div>

        <div className="rd-card mb-6">
          <h3>What You Need</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="rd-card">
              <div className="text-center mb-2">
                <div>Exact Birth Date</div>
              </div>
              <p className="rd-small text-center">Day, Month, Year</p>
            </div>
            <div className="rd-card">
              <div className="text-center mb-2">
                <div>Exact Birth Time</div>
              </div>
              <p className="rd-small text-center">Hour, minute, seconds</p>
            </div>
            <div className="rd-card">
              <div className="text-center mb-2">
                <div>Exact Birth Place</div>
              </div>
              <p className="rd-small text-center">City, latitude & longitude</p>
            </div>
          </div>
        </div>

        <HighlightBox type="warning">
          <h4> Why So Precise?</h4>
          <ul className="space-y-1 mb-0">
            <li>The Lagna <strong>changes every 2 hours approximately</strong></li>
            <li>A <strong>10-minute error</strong> in birth time can shift your Lagna by 5 degrees</li>
            <li>In rare cases (near zodiac boundaries), 10 minutes can shift the entire Lagna sign</li>
          </ul>
        </HighlightBox>

        <div className="rd-card rd-card--dark text-center my-8">
          <h3>Calculate Your Lagna (Rising Sign)</h3>
          <p className="max-w-2xl mx-auto">
            Discover how the world sees you with our free Lagna calculator
          </p>
          <Link
            href="/tools/lagna"
            className="rd-btn">
            Calculate Your Lagna Now
          </Link>
        </div>

        <div className="rd-card mb-6">
          <h3>What Happens Inside the Calculator</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="rd-seal rd-seal--s">
                1
              </div>
              <p className="rd-small">Your birth date, time, and location are input</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="rd-seal rd-seal--s">
                2
              </div>
              <p className="rd-small">The algorithm calculates the exact <strong>sidereal time</strong> at your birth</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="rd-seal rd-seal--s">
                3
              </div>
              <p className="rd-small">It determines which zodiac sign was on the <strong>eastern horizon</strong></p>
            </div>
            <div className="flex items-start gap-3">
              <div className="rd-seal rd-seal--s">
                4
              </div>
              <p className="rd-small">It returns your Lagna sign and <strong>Lagna degree</strong></p>
            </div>
          </div>
        </div>

        <HighlightBox type="tip">
          <h4> Pro Tip: Cross-Check With Your Kundli</h4>
          <p>For best accuracy, generate your full <Link href="/tools/kundli">Kundli (birth chart)</Link> to see:</p>
          <ul className="space-y-1 mb-0">
            <li>Exact Lagna degree (e.g., Leo 12°45')</li>
            <li>Which planet rules your Lagna (Lagna Lord)</li>
            <li>House placements of all planets relative to your Lagna</li>
          </ul>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 3: 12 Lagnas */}
      <section id="12-lagnas">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          All 12 Lagnas: Personality Profiles
        </h2>

        <p>
          Here's how each Lagna naturally shows up in the world.
        </p>

        {/* Fire Lagnas */}
        <div className="rd-card mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="rd-seal rd-seal--l">
              <Zap className="w-6 h-6" />
            </div>
            <h3>Fire Lagnas</h3>
          </div>
          <div className="rd-card">
            <ReadingTable>
              <thead>
                <tr>
                  <th>Lagna</th>
                  <th>First Impression</th>
                  <th>Natural Approach</th>
                  <th>Life Challenge</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Aries</td>
                  <td>Bold, direct, pioneering</td>
                  <td>Acts first, thinks later</td>
                  <td>Impulsiveness can backfire</td>
                </tr>
                <tr>
                  <td>Leo</td>
                  <td>Confident, authoritative, magnetic</td>
                  <td>Leads naturally, seeks spotlight</td>
                  <td>Can be domineering</td>
                </tr>
                <tr>
                  <td>Sagittarius</td>
                  <td>Optimistic, adventurous, jovial</td>
                  <td>Explores widely, speaks freely</td>
                  <td>Can be reckless or blunt</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
          <p className="rd-small mt-3">
            Fire Lagnas appear energetic and direct. People see them as confident go-getters who don't wait for permission.
          </p>
        </div>

        {/* Earth Lagnas */}
        <div className="rd-card mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="rd-seal rd-seal--l">
              <Shield className="w-6 h-6" />
            </div>
            <h3>Earth Lagnas</h3>
          </div>
          <div className="rd-card">
            <ReadingTable>
              <thead>
                <tr>
                  <th>Lagna</th>
                  <th>First Impression</th>
                  <th>Natural Approach</th>
                  <th>Life Challenge</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Taurus</td>
                  <td>Calm, grounded, sensual</td>
                  <td>Steady, practical, patient</td>
                  <td>Can seem stubborn or slow</td>
                </tr>
                <tr>
                  <td>Virgo</td>
                  <td>Analytical, detail-oriented, helpful</td>
                  <td>Fixes problems, improves systems</td>
                  <td>Can be critical or anxious</td>
                </tr>
                <tr>
                  <td>Capricorn</td>
                  <td>Reserved, professional, serious</td>
                  <td>Works methodically toward goals</td>
                  <td>Can seem cold or unfeeling</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
          <p className="rd-small mt-3">
            Earth Lagnas appear reliable and competent. People see them as responsible and dependable.
          </p>
        </div>

        {/* Air Lagnas */}
        <div className="rd-card mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="rd-seal rd-seal--l">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3>Air Lagnas</h3>
          </div>
          <div className="rd-card">
            <ReadingTable>
              <thead>
                <tr>
                  <th>Lagna</th>
                  <th>First Impression</th>
                  <th>Natural Approach</th>
                  <th>Life Challenge</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Gemini</td>
                  <td>Chatty, curious, youthful</td>
                  <td>Communicates, learns, explores</td>
                  <td>Can be scattered or superficial</td>
                </tr>
                <tr>
                  <td>Libra</td>
                  <td>Charming, balanced, diplomatic</td>
                  <td>Seeks harmony, weighs options</td>
                  <td>Can be indecisive or people-pleasing</td>
                </tr>
                <tr>
                  <td>Aquarius</td>
                  <td>Unique, intellectual, progressive</td>
                  <td>Questions norms, innovates</td>
                  <td>Can be detached or stubborn</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
          <p className="rd-small mt-3">
            Air Lagnas appear social and communicative. People see them as friendly and adaptable.
          </p>
        </div>

        {/* Water Lagnas */}
        <div className="rd-card mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="rd-seal rd-seal--l">
              <Moon className="w-6 h-6" />
            </div>
            <h3>Water Lagnas</h3>
          </div>
          <div className="rd-card">
            <ReadingTable>
              <thead>
                <tr>
                  <th>Lagna</th>
                  <th>First Impression</th>
                  <th>Natural Approach</th>
                  <th>Life Challenge</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Cancer</td>
                  <td>Sensitive, nurturing, protective</td>
                  <td>Cares deeply, protects family</td>
                  <td>Can be overly emotional or clingy</td>
                </tr>
                <tr>
                  <td>Scorpio</td>
                  <td>Intense, mysterious, powerful</td>
                  <td>Digs deep, transforms</td>
                  <td>Can be secretive or vengeful</td>
                </tr>
                <tr>
                  <td>Pisces</td>
                  <td>Dreamy, artistic, spiritual</td>
                  <td>Flows with intuition, imagines</td>
                  <td>Can be escapist or unrealistic</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
          <p className="rd-small mt-3">
            Water Lagnas appear intuitive and emotional. People see them as sensitive and creative.
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* Section 4: Lagna vs Sun vs Moon */}
      <section id="lagna-vs-others">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Compass className="w-5 h-5" />
          </span>
          Lagna vs Sun Sign vs Moon Sign
        </h2>

        <p>
          To fully understand yourself, you need all three layers.
        </p>

        <div className="rd-card mb-6">
          <h3>The Trinity of Self-Understanding</h3>
          <div className="rd-card">
            <ComparisonTable
              headers={['Aspect', 'Lagna', 'Moon Sign', 'Sun Sign']}
              rows={[
                ['What It Means', 'How others see you', 'Your inner emotional world', 'Your core identity & life purpose'],
                ['Layer', 'Outer mask, first impression', 'Inner truth, private self', 'Deep identity, soul\'s path'],
                ['Changes Every', '2 hours', '2–3 days', '30 days'],
                ['In Daily Life', '"How I appear"', '"How I truly feel"', '"Who I\'m becoming"'],
                ['Under Pressure', 'This takes over first', 'This explains your reaction', 'This guides long-term choice'],
                ['In Relationships', 'First attraction', 'Emotional compatibility', 'Life purpose alignment'],
              ]}
            />
          </div>
        </div>

        <div className="rd-card mb-6">
          <h3>Real-Life Example: The Three Layers</h3>
          <div className="rd-card">
            <p className="rd-small">
              <strong>Scenario:</strong> A person meets someone they're attracted to.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="rd-seal">
                  L
                </div>
                <div>
                  <p className="rd-small">Lagna (Libra)</p>
                  <p className="rd-small">Makes them appear charming and diplomatic, so the attraction happens easily.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rd-seal">
                  M
                </div>
                <div>
                  <p className="rd-small">Moon Sign (Scorpio)</p>
                  <p className="rd-small">They actually feel intensely and want deep loyalty.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rd-seal">
                  S
                </div>
                <div>
                  <p className="rd-small">Sun Sign (Capricorn)</p>
                  <p className="rd-small">They're looking for a serious, long-term partner to build a life with.</p>
                </div>
              </div>
            </div>
            <p className="rd-small mt-4">
              This is NOT inconsistency—it's layers of personality revealing themselves over time.
            </p>
          </div>
        </div>

        <HighlightBox type="tip">
          <h4>Why You Need All Three</h4>
          <ul className="space-y-1 mb-0">
            <li><strong>Lagna alone:</strong> You seem like one person but confuse people when your true nature emerges.</li>
            <li><strong>Lagna + Moon:</strong> You understand yourself better but still miss your life direction.</li>
            <li><strong>Lagna + Moon + Sun:</strong> You finally see the complete picture.</li>
          </ul>
        </HighlightBox>

        <div className="text-center my-6">
          <p className="rd-small">Calculate your complete personality trinity:</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/tools/lagna"
              className="rd-btn">
              Lagna Calculator
            </Link>
            <Link
              href="/tools/moon-sign"
              className="rd-btn">
              Moon Sign Calculator
            </Link>
            <Link
              href="/tools/kundli"
              className="rd-btn">
              Complete Kundli
            </Link>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Lagna Impact */}
      <section id="lagna-impact">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Users className="w-5 h-5" />
          </span>
          Lagna's Impact on Relationships & First Impressions
        </h2>

        <p>
          Your Lagna governs the first 3–6 months of any new relationship (friendship, romance, or professional).
        </p>

        <div className="rd-card mb-6">
          <h3>First Impressions Are Lagna-Governed</h3>
          <p className="rd-small">When you meet someone new:</p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rd-card">
              <p className="rd-small">Aries Lagna</p>
              <p className="rd-small">"They seem bold and action-oriented."</p>
            </div>
            <div className="rd-card">
              <p className="rd-small">Libra Lagna</p>
              <p className="rd-small">"They're charming and easy to talk to."</p>
            </div>
            <div className="rd-card">
              <p className="rd-small">Capricorn Lagna</p>
              <p className="rd-small">"They seem serious and ambitious."</p>
            </div>
            <div className="rd-card">
              <p className="rd-small">Pisces Lagna</p>
              <p className="rd-small">"They're dreamy and spiritual."</p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 6: Lagna Lord */}
      <section id="lagna-lord">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Target className="w-5 h-5" />
          </span>
          Lagna Lord: Your Life Ruler
        </h2>

        <p>
          Your <strong>Lagna Lord</strong> is the planet that rules your Lagna sign. The strength of your Lagna Lord determines how effectively you present yourself to the world.
        </p>

        <div className="rd-card mb-6">
          <h3>Lagna Lord by Sign</h3>
          <div className="rd-card">
            <ReadingTable>
              <thead>
                <tr>
                  <th>Lagna</th>
                  <th>Ruling Planet (Lagna Lord)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Aries / Scorpio</td>
                  <td>Mars</td>
                </tr>
                <tr>
                  <td>Taurus / Libra</td>
                  <td>Venus</td>
                </tr>
                <tr>
                  <td>Gemini / Virgo</td>
                  <td>Mercury</td>
                </tr>
                <tr>
                  <td>Cancer</td>
                  <td>Moon</td>
                </tr>
                <tr>
                  <td>Leo</td>
                  <td>Sun</td>
                </tr>
                <tr>
                  <td>Sagittarius / Pisces</td>
                  <td>Jupiter</td>
                </tr>
                <tr>
                  <td>Capricorn / Aquarius</td>
                  <td>Saturn</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
        </div>

        <HighlightBox type="note">
          <h4>Lagna Lord Strength</h4>
          <p className="rd-small">If your Lagna Lord is:</p>
          <ul className="space-y-1 mb-0">
            <li><strong>Strong (well-placed, benefic):</strong> You appear confident, capable, and reliable.</li>
            <li><strong>Weak (debilitated, afflicted):</strong> You may seem unsure, hesitant, or lack natural charisma.</li>
          </ul>
          <p className="rd-small mt-3">
            Remedy: Strengthen your Lagna Lord through gemstones, mantras, and rituals specific to that planet.
          </p>
        </HighlightBox>

        {/* Gemstones by Lagna Lord */}
        <div className="rd-card mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="rd-seal rd-seal--l">
              <Gem className="w-6 h-6" />
            </div>
            <h3>Gemstones by Lagna Lord</h3>
          </div>
          <div className="rd-card mb-4">
            <ReadingTable>
              <thead>
                <tr>
                  <th>Lagna</th>
                  <th>Lagna Lord</th>
                  <th>Gemstone</th>
                  <th>Metal</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Aries / Scorpio</td>
                  <td>Mars</td>
                  <td>Red Coral (Moonga)</td>
                  <td>Copper</td>
                </tr>
                <tr>
                  <td>Taurus / Libra</td>
                  <td>Venus</td>
                  <td>Diamond (Heera)</td>
                  <td>Platinum</td>
                </tr>
                <tr>
                  <td>Gemini / Virgo</td>
                  <td>Mercury</td>
                  <td>Emerald (Panna)</td>
                  <td>Gold</td>
                </tr>
                <tr>
                  <td>Cancer</td>
                  <td>Moon</td>
                  <td>Pearl (Moti)</td>
                  <td>Silver</td>
                </tr>
                <tr>
                  <td>Leo</td>
                  <td>Sun</td>
                  <td>Ruby (Manik)</td>
                  <td>Gold</td>
                </tr>
                <tr>
                  <td>Sagittarius / Pisces</td>
                  <td>Jupiter</td>
                  <td>Yellow Sapphire (Pukhraj)</td>
                  <td>Gold</td>
                </tr>
                <tr>
                  <td>Capricorn / Aquarius</td>
                  <td>Saturn</td>
                  <td>Blue Sapphire (Neelam)</td>
                  <td>Silver</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
          <HighlightBox type="warning">
            <p className="rd-small">
               <strong>Important:</strong> Wear gemstones only after consulting a qualified astrologer. Improper gemstone selection can cause adverse effects. Use our <Link href="/tools/gemstone-recommender">Gemstone Recommender</Link> for guidance.
            </p>
          </HighlightBox>
        </div>

        {/* Mantras */}
        <div className="rd-card mb-6">
          <h3>Mantras to Strengthen Your Lagna Lord</h3>
          <p className="rd-small">Chant 108 times daily on the day ruled by your Lagna Lord's planet:</p>
          <div className="space-y-2">
            <div className="rd-card">
              <p className="rd-small">Aries / Scorpio (Mars):</p>
              <p className="rd-small">Om Kram Kreem Kraum Sah Bhaumaya Namah</p>
            </div>
            <div className="rd-card">
              <p className="rd-small">Taurus / Libra (Venus):</p>
              <p className="rd-small">Om Shum Shuklaya Namah</p>
            </div>
            <div className="rd-card">
              <p className="rd-small">Gemini / Virgo (Mercury):</p>
              <p className="rd-small">Om Bum Budhaya Namah</p>
            </div>
            <div className="rd-card">
              <p className="rd-small">Cancer (Moon):</p>
              <p className="rd-small">Om Shraam Shrim Shaum Sah Chandramase Namah</p>
            </div>
            <div className="rd-card">
              <p className="rd-small">Leo (Sun):</p>
              <p className="rd-small">Om Hram Hrim Hrum Sah Suryaya Namah</p>
            </div>
            <div className="rd-card">
              <p className="rd-small">Sagittarius / Pisces (Jupiter):</p>
              <p className="rd-small">Om Graam Greem Graum Sah Gurave Namah</p>
            </div>
            <div className="rd-card">
              <p className="rd-small">Capricorn / Aquarius (Saturn):</p>
              <p className="rd-small">Om Sham Shani Shanaischharaya Namah</p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Sparkles className="w-5 h-5" />
          </span>
          Master Your Public Self
        </h2>

        <div className="mb-6">
          <p>
            Your <strong>Lagna is your life's opening act.</strong>
          </p>

          <p>
            It's not the full story—it's the introduction that shapes how people experience the rest of your story. Whether you're naturally perceived as confident or hesitant, bold or cautious, warm or reserved—that's your Lagna at work.
          </p>

          <HighlightBox type="tip">
            <h4>The Power Lies in Awareness</h4>
            <FeatureList
              variant="star"
              items={[
                'Know your Lagna, and you understand why people react to you the way they do',
                'Strengthen your Lagna Lord, and you amplify your natural charisma and effectiveness',
                'Align your approach with your Lagna\'s strengths, and life flows with less friction',
              ]}
            />
            <p className="mt-4">
              Your Lagna isn't meant to limit you—it's meant to show you where your greatest power lies.
            </p>
          </HighlightBox>
        </div>

        <div className="rd-card rd-card--dark text-center my-8">
          <h3>Discover Your Rising Sign</h3>
          <p className="max-w-2xl mx-auto">
            Calculate your Lagna and unlock how the world truly sees you
          </p>
          <Link
            href="/tools/lagna"
            className="rd-btn">
            Calculate Your Lagna (Ascendant)
          </Link>
        </div>

        {/* Related Tools */}
        <div className="mt-8">
          <h3>Related Tools for Complete Understanding</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <RelatedToolCard
              title="Kundli Generator"
              description="See your full birth chart with all planets & houses"
              href="/tools/kundli"
              icon=""
            />
            <RelatedToolCard
              title="Moon Sign Calculator"
              description="Understand your inner emotional world"
              href="/tools/moon-sign"
              icon=""
            />
            <RelatedToolCard
              title="Nakshatra Calculator"
              description="Discover your birth star's deeper layer"
              href="/tools/nakshatra"
              icon=""
            />
            <RelatedToolCard
              title="Mahadasha Calculator"
              description="Know which planetary period you're in"
              href="/tools/mahadasha"
              icon=""
            />
          </div>
        </div>
      </section>

      <div className="rd-card rd-card--dark my-10 text-center">
        <p className="rd-eye">Free Ascendant Tool</p>
        <h3>Discover Your Exact Lagna (Ascendant) &amp; Chart</h3>
        <p className="rd-small max-w-xl mx-auto">Find your rising sign, exact degree, Sandhi cusp check, Lagna lord placement, career strengths &amp; lucky factors.</p>
        <Link href="/tools/lagna" className="rd-btn">
          Open Lagna Calculator →
        </Link>
      </div>
    </div>
  );
}
