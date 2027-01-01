import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import { Calculator, Check, Compass, Droplets, Gem, Gift, Heart, Lightbulb, Moon, Search, Shield, Sparkles, Star, Sun, Target, TrendingUp, Users } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
  ComparisonTable,
} from '../blog-content';

interface MoonSignPostProps {
  locale: string;
}

export default function MoonSignPost({ locale }: MoonSignPostProps) {
  return (
    <div className="space-y-8">
      {/* Introduction */}
      <p>
        Most people know their <strong>zodiac sign</strong>, but still feel like generic horoscopes never fully match them.
      </p>

      <p>
        Ever felt this mismatch? "Arre, I'm supposed to be fiery Aries, but I feel more emotional and sensitive in real life." The missing piece is your <strong>Moon Sign (Rashi)</strong>—not your Sun sign.
      </p>

      <HighlightBox type="important">
        <strong>Key Truth:</strong> Two people can share the same Sun sign and <Link href="/tools/lagna">Lagna</Link>, but if their Moon signs differ, their emotional world, relationships, and decision‑making style will be totally different.
      </HighlightBox>

      <InfoCard title="What You'll Discover" icon={<Sparkles className="w-5 h-5" />}>
        <FeatureList
          variant="check"
          items={[
            'Calculate your Moon sign in seconds',
            'Understand how your Rashi shapes your emotional nature',
            'Learn the 12 Moon signs with their core traits',
            'See how Moon sign differs from Sun sign, Lagna, and Nakshatra',
            'Use Moon sign for relationships, career, and daily decisions',
            'Apply simple remedies when your Moon is stressed',
          ]}
        />
      </InfoCard>

      <StatsCard
        stats={[
          { label: 'Moon Signs', value: '12' },
          { label: 'Changes Sign', value: 'About every 2¼ days' },
          { label: 'Based On', value: 'Vedic' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      <SectionDivider />

      {/* Section 1: What is Moon Sign */}
      <section id="what-is-moon-sign">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Moon className="w-5 h-5" />
          </span>
          What Is a Moon Sign (Rashi)?
        </h2>

        <p>
          Your <strong>Moon sign (Chandra Rashi)</strong> is the zodiac sign where the{' '}
          <a href="https://en.wikipedia.org/wiki/Moon" target="_blank" rel="nofollow noopener noreferrer">Moon</a>{' '}
          was placed at the exact time of your birth. In{' '}
          <a href="https://www.britannica.com/topic/astrology/Astrology-in-India" target="_blank" rel="nofollow noopener noreferrer">Vedic astrology</a>,
          if your <Link href="/tools/kundli">birth chart (Kundli)</Link> is a full movie of your life, your Moon sign is the <strong>background soundtrack</strong>—constantly playing, shaping your feelings, moods, and reactions.
        </p>

        <h3>Why Vedic Astrology Loves the Moon</h3>

        <p>In Vedic astrology:</p>

        <div className="rd-card mb-6">
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="rd-seal rd-seal--s mt-0.5"><Check className="w-3.5 h-3.5" aria-hidden="true" /></span>
              <span>The <strong>Moon</strong> represents mind, emotions, comfort, mother, habits, and mental health</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="rd-seal rd-seal--s mt-0.5"><Check className="w-3.5 h-3.5" aria-hidden="true" /></span>
              <span>It changes sign roughly every <strong>2.25 days</strong>, making it more personal than the Sun (30 days)</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="rd-seal rd-seal--s mt-0.5"><Check className="w-3.5 h-3.5" aria-hidden="true" /></span>
              <span>This is why Vedic astrologers often ask, <em>"Aapka Rashi kya hai?"</em> instead of <em>"Zodiac kya hai?"</em></span>
            </li>
          </ul>
        </div>

        <h3>Your Rashi is Used to:</h3>

        <div className="grid md:grid-cols-2 gap-4 my-6">
          <InfoCard title="Daily Predictions">
            <p className="rd-small">Calculate daily, monthly, and yearly predictions with precision</p>
          </InfoCard>

          <InfoCard title="Emotional Compatibility">
            <p className="rd-small">Understand your emotional compatibility with others in relationships</p>
          </InfoCard>

          <InfoCard title="Stress & Love Patterns">
            <p className="rd-small">Judge how you handle stress, love, change, and security needs</p>
          </InfoCard>

          <InfoCard title="Yogas & Doshas">
            <p className="rd-small">Determine important yogas and doshas (e.g., <Link href="/tools/sade-sati">Sade Sati</Link> around Moon)</p>
          </InfoCard>
        </div>

        <h3>Moon Sign vs "Star Sign"</h3>

        <p>
          Most apps and magazines use <strong>Sun sign</strong> (Western style), not Moon sign. That's why the same horoscope can feel right to one reader and wrong to another.
        </p>

        <ComparisonTable
          headers={['Aspect', 'Sun Sign (Western)', 'Moon Sign (Vedic Rashi)']}
          rows={[
            ['Represents', 'Ego, outer identity, purpose', 'Emotions, mind, inner self'],
            ['Changes every', '30 days', '2–3 days'],
            ['Used for', 'Generic horoscopes', 'Precise predictions, mental patterns'],
            ['Accuracy for daily life', 'Low–Medium', 'High'],
            ['Focus in Vedic astrology', 'Secondary', 'Primary'],
          ]}
        />

        <div className="rd-card my-6">
          <h4> Hinglish Insight:</h4>
          <p className="rd-small">
            "Log kehte hain 'Mera sign Leo hai', par asli story tab samajh aati hai jab aap apna Moon sign dekhte ho. Dimag aur dil Moon sign se chalte hain, newspaper waali zodiac se nahi."
          </p>
          <p className="rd-small mt-2">
            (Translation: "People say 'My sign is Leo,' but the real story only appears when you see your Moon sign. Your heart and mind are run by your Moon sign, not the newspaper zodiac.")
          </p>
        </div>

      </section>

      <SectionDivider />

      {/* Section 2: How to Calculate */}
      <section id="how-to-calculate">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Calculator className="w-5 h-5" />
          </span>
          How to Calculate Your Moon Sign
        </h2>

        <p>
          You don't need to manually calculate lunar positions—let the software handle the complex math. What you DO need is <strong>accurate birth data</strong>.
        </p>

        <h3>Step 1: Collect Accurate Birth Details</h3>

        <p>To compute your Moon sign (Rashi):</p>

        <FeatureList
          variant="number"
          items={[
            'Birth Date: Day, Month, Year',
            'Birth Time: Hour & Minute (as exact as possible)',
            'Birth Place: City / town or coordinates',
          ]}
        />

        <HighlightBox type="warning">
          Even a <strong>30–40 minute</strong> error can shift the Moon's degree and, in some rare cases near sign boundaries, even the sign. Check your birth certificate, hospital record, or ask your parents for the exact time.
        </HighlightBox>

        <h3>Step 2: Use the Moon Sign Calculator</h3>

        {/* CTA Card */}
        <div className="rd-card rd-card--dark text-center my-8">
          <h3>Find Your True Moon Sign (Rashi)</h3>
          <p>Enter your birth details to calculate your emotional blueprint in seconds</p>
          <Link
            href="/tools/moon-sign"
            className="rd-btn">
            <Calculator className="w-5 h-5" />
            Launch Moon Sign Calculator
          </Link>
        </div>

        <p>The calculator will:</p>

        <div className="grid md:grid-cols-2 gap-4 my-6">
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-2">
              <Moon className="w-5 h-5" />
              <span>Moon Position</span>
            </div>
            <p className="rd-small">Compute precise Moon position using Vedic astronomical data</p>
          </div>

          <div className="rd-card">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-5 h-5" />
              <span>Zodiac Sign</span>
            </div>
            <p className="rd-small">Identify which of the 12 zodiac signs the Moon occupied</p>
          </div>

          <div className="rd-card">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5" />
              <span>Nakshatra Details</span>
            </div>
            <p className="rd-small">Show your Moon's <Link href="/blog/nakshatra-birth-star-guide">Nakshatra</Link> and house placement</p>
          </div>

          <div className="rd-card">
            <div className="flex items-center gap-2 mb-2">
              <Compass className="w-5 h-5" />
              <span>Bilingual Result</span>
            </div>
            <p className="rd-small">Return your Moon sign in both English & Hindi (e.g., Cancer / Karka)</p>
          </div>
        </div>


        <h3>Step 3: Cross‑Check With Your Kundli</h3>

        <p>For best accuracy:</p>

        <div className="rd-card my-6">
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="rd-seal rd-seal--s mt-0.5">1</span>
              <span>Generate your full <Link href="/tools/kundli">Kundli</Link> using the free Kundli Generator</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="rd-seal rd-seal--s mt-0.5">2</span>
              <span>Verify that the <strong>Moon</strong> in your chart matches the sign shown in the Moon Sign Calculator</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="rd-seal rd-seal--s mt-0.5">3</span>
              <span>Note the <strong>house</strong> where Moon is placed (e.g., Moon in 4th house in Cancer)</span>
            </li>
          </ul>
        </div>

        <HighlightBox type="tip">
          This combo (Sign + House) tells you <strong>what you feel</strong> and <strong>where in life you feel it most</strong> (home, career, relationships, etc.).
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 3: 12 Moon Signs */}
      <section id="12-moon-signs">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          12 Moon Signs: Emotional Profiles
        </h2>

        <p>
          Here's a quick reference of emotional styles for all 12 Moon signs:
        </p>

        {/* Fire Moon Signs */}
        <div className="rd-card mb-6">
          <h3 className="flex items-center gap-2">
            
            Fire Moon Signs (Aries, Leo, Sagittarius)
          </h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Moon Sign</th>
                  <th>Element</th>
                  <th>Emotional Style</th>
                  <th>Needs Most</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Aries</td>
                  <td>Fire</td>
                  <td>Impulsive, direct, quickly angered</td>
                  <td>Freedom, action</td>
                </tr>
                <tr>
                  <td>Leo</td>
                  <td>Fire</td>
                  <td>Warm, proud, expressive</td>
                  <td>Respect, recognition</td>
                </tr>
                <tr>
                  <td>Sagittarius</td>
                  <td>Fire</td>
                  <td>Optimistic, restless, blunt</td>
                  <td>Truth, adventure</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
          <p className="rd-small mt-3">Fire Moons feel things fast and loud—they cool down quickly but need excitement and honesty.</p>
        </div>

        {/* Earth Moon Signs */}
        <div className="rd-card mb-6">
          <h3 className="flex items-center gap-2">
            
            Earth Moon Signs (Taurus, Virgo, Capricorn)
          </h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Moon Sign</th>
                  <th>Element</th>
                  <th>Emotional Style</th>
                  <th>Needs Most</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Taurus</td>
                  <td>Earth</td>
                  <td>Calm, steady, comfort‑loving</td>
                  <td>Stability, sensual comfort</td>
                </tr>
                <tr>
                  <td>Virgo</td>
                  <td>Earth</td>
                  <td>Analytical, anxious, detail‑focused</td>
                  <td>Order, usefulness</td>
                </tr>
                <tr>
                  <td>Capricorn</td>
                  <td>Earth</td>
                  <td>Reserved, responsible, serious</td>
                  <td>Security, achievement</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
          <p className="rd-small mt-3">Earth Moons are practical feelers—they show love through stability, service, and responsibility, not drama.</p>
        </div>

        {/* Air Moon Signs */}
        <div className="rd-card mb-6">
          <h3 className="flex items-center gap-2">
            
            Air Moon Signs (Gemini, Libra, Aquarius)
          </h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Moon Sign</th>
                  <th>Element</th>
                  <th>Emotional Style</th>
                  <th>Needs Most</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Gemini</td>
                  <td>Air</td>
                  <td>Curious, talkative, changeable</td>
                  <td>Variety, conversation</td>
                </tr>
                <tr>
                  <td>Libra</td>
                  <td>Air</td>
                  <td>Diplomatic, harmony‑seeking</td>
                  <td>Balance, partnership</td>
                </tr>
                <tr>
                  <td>Aquarius</td>
                  <td>Air</td>
                  <td>Detached, idealistic, future‑oriented</td>
                  <td>Freedom, causes</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
          <p className="rd-small mt-3">Air Moons process feelings through the mind and words—they need conversations more than hugs.</p>
        </div>

        {/* Water Moon Signs */}
        <div className="rd-card mb-6">
          <h3 className="flex items-center gap-2">
            
            Water Moon Signs (Cancer, Scorpio, Pisces)
          </h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Moon Sign</th>
                  <th>Element</th>
                  <th>Emotional Style</th>
                  <th>Needs Most</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Cancer</td>
                  <td>Water</td>
                  <td>Highly sensitive, nurturing, nostalgic</td>
                  <td>Security, family</td>
                </tr>
                <tr>
                  <td>Scorpio</td>
                  <td>Water</td>
                  <td>Intense, private, all‑or‑nothing</td>
                  <td>Trust, loyalty</td>
                </tr>
                <tr>
                  <td>Pisces</td>
                  <td>Water</td>
                  <td>Empathic, dreamy, impressionable</td>
                  <td>Compassion, spiritual space</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
          <p className="rd-small mt-3">Water Moons feel deeply—they absorb emotions around them and need safe spaces to recharge.</p>
        </div>

      </section>

      <SectionDivider />

      {/* Section 4: Moon vs Sun vs Lagna */}
      <section id="moon-vs-sun-vs-lagna">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Target className="w-5 h-5" />
          </span>
          Moon Sign vs Sun Sign vs Lagna
        </h2>

        <p>
          To really understand yourself, you need the <strong>trinity</strong>:
        </p>

        <div className="grid md:grid-cols-3 gap-4 my-6">
          <div className="rd-card rd-card--dark">
            <h4 className="text-center">Lagna (Ascendant)</h4>
            <p className="rd-small text-center">How you appear to the world (outer behavior)</p>
          </div>

          <div className="rd-card rd-card--dark">
            <h4 className="text-center">Moon Sign</h4>
            <p className="rd-small text-center">How you feel internally (emotions, moods)</p>
          </div>

          <div className="rd-card rd-card--dark">
            <h4 className="text-center">Sun Sign</h4>
            <p className="rd-small text-center">What you strive to be (life purpose, ego)</p>
          </div>
        </div>

        <h3>Simple Example</h3>

        <InfoCard title="A Person With Multiple Layers">
          <ul className="space-y-2">
            <li>• <strong>Lagna in Leo:</strong> Appears confident, bold, expressive</li>
            <li>• <strong>Moon in Cancer:</strong> Feels sensitive, needs emotional security, close to family</li>
            <li>• <strong>Sun in Capricorn:</strong> Ambitious, career‑focused, disciplined</li>
          </ul>
          <p className="rd-small mt-3">
            On the outside they look like a natural leader (Leo), deep inside they're emotional (Cancer Moon), and their long‑term life path is about building a strong career and status (Capricorn Sun).
          </p>
        </InfoCard>

        <HighlightBox type="important">
          Yet on social media, they may only post "Leo traits" and wonder why those descriptions don't fully match their inner reality. That's the <strong>Moon sign gap</strong>.
        </HighlightBox>

        <h3>Quick Comparison Table</h3>

        <ComparisonTable
          headers={['Factor', 'Lagna (Ascendant)', 'Moon Sign (Rashi)', 'Sun Sign']}
          rows={[
            ['Layer', 'Outer personality', 'Inner emotional world', 'Core identity, purpose'],
            ['Changes', 'Every 2 hours', 'Every 2–3 days', 'Every 30 days'],
            ['Used for', 'Physical traits, approach', 'Feelings, reactions, mental health', 'Ambition, will'],
            ['In daily life', '"How others see me"', '"How I truly feel"', '"What I aim to become"'],
          ]}
        />

        <div className="rd-card my-6">
          <h4> Complete Your Personality Triad:</h4>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <span>•</span>
              <Link href="/tools/lagna">Lagna Calculator</Link>
              <span className="rd-small">— Outer personality</span>
            </li>
            <li className="flex items-center gap-2">
              <span>•</span>
              <Link href="/blog/nakshatra-birth-star-guide">Nakshatra Calculator</Link>
              <span className="rd-small">— Birth star traits</span>
            </li>
          </ul>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Relationships & Career */}
      <section id="moon-in-life">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Heart className="w-5 h-5" />
          </span>
          Moon Sign in Relationships & Career
        </h2>

        <h3>Relationships: How You Love & Need to Be Loved</h3>

        <p>Your Moon sign shows:</p>

        <div className="grid md:grid-cols-3 gap-4 my-6">
          <InfoCard title="Emotional Safety">
            <p className="rd-small">What makes you feel emotionally safe in relationships</p>
          </InfoCard>

          <InfoCard title="Nurturing Style">
            <p className="rd-small">How you nurture and care for others</p>
          </InfoCard>

          <InfoCard title="Hurt Patterns">
            <p className="rd-small">What hurts you the most in love and how to heal</p>
          </InfoCard>
        </div>

        <div className="space-y-4 my-6">
          {[
            { sign: 'Cancer Moon', need: 'Needs emotional closeness, can\'t handle cold partners' },
            { sign: 'Aquarius Moon', need: 'Needs space and intellectual connection, not clinginess' },
            { sign: 'Scorpio Moon', need: 'Needs deep loyalty and honesty; betrayal scars deeply' },
            { sign: 'Virgo Moon', need: 'Shows love by helping and fixing; needs appreciation, not criticism' },
          ].map((item, index) => (
            <div key={index} className="rd-card flex items-center gap-4">
              <div className="rd-seal">
                {index + 1}
              </div>
              <div className="flex-1">
                <span>{item.sign}:</span>
                <span className="ml-2">{item.need}</span>
              </div>
            </div>
          ))}
        </div>

        <HighlightBox type="tip">
          In compatibility, <strong>Moon‑to‑Moon</strong> and <strong>Moon‑to‑Venus</strong> aspects are more important than just Sun sign matching. Try our <Link href="/tools/marriage-matching">Marriage Matching Calculator</Link> for detailed compatibility.
        </HighlightBox>

        <h3>Career: Work That Feels Emotionally Right</h3>

        <p>
          While Sun and 10th house show <strong>career path</strong>, Moon shows:
        </p>

        <div className="grid md:grid-cols-2 gap-4 my-6">
          <InfoCard title="Work Environment">
            <p className="rd-small">What work environment feels comfortable and supportive</p>
          </InfoCard>

          <InfoCard title="Stress Handling">
            <p className="rd-small">How you handle stress and pressure at work</p>
          </InfoCard>

          <InfoCard title="Work Style">
            <p className="rd-small">Whether you crave routine, creativity, or social impact</p>
          </InfoCard>

          <InfoCard title="Emotional Needs">
            <p className="rd-small">What type of recognition and appreciation motivates you</p>
          </InfoCard>
        </div>

        <div className="rd-card my-6">
          <h4>Career Patterns by Moon Element:</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rd-card">
              <h5> Fire Moons</h5>
              <p className="rd-small">Thrive in dynamic, competitive fields (sales, entrepreneurship, sports)</p>
            </div>
            <div className="rd-card">
              <h5> Earth Moons</h5>
              <p className="rd-small">Prefer stable, structured roles (finance, admin, operations)</p>
            </div>
            <div className="rd-card">
              <h5> Air Moons</h5>
              <p className="rd-small">Love communication roles (teaching, marketing, media)</p>
            </div>
            <div className="rd-card">
              <h5> Water Moons</h5>
              <p className="rd-small">Suit healing, counseling, art, spirituality</p>
            </div>
          </div>
        </div>

        <HighlightBox type="warning">
          If your job constantly <strong>stresses your Moon sign</strong>, burnout is more likely. Choose work that aligns with your emotional nature.
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 6: Remedies */}
      <section id="remedies">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Shield className="w-5 h-5" />
          </span>
          Weak Moon, Remedies & Mind Healing
        </h2>

        <p>
          When the Moon is <strong>weak, afflicted, or stressed</strong> in your chart (e.g., by Saturn, Rahu, Ketu), you may experience:
        </p>

        <div className="grid md:grid-cols-3 gap-4 my-6">
          <div className="rd-card">
            <h4>Mental Stress</h4>
            <p className="rd-small">Mood swings, anxiety, over‑thinking</p>
          </div>
          <div className="rd-card">
            <h4>Sleep Issues</h4>
            <p className="rd-small">Insomnia, restless nights, disturbed sleep patterns</p>
          </div>
          <div className="rd-card">
            <h4>Emotional Void</h4>
            <p className="rd-small">Feeling emotionally unsupported or lonely</p>
          </div>
        </div>

        <HighlightBox type="important">
          Don't panic—Vedic astrology offers powerful, practical remedies to strengthen your Moon.
        </HighlightBox>

        <h3>Everyday Remedies for a Stronger Moon</h3>

        <div className="space-y-4 my-6">
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l"><Moon className="w-7 h-7" aria-hidden="true" /></div>
              <div className="flex-1">
                <h4>Moon Fasting (Somvar Vrat)</h4>
                <ul className="space-y-1">
                  <li>• Fast lightly or eat simple food on Mondays</li>
                  <li>• Pray or meditate on Moon energy in the evening</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l"><Gift className="w-7 h-7" aria-hidden="true" /></div>
              <div className="flex-1">
                <h4>Donate White Items</h4>
                <ul className="space-y-1">
                  <li>• Milk, rice, curd, white clothes to the needy on Mondays</li>
                  <li>• Symbolically strengthens Moon's nourishing energy</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l"><Droplets className="w-7 h-7" aria-hidden="true" /></div>
              <div className="flex-1">
                <h4>Water & Moonlight Therapy</h4>
                <ul className="space-y-1">
                  <li>• Walk near a lake/river in the evening</li>
                  <li>• Sit in full moon light for a few minutes with gratitude</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l"><Heart className="w-7 h-7" aria-hidden="true" /></div>
              <div className="flex-1">
                <h4>Strengthen Motherly Connection</h4>
                <ul className="space-y-1">
                  <li>• Respect and care for your mother or mother‑figure</li>
                  <li>• Helping women and children is also Moon‑supportive karma</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <h3>Gemstones for Moon</h3>

        <HighlightBox type="warning">
          Only wear gemstones after consulting a qualified astrologer. Use our <Link href="/tools/gemstone-recommender">Gemstone Recommender</Link> for personalized guidance.
        </HighlightBox>

        <div className="rd-card my-6">
          <div className="flex items-start gap-4">
            <div className="flex-1">
              <h4>Pearl (Moti) - Primary Gemstone</h4>
              <div className="rd-small grid md:grid-cols-2 gap-4">
                <div>
                  <p>How to Wear:</p>
                  <ul className="space-y-1">
                    <li>• Set in silver</li>
                    <li>• Worn on little finger of right hand</li>
                    <li>• Activated on Monday</li>
                  </ul>
                </div>
                <div>
                  <p>Benefits:</p>
                  <ul className="space-y-1">
                    <li>• Emotional stability, better sleep</li>
                    <li>• Increased intuition and calmness</li>
                    <li>• Improved nurturing ability & relationships</li>
                  </ul>
                </div>
              </div>
              <p className="rd-small mt-3">
                <strong>Alternative:</strong> Moonstone for mild strengthening
              </p>
            </div>
          </div>
        </div>

        <h3>Moon Mantras</h3>

        <p>Chanting Moon mantras daily helps calm and steady the mind:</p>

        <div className="grid md:grid-cols-2 gap-4 my-6">
          <div className="rd-card">
            <h5>Main Mantra</h5>
            <p>"Om Chandraya Namah"</p>
            <p className="rd-small">Chant 108 times on Mondays</p>
          </div>
          <div className="rd-card">
            <h5>Peace Mantra</h5>
            <p>"Om Som Somaya Namah"</p>
            <p className="rd-small">For emotional balance and peace</p>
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
          Live Aligned With Your Rashi
        </h2>

        <p>
          Your <strong>Moon sign is the key to understanding your emotional operating system</strong>.
        </p>

        <InfoCard title="What Your Moon Sign Reveals" icon={<Moon className="w-5 h-5" />}>
          <FeatureList
            variant="check"
            items={[
              'It shows what you feel deeply',
              'It explains why you react the way you do',
              'It guides you toward environments, people, and careers that nourish your mind',
            ]}
          />
        </InfoCard>

        <div className="grid md:grid-cols-2 gap-6 my-8">
          <div className="rd-card">
            <h4>Living Against Your Moon</h4>
            <p className="rd-small">Life feels like constant friction, stress, and inner conflict</p>
          </div>
          <div className="rd-card">
            <h4>Living With Your Moon</h4>
            <p className="rd-small">Decisions feel natural, relationships improve, mental peace increases</p>
          </div>
        </div>

        {/* Final CTA */}
        <div className="rd-card rd-card--dark text-center my-8">
          <h3>Ready to Meet Your Inner Self?</h3>
          <p>Calculate your Moon sign now and start making decisions that align with your emotional truth</p>
          <Link
            href="/tools/moon-sign"
            className="rd-btn">
            <Calculator className="w-5 h-5" />
            Calculate Your Moon Sign (Rashi)
          </Link>
        </div>

        {/* Journey Visual */}
        <div className="rd-card my-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="rd-seal rd-seal--l mx-auto mb-2"><Search className="w-6 h-6" aria-hidden="true" /></div>
              <h5>Discover</h5>
              <p className="rd-small">Your Moon sign</p>
            </div>
            <div className="text-center">
              <div className="rd-seal rd-seal--l mx-auto mb-2"><Lightbulb className="w-6 h-6" aria-hidden="true" /></div>
              <h5>Understand</h5>
              <p className="rd-small">Your emotions</p>
            </div>
            <div className="text-center">
              <div className="rd-seal rd-seal--l mx-auto mb-2"><Compass className="w-6 h-6" aria-hidden="true" /></div>
              <h5>Align</h5>
              <p className="rd-small">Your choices</p>
            </div>
            <div className="text-center">
              <div className="rd-seal rd-seal--l mx-auto mb-2"><Sparkles className="w-6 h-6" aria-hidden="true" /></div>
              <h5>Transform</h5>
              <p className="rd-small">Your life</p>
            </div>
          </div>
        </div>


        {/* Related Tools */}
        <h3>Related Tools for a Complete Picture</h3>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <RelatedToolCard
            title="Kundli Generator"
            description="See full birth chart with all planets"
            href="/blog/kundli-birth-chart-guide"
            icon={<Star className="w-5 h-5" />} />
          <RelatedToolCard
            title="Nakshatra Calculator"
            description="Discover your birth star and deeper traits"
            href="/blog/nakshatra-birth-star-guide"
            icon={<Sparkles className="w-5 h-5" />} />
          <RelatedToolCard
            title="Lagna Calculator"
            description="Understand outer personality and life approach"
            href="/tools/lagna"
            icon={<Sun className="w-5 h-5" />} />
          <RelatedToolCard
            title="Sade Sati Calculator"
            description="Check Saturn's impact on your Moon sign"
            href="/tools/sade-sati"
            icon={<Shield className="w-5 h-5" />} />
        </div>

        <HighlightBox type="important">
          Your Moon sign is not here to control you—it's here to <strong>guide</strong> you. Once you understand your emotional wiring, you can stop fighting yourself and start designing a life that truly fits your inner self.
        </HighlightBox>
      </section>

      <div className="rd-card rd-card--dark my-10 text-center">
        <p className="rd-eye">Free Chandra Rashi Tool</p>
        <h3>Calculate Your Vedic Moon Sign &amp; Nakshatra</h3>
        <p className="rd-small max-w-xl mx-auto">Includes unknown-birth-time check, nakshatra pada, ruling deity, mantra &amp; compatible Moon signs.</p>
        <Link href="/tools/moon-sign" className="rd-btn">
          Open Moon Sign Calculator →
        </Link>
      </div>
    </div>
  );
}
