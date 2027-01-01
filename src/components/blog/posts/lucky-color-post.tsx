import React from 'react';
import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import { Palette, Sparkles, Calendar, Layers, Heart, Target, Shirt, Home, Eye, Sun, Moon, Flame, Leaf, Droplet, Crown, Star, Zap, Shield, Users, Briefcase, TrendingUp, MessageCircle, Compass, BookOpen, Gift, Lightbulb, Check } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  StatsCard
} from '../blog-content';

interface LuckyColorPostProps {
  locale: string;
}

export default function LuckyColorPost({ locale }: LuckyColorPostProps) {
  return (
    <article>
      {/* Opening Hook */}
      <div className="rd-card mb-10">
        <p>
          &quot;Why do certain colors make me feel powerful while others drain my energy?&quot;
        </p>
        <p>
          According to color psychology and numerology, <strong>every color has a vibration that matches specific numbers.</strong>
        </p>
        <p>
          Your <strong>Lucky Color</strong> is the color that vibrates at your personal frequency—amplifying your energy, attracting opportunity, and enhancing your natural power.
        </p>
        <div className="rd-card">
          <p>
             A colour you like and feel right in can lift your mood. Numerology adds a traditional reason for choosing it.
          </p>
        </div>
      </div>

      {/* Quick Examples */}
      <div className="grid md:grid-cols-3 gap-4 mb-10">
        <div className="rd-card rd-card--warn text-center">
          <div className="rd-seal rd-seal--l mx-auto mb-3">1</div>
          <h4>Birth Number 1</h4>
          <p className="rd-small rd-no">Red & Gold</p>
          <p className="rd-small">Power & Initiation</p>
        </div>
        <div className="rd-card rd-card--good text-center">
          <div className="rd-seal rd-seal--l mx-auto mb-3">6</div>
          <h4>Birth Number 6</h4>
          <p className="rd-small rd-yes">Pink & Green</p>
          <p className="rd-small">Balance & Healing</p>
        </div>
        <div className="rd-card text-center">
          <div className="rd-seal rd-seal--l mx-auto mb-3">8</div>
          <h4>Birth Number 8</h4>
          <p className="rd-small">Black & Navy</p>
          <p className="rd-small">Power & Authority</p>
        </div>
      </div>

      {/* Prominent CTA to Free Lucky Colour Calculator */}
      <div className="rd-card rd-card--dark mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="rd-eye">
            {locale === 'hi' ? 'निशुल्क वैदिक टूल' : 'Free Vedic Calculator'}
          </p>
          <p>
            {locale === 'hi'
              ? 'अपनी जन्म तिथि के अनुसार शुभ रंग और PNG कार्ड पाएँ'
              : 'Find Your Lucky Colour According to Date of Birth'}
          </p>
        </div>
        <Link
          href="/tools/lucky-color"
          className="rd-btn"
         >
          {locale === 'hi' ? 'शुभ रंग कैलकुलेटर खोलें →' : 'Try Free Calculator →'}
        </Link>
      </div>

      {/* What You'll Learn */}
      <InfoCard title="What You&apos;ll Learn">
        <div className="grid md:grid-cols-2 gap-3">
          {[
            'Find your personal Lucky Color',
            'Understand what it represents',
            'Learn how to wear it effectively',
            'Choose colors for different purposes',
            'Create your weekly color plan',
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <Check className="w-4 h-4" />
              <span className="rd-small">{item}</span>
            </div>
          ))}
        </div>
      </InfoCard>

      <SectionDivider />

      {/* Section 1: What is Lucky Color */}
      <section id="what-is-lucky-color">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Palette className="w-5 h-5" />
          </span>
          What is Your Lucky Color?
        </h2>

        <p>
          Your <strong>Lucky Color</strong> is the color that vibrates at your personal numerological frequency. It&apos;s not superstition—it&apos;s <Link href="/tools/lucky-color">chromotherapy science</Link> meeting numerology wisdom.
        </p>


        {/* How It Works */}
        <div className="rd-card mb-6">
          <h3 className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            How Color Vibrations Work
          </h3>
          <p>Colors aren&apos;t random. Each has a specific vibrational frequency:</p>
          <div className="grid md:grid-cols-3 gap-3 mb-4">
            <div className="rd-card rd-card--warn text-center">
              <span className="rd-swatch rd-swatch--l rd-swatch--mid" style={{ background: '#c0392b' }} aria-hidden="true"></span>
              <p className="rd-small">Red = Frequency 1</p>
              <p className="rd-small">Action, Leadership</p>
            </div>
            <div className="rd-card text-center">
              <span className="rd-swatch rd-swatch--l rd-swatch--mid" style={{ background: '#e5bd3c' }} aria-hidden="true"></span>
              <p className="rd-small">Yellow = Frequency 3</p>
              <p className="rd-small">Creativity, Communication</p>
            </div>
            <div className="rd-card text-center">
              <span className="rd-swatch rd-swatch--l rd-swatch--mid" style={{ background: '#3d6c9e' }} aria-hidden="true"></span>
              <p className="rd-small">Blue = Frequency 7</p>
              <p className="rd-small">Spirituality, Wisdom</p>
            </div>
          </div>
          <p className="rd-small">When you wear a color matching YOUR number, your energy amplifies.</p>
        </div>

        {/* Analogies */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {[
            { icon: '', title: 'Radio Tuning', desc: 'Your lucky color is the station your soul broadcasts on' },
            { icon: '', title: 'Frequency Matching', desc: 'Wearing it synchronizes you with your destiny' },
            { icon: '', title: 'Energy Amplification', desc: 'Like adding speakers to your natural vibration' },
          ].map((item, i) => (
            <div key={i} className="rd-card text-center">
              <span className="rd-big mb-2 block">{item.icon}</span>
              <h4>{item.title}</h4>
              <p className="rd-small">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Chromotherapy Science */}
        <div className="rd-card mb-6">
          <h3 className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            The Science: Chromotherapy
          </h3>
          <p><strong>Chromotherapy</strong> is an established healing modality using colors to:</p>
          <div className="grid md:grid-cols-2 gap-2">
            {[
              'Shift mood and emotions',
              'Influence brainwave patterns',
              'Stimulate hormone production',
              'Attract specific opportunities',
            ].map((item, i) => (
              <div key={i} className="rd-card flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span className="rd-small">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hinglish Box */}
        <HighlightBox type="tip">
          <p>समझें हिंदी में</p>
          <p>
            &quot;Lucky color matlab aapka personal vibration. Jab aap apna color pehnte ho toh aapke energy ko amplify hota hai. Green pehne se peace mil sakti hai, Red pehne se confidence. Color sirf decoration nahi, energy boost hai.&quot;
          </p>
          <p className="rd-small mt-2">
            (Lucky color is your personal vibration. When you wear your color, your energy amplifies. Wearing green brings peace, red brings confidence. Color isn&apos;t just decoration—it&apos;s an energy boost.)
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 2: Number Colors */}
      <section id="number-colors">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Sparkles className="w-5 h-5" />
          </span>
          Your Number &amp; Its Lucky Color
        </h2>

        <p>
          Each <Link href="/tools/life-path-number">Birth Number</Link> has specific lucky colors. Find your number and discover your color palette.
        </p>

        {/* Birth Number Color Cards */}
        <div className="space-y-4">
          {/* Number 1 */}
          <div className="rd-card rd-card--warn">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">1</div>
              <div className="flex-1">
                <h3>Birth Number 1: Red &amp; Gold</h3>
                <div className="flex gap-2 mb-3">
                  <span className="rd-swatch" style={{ background: '#c0392b' }} aria-hidden="true"></span>
                  <span className="rd-swatch" style={{ background: '#d9ac2c' }} aria-hidden="true"></span>
                  <span className="rd-swatch" style={{ background: '#d9772b' }} aria-hidden="true"></span>
                </div>
                <p className="rd-small"><strong>Vibrational Quality:</strong> Power, leadership, action, courage, dominance</p>
                <div className="rd-card rd-card--warn space-y-2">
                  <p className="rd-small"><strong>When to wear:</strong> Job interviews, important meetings, power negotiations</p>
                  <p className="rd-small"><strong>Chakra:</strong> Root (grounding, survival)</p>
                  <p className="rd-small"><strong>Best professions:</strong> Entrepreneurs, CEOs, Military, Police</p>
                </div>
              </div>
            </div>
          </div>

          {/* Number 2 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">2</div>
              <div className="flex-1">
                <h3>Birth Number 2: White &amp; Silver</h3>
                <div className="flex gap-2 mb-3">
                  <span className="rd-swatch" style={{ background: '#ffffff' }} aria-hidden="true"></span>
                  <span className="rd-swatch" style={{ background: '#d1d5db' }} aria-hidden="true"></span>
                  <span className="rd-swatch" style={{ background: '#c5dce6' }} aria-hidden="true"></span>
                </div>
                <p className="rd-small"><strong>Vibrational Quality:</strong> Peace, harmony, cooperation, intuition, balance</p>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>When to wear:</strong> Negotiations, peace-building, relationship talks</p>
                  <p className="rd-small"><strong>Chakra:</strong> Crown (spirituality, connection)</p>
                  <p className="rd-small"><strong>Best professions:</strong> Counselors, Mediators, Teachers, HR</p>
                </div>
              </div>
            </div>
          </div>

          {/* Number 3 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">3</div>
              <div className="flex-1">
                <h3>Birth Number 3: Yellow &amp; Orange</h3>
                <div className="flex gap-2 mb-3">
                  <span className="rd-swatch" style={{ background: '#e5bd3c' }} aria-hidden="true"></span>
                  <span className="rd-swatch" style={{ background: '#e08a45' }} aria-hidden="true"></span>
                  <span className="rd-swatch" style={{ background: '#cf9330' }} aria-hidden="true"></span>
                </div>
                <p className="rd-small"><strong>Vibrational Quality:</strong> Creativity, communication, joy, positivity, intellect</p>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>When to wear:</strong> Creative projects, public speaking, social events</p>
                  <p className="rd-small"><strong>Chakra:</strong> Solar Plexus (willpower, confidence)</p>
                  <p className="rd-small"><strong>Best professions:</strong> Artists, Writers, Speakers, Designers</p>
                </div>
              </div>
            </div>
          </div>

          {/* Number 4 */}
          <div className="rd-card rd-card--good">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">4</div>
              <div className="flex-1">
                <h3>Birth Number 4: Green &amp; Brown</h3>
                <div className="flex gap-2 mb-3">
                  <span className="rd-swatch" style={{ background: '#4b8b4f' }} aria-hidden="true"></span>
                  <span className="rd-swatch" style={{ background: '#b45309' }} aria-hidden="true"></span>
                  <span className="rd-swatch" style={{ background: '#a8a29e' }} aria-hidden="true"></span>
                </div>
                <p className="rd-small"><strong>Vibrational Quality:</strong> Stability, grounding, growth, healing, nurturing</p>
                <div className="rd-card rd-card--good space-y-2">
                  <p className="rd-small"><strong>When to wear:</strong> Building foundations, stress relief, financial planning</p>
                  <p className="rd-small"><strong>Chakra:</strong> Heart (love, healing)</p>
                  <p className="rd-small"><strong>Best professions:</strong> Builders, Farmers, Accountants, Counselors</p>
                </div>
              </div>
            </div>
          </div>

          {/* Number 5 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">5</div>
              <div className="flex-1">
                <h3>Birth Number 5: Blue &amp; Turquoise</h3>
                <div className="flex gap-2 mb-3">
                  <span className="rd-swatch" style={{ background: '#3d6c9e' }} aria-hidden="true"></span>
                  <span className="rd-swatch" style={{ background: '#5aa9bf' }} aria-hidden="true"></span>
                  <span className="rd-swatch" style={{ background: '#3f8fb5' }} aria-hidden="true"></span>
                </div>
                <p className="rd-small"><strong>Vibrational Quality:</strong> Freedom, communication, change, travel, expression</p>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>When to wear:</strong> Travel days, change-making situations, important communications</p>
                  <p className="rd-small"><strong>Chakra:</strong> Throat (communication, truth)</p>
                  <p className="rd-small"><strong>Best professions:</strong> Travel Agents, Journalists, Consultants, Salespeople</p>
                </div>
              </div>
            </div>
          </div>

          {/* Number 6 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">6</div>
              <div className="flex-1">
                <h3>Birth Number 6: Pink &amp; Magenta</h3>
                <div className="flex gap-2 mb-3">
                  <span className="rd-swatch" style={{ background: '#d9829a' }} aria-hidden="true"></span>
                  <span className="rd-swatch" style={{ background: '#b0559e' }} aria-hidden="true"></span>
                  <span className="rd-swatch" style={{ background: '#7fb083' }} aria-hidden="true"></span>
                </div>
                <p className="rd-small"><strong>Vibrational Quality:</strong> Love, compassion, nurturing, harmony, beauty</p>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>When to wear:</strong> Relationship events, family situations, caring/service work</p>
                  <p className="rd-small"><strong>Chakra:</strong> Heart (love, compassion)</p>
                  <p className="rd-small"><strong>Best professions:</strong> Nurses, Teachers, Social Workers, Artists</p>
                </div>
              </div>
            </div>
          </div>

          {/* Number 7 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">7</div>
              <div className="flex-1">
                <h3>Birth Number 7: Purple &amp; Indigo</h3>
                <div className="flex gap-2 mb-3">
                  <span className="rd-swatch" style={{ background: '#7a4f9a' }} aria-hidden="true"></span>
                  <span className="rd-swatch" style={{ background: '#3f3f86' }} aria-hidden="true"></span>
                  <span className="rd-swatch" style={{ background: '#9674b4' }} aria-hidden="true"></span>
                </div>
                <p className="rd-small"><strong>Vibrational Quality:</strong> Spirituality, wisdom, intuition, mystery, inner knowing</p>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>When to wear:</strong> Meditation, study, research, spiritual events</p>
                  <p className="rd-small"><strong>Chakra:</strong> Third Eye (intuition, vision)</p>
                  <p className="rd-small"><strong>Best professions:</strong> Spiritual Teachers, Researchers, Philosophers, Therapists</p>
                </div>
              </div>
            </div>
          </div>

          {/* Number 8 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">8</div>
              <div className="flex-1">
                <h3>Birth Number 8: Black &amp; Navy</h3>
                <div className="flex gap-2 mb-3">
                  <span className="rd-swatch" style={{ background: '#111827' }} aria-hidden="true"></span>
                  <span className="rd-swatch" style={{ background: '#334155' }} aria-hidden="true"></span>
                  <span className="rd-swatch" style={{ background: '#45225f' }} aria-hidden="true"></span>
                </div>
                <p className="rd-small"><strong>Vibrational Quality:</strong> Power, authority, wealth, confidence, mystery</p>
                <div className="rd-card space-y-2">
                  <p className="rd-small"><strong>When to wear:</strong> Business meetings, financial decisions, power situations</p>
                  <p className="rd-small"><strong>Chakra:</strong> Root (grounding, power)</p>
                  <p className="rd-small"><strong>Best professions:</strong> Executives, Business Owners, Lawyers, Judges</p>
                </div>
              </div>
            </div>
          </div>

          {/* Number 9 */}
          <div className="rd-card rd-card--warn">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">9</div>
              <div className="flex-1">
                <h3>Birth Number 9: Red &amp; Maroon</h3>
                <div className="flex gap-2 mb-3">
                  <span className="rd-swatch" style={{ background: '#b02a20' }} aria-hidden="true"></span>
                  <span className="rd-swatch" style={{ background: '#7f1d1d' }} aria-hidden="true"></span>
                  <span className="rd-swatch" style={{ background: '#be123c' }} aria-hidden="true"></span>
                </div>
                <p className="rd-small"><strong>Vibrational Quality:</strong> Completion, wisdom, compassion, service, transformation</p>
                <div className="rd-card rd-card--warn space-y-2">
                  <p className="rd-small"><strong>When to wear:</strong> Ending situations, service work, wisdom-sharing</p>
                  <p className="rd-small"><strong>Chakra:</strong> Crown (spirituality, completion)</p>
                  <p className="rd-small"><strong>Best professions:</strong> Healers, Teachers, Social Activists, Therapists</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Calculator CTA */}
        <div className="rd-card rd-card--dark mt-8 text-center">
          <h3> Don&apos;t Know Your Birth Number?</h3>
          <p>Calculate your Life Path Number and discover your lucky colors instantly</p>
          <Link
            href="/tools/life-path-number"
            className="rd-btn">
            Calculate Your Birth Number →
          </Link>
        </div>
      </section>

      <SectionDivider />

      {/* Section 3: Color Psychology */}
      <section id="color-vibrations">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Eye className="w-5 h-5" />
          </span>
          Color Psychology &amp; Vibrations
        </h2>

        <p>
          Understanding color science amplifies your results. Each color operates at a specific frequency that influences your mind, body, and energy field.
        </p>


        {/* Color Spectrum Table */}
        <div className="mb-8">
          <ReadingTable>
            <thead>
              <tr>
                <th>Color</th>
                <th>Vibration</th>
                <th>Energy</th>
                <th>Effect</th>
              </tr>
            </thead>
            <tbody>
              {[
                { color: 'Red', swatch: '#c0392b', vibration: '430-480 THz', energy: 'Intense', effect: 'Stimulates, activates' },
                { color: 'Orange', swatch: '#d9772b', vibration: '480-510 THz', energy: 'Energetic', effect: 'Uplifts, encourages' },
                { color: 'Yellow', swatch: '#e5bd3c', vibration: '510-540 THz', energy: 'Bright', effect: 'Clarifies, illuminates' },
                { color: 'Green', swatch: '#4b8b4f', vibration: '540-580 THz', energy: 'Balanced', effect: 'Heals, balances' },
                { color: 'Blue', swatch: '#3d6c9e', vibration: '580-620 THz', energy: 'Calm', effect: 'Soothes, clarifies' },
                { color: 'Purple', swatch: '#7a4f9a', vibration: '620-750 THz', energy: 'Spiritual', effect: 'Elevates, transforms' },
              ].map((row, i) => (
                <tr key={i}>
                  <td>
                    <span className="rd-swatch" style={{ background: row.swatch }}></span>
                    {row.color}
                  </td>
                  <td>{row.vibration}</td>
                  <td>{row.energy}</td>
                  <td>{row.effect}</td>
                </tr>
              ))}
            </tbody>
          </ReadingTable>
        </div>

        {/* Chakra Color Connection */}
        <div className="rd-card">
          <h3 className="flex items-center gap-2">
            <Crown className="w-5 h-5" />
            Chakra-Color Connection
          </h3>
          <p>Each color aligns with a specific chakra (energy center):</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { chakra: 'Root', color: 'Red', swatch: '#c0392b', effect: 'Safety, grounding' },
              { chakra: 'Sacral', color: 'Orange', swatch: '#d9772b', effect: 'Creativity, flow' },
              { chakra: 'Solar Plexus', color: 'Yellow', swatch: '#e5bd3c', effect: 'Power, confidence' },
              { chakra: 'Heart', color: 'Green/Pink', swatch: '#4b8b4f', effect: 'Love, healing' },
              { chakra: 'Throat', color: 'Blue', swatch: '#3d6c9e', effect: 'Communication, truth' },
              { chakra: 'Third Eye', color: 'Indigo', swatch: '#3f3f86', effect: 'Intuition, vision' },
              { chakra: 'Crown', color: 'Violet/White', swatch: '#9674b4', effect: 'Spirituality, connection' },
            ].map((item, i) => (
              <div key={i} className="rd-card">
                <div className="flex items-center gap-2 mb-2">
                  <span className="rd-swatch" style={{ background: item.swatch }}></span>
                  <span className="rd-small">{item.chakra}</span>
                </div>
                <p className="rd-small">{item.effect}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 4: How to Wear */}
      <section id="how-to-wear">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Shirt className="w-5 h-5" />
          </span>
          How to Wear Your Lucky Color
        </h2>

        <p>
          Strategic color wearing amplifies results. There are multiple methods to incorporate your lucky color into daily life.
        </p>


        {/* 4 Methods */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Method 1: Clothing */}
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="rd-seal rd-seal--l">
                <Shirt className="w-6 h-6" />
              </div>
              <div>
                <h3>Method 1: Clothing</h3>
                <p className="rd-small">Most Visible Impact</p>
              </div>
            </div>
            <ul className="space-y-2 mb-4">
              <li className="rd-small flex items-start gap-2">
                <Check className="w-4 h-4 mt-0.5" />
                Wear lucky color in shirts, pants, dresses
              </li>
              <li className="rd-small flex items-start gap-2">
                <Check className="w-4 h-4 mt-0.5" />
                Make it visible to yourself and others
              </li>
              <li className="rd-small flex items-start gap-2">
                <Check className="w-4 h-4 mt-0.5" />
                30-minute exposure = measurable energy shift
              </li>
            </ul>
            <p className="rd-card"><strong>Best for:</strong> Important meetings, interviews, high-stakes situations</p>
          </div>

          {/* Method 2: Accessories */}
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="rd-seal rd-seal--l">
                <Gift className="w-6 h-6" />
              </div>
              <div>
                <h3>Method 2: Accessories</h3>
                <p className="rd-small">Subtle but Powerful</p>
              </div>
            </div>
            <ul className="space-y-2 mb-4">
              <li className="rd-small flex items-start gap-2">
                <Check className="w-4 h-4 mt-0.5" />
                Lucky color scarf, tie, belt
              </li>
              <li className="rd-small flex items-start gap-2">
                <Check className="w-4 h-4 mt-0.5" />
                Jewelry, shoes, or socks
              </li>
              <li className="rd-small flex items-start gap-2">
                <Check className="w-4 h-4 mt-0.5" />
                Phone case or bag
              </li>
            </ul>
            <p className="rd-card"><strong>Best for:</strong> Daily wear, work environments, consistent energy</p>
          </div>

          {/* Method 3: Home & Environment */}
          <div className="rd-card rd-card--good">
            <div className="flex items-center gap-3 mb-4">
              <div className="rd-seal rd-seal--l">
                <Home className="w-6 h-6" />
              </div>
              <div>
                <h3>Method 3: Home &amp; Environment</h3>
                <p className="rd-small rd-yes">Surround Yourself</p>
              </div>
            </div>
            <ul className="space-y-2 mb-4">
              <li className="rd-small flex items-start gap-2">
                <Check className="rd-yes w-4 h-4 mt-0.5" />
                Paint accent wall in lucky color
              </li>
              <li className="rd-small flex items-start gap-2">
                <Check className="rd-yes w-4 h-4 mt-0.5" />
                Add plants/flowers in your color
              </li>
              <li className="rd-small flex items-start gap-2">
                <Check className="rd-yes w-4 h-4 mt-0.5" />
                Decorate workspace with color
              </li>
            </ul>
            <p className="rd-card"><strong>Best for:</strong> Long-term energy work, workspace optimization</p>
          </div>

          {/* Method 4: Meditation */}
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="rd-seal rd-seal--l">
                <Eye className="w-6 h-6" />
              </div>
              <div>
                <h3>Method 4: Meditation</h3>
                <p className="rd-small">Chakra Alignment</p>
              </div>
            </div>
            <ul className="space-y-2 mb-4">
              <li className="rd-small flex items-start gap-2">
                <Check className="w-4 h-4 mt-0.5" />
                Visualize lucky color surrounding you
              </li>
              <li className="rd-small flex items-start gap-2">
                <Check className="w-4 h-4 mt-0.5" />
                Imagine breathing in the color
              </li>
              <li className="rd-small flex items-start gap-2">
                <Check className="w-4 h-4 mt-0.5" />
                5-10 minutes daily practice
              </li>
            </ul>
            <p className="rd-card"><strong>Best for:</strong> Spiritual development, deep alignment</p>
          </div>
        </div>

        <HighlightBox type="important">
          <p>Hidden Colors Work Too</p>
          <p>
            Even hidden colors (underwear, socks) work because they affect YOUR energy, regardless of visibility. If your job requires a specific uniform, wear your lucky color in accessories or underneath.
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 5: Weekly Colors */}
      <section id="weekly-colors">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Calendar className="w-5 h-5" />
          </span>
          Colors by Day of Week
        </h2>

        <p>
          Each day has a planetary color connection. Combine your lucky color with daily colors for maximum effect.
        </p>


        {/* Weekly Color Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { day: 'Sunday', icon: <Sun className="w-5 h-5" />, color: 'Red/Gold', planet: 'Sun', energy: 'Power, vitality', swatch: '#c0392b', best: 'Leadership, authority' },
            { day: 'Monday', icon: <Moon className="w-5 h-5" />, color: 'White/Silver', planet: 'Moon', energy: 'Emotion, intuition', swatch: '#e4e1da', best: 'Reflection, nurturing' },
            { day: 'Tuesday', icon: <Flame className="w-5 h-5" />, color: 'Red/Orange', planet: 'Mars', energy: 'Action, energy', swatch: '#d9772b', best: 'Courage, action' },
            { day: 'Wednesday', icon: <MessageCircle className="w-5 h-5" />, color: 'Green/Yellow', planet: 'Mercury', energy: 'Communication', swatch: '#4b8b4f', best: 'Meetings, writing' },
            { day: 'Thursday', icon: <TrendingUp className="w-5 h-5" />, color: 'Blue', planet: 'Jupiter', energy: 'Expansion, luck', swatch: '#3d6c9e', best: 'Opportunities' },
            { day: 'Friday', icon: <Heart className="w-5 h-5" />, color: 'Pink/Green', planet: 'Venus', energy: 'Love, beauty', swatch: '#d9829a', best: 'Relationships' },
            { day: 'Saturday', icon: <BookOpen className="w-5 h-5" />, color: 'Purple/Black', planet: 'Saturn', energy: 'Discipline', swatch: '#5f3a80', best: 'Study, meditation' },
          ].map((item, i) => (
            <div key={i} className="rd-card">
              <div className="flex items-center gap-2 mb-3">
                <span className="rd-swatch" style={{ background: item.swatch }}>
                  {item.icon}
                </span>
                <span>{item.day}</span>
              </div>
              <p className="rd-small"><strong>Color:</strong> {item.color}</p>
              <p className="rd-small"><strong>Planet:</strong> {item.planet}</p>
              <p className="rd-small"><strong>Best for:</strong> {item.best}</p>
            </div>
          ))}
        </div>

        {/* Example Strategy */}
        <div className="rd-card">
          <h3 className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            Example Weekly Strategy for Birth Number 3 (Yellow)
          </h3>
          <div className="grid md:grid-cols-4 gap-3">
            <div className="rd-card text-center">
              <p className="rd-small">Monday</p>
              <span className="rd-swatch rd-swatch--mid" style={{ background: '#e5e7eb' }} aria-hidden="true"></span>
              <p className="rd-small">White (balance)</p>
            </div>
            <div className="rd-card text-center">
              <p className="rd-small">Wednesday</p>
              <span className="rd-swatch rd-swatch--mid" style={{ background: '#e5bd3c' }} aria-hidden="true"></span>
              <p className="rd-small">Yellow (amplified!)</p>
            </div>
            <div className="rd-card text-center">
              <p className="rd-small">Friday</p>
              <span className="rd-swatch rd-swatch--mid" style={{ background: '#e08a45' }} aria-hidden="true"></span>
              <p className="rd-small">Orange (creativity)</p>
            </div>
            <div className="rd-card text-center">
              <p className="rd-small">Everyday</p>
              <span className="rd-swatch rd-swatch--mid" style={{ background: '#e5bd3c' }} aria-hidden="true"></span>
              <p className="rd-small">Base color: Yellow</p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 6: Color Combinations */}
      <section id="combinations">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Layers className="w-5 h-5" />
          </span>
          Color Combinations &amp; Strategy
        </h2>

        <p>
          Advanced users combine colors for specific goals. Use these strategic combinations for targeted results.
        </p>

        {/* Combination Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Wealth */}
          <div className="rd-card rd-card--good">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="rd-yes w-6 h-6" />
              <h3>Wealth Attraction</h3>
            </div>
            <div className="flex justify-center gap-2 mb-4">
              <div className="text-center">
                <span className="rd-swatch rd-swatch--l rd-swatch--mid" style={{ background: '#111827' }} aria-hidden="true"></span>
                <span className="rd-small">Black</span>
              </div>
              <span>+</span>
              <div className="text-center">
                <span className="rd-swatch rd-swatch--l rd-swatch--mid" style={{ background: '#4b8b4f' }} aria-hidden="true"></span>
                <span className="rd-small">Green</span>
              </div>
              <span>+</span>
              <div className="text-center">
                <span className="rd-swatch rd-swatch--l rd-swatch--mid" style={{ background: '#d9ac2c' }} aria-hidden="true"></span>
                <span className="rd-small">Gold</span>
              </div>
            </div>
            <ul className="space-y-1 mb-3">
              <li>• Black = Power &amp; authority</li>
              <li>• Green = Growth &amp; prosperity</li>
              <li>• Gold = Wealth &amp; abundance</li>
            </ul>
            <p className="rd-card"><strong>Wear:</strong> Business meetings, financial decisions</p>
          </div>

          {/* Love */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-6 h-6" />
              <h3>Love &amp; Relationship</h3>
            </div>
            <div className="flex justify-center gap-2 mb-4">
              <div className="text-center">
                <span className="rd-swatch rd-swatch--l rd-swatch--mid" style={{ background: '#d9829a' }} aria-hidden="true"></span>
                <span className="rd-small">Pink</span>
              </div>
              <span>+</span>
              <div className="text-center">
                <span className="rd-swatch rd-swatch--l rd-swatch--mid" style={{ background: '#c0392b' }} aria-hidden="true"></span>
                <span className="rd-small">Red</span>
              </div>
              <span>+</span>
              <div className="text-center">
                <span className="rd-swatch rd-swatch--l rd-swatch--mid" style={{ background: '#ffffff' }} aria-hidden="true"></span>
                <span className="rd-small">White</span>
              </div>
            </div>
            <ul className="space-y-1 mb-3">
              <li>• Pink = Compassion</li>
              <li>• Red = Passion</li>
              <li>• White = Purity</li>
            </ul>
            <p className="rd-card"><strong>Wear:</strong> Important dates, relationship conversations</p>
          </div>

          {/* Spiritual */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-4">
              <Crown className="w-6 h-6" />
              <h3>Spiritual Growth</h3>
            </div>
            <div className="flex justify-center gap-2 mb-4">
              <div className="text-center">
                <span className="rd-swatch rd-swatch--l rd-swatch--mid" style={{ background: '#7a4f9a' }} aria-hidden="true"></span>
                <span className="rd-small">Purple</span>
              </div>
              <span>+</span>
              <div className="text-center">
                <span className="rd-swatch rd-swatch--l rd-swatch--mid" style={{ background: '#ffffff' }} aria-hidden="true"></span>
                <span className="rd-small">White</span>
              </div>
              <span>+</span>
              <div className="text-center">
                <span className="rd-swatch rd-swatch--l rd-swatch--mid" style={{ background: '#3f3f86' }} aria-hidden="true"></span>
                <span className="rd-small">Indigo</span>
              </div>
            </div>
            <ul className="space-y-1 mb-3">
              <li>• Purple = Spirituality</li>
              <li>• White = Clarity</li>
              <li>• Indigo = Deep wisdom</li>
            </ul>
            <p className="rd-card"><strong>Wear:</strong> Meditation, spiritual practice, retreats</p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Stats Card */}
      <StatsCard
        stats={[
          { label: 'Input', value: 'Date of birth' },
          { label: 'Based On', value: 'Chromotherapy' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      {/* Final CTA */}
      <div className="rd-card rd-card--dark text-center mt-10">
        <h3> Discover Your Lucky Color Today</h3>
        <p className="max-w-xl mx-auto">
          Find your personal color based on numerology and start amplifying your energy, attracting opportunities, and boosting your confidence.
        </p>
        <Link
          href="/tools/lucky-color"
          className="rd-btn">
          Calculate Your Lucky Color →
        </Link>
      </div>

      {/* Related Tools */}
      <div className="mt-12">
        <h3>Related Numerology Tools</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'Life Path Number', slug: 'life-path-number', desc: 'Your core vibration', icon: <Target className="w-5 h-5" /> },
            { name: 'Lucky Number', slug: 'lucky-number', desc: 'Numerical luck', icon: <Star className="w-5 h-5" /> },
            { name: 'Bhagyodaya Year', slug: 'bhagyodaya-year', desc: 'Yearly energy', icon: <Calendar className="w-5 h-5" /> },
            { name: 'Destiny Number', slug: 'destiny-number', desc: 'Name power', icon: <Compass className="w-5 h-5" /> },
          ].map((tool, i) => (
            <Link
              key={i}
              href={`/tools/${tool.slug}`}
              className="rd-card">
              <div className="flex items-center gap-3">
                <div className="rd-seal">
                  {tool.icon}
                </div>
                <div>
                  <h4>{tool.name}</h4>
                  <p className="rd-small">{tool.desc}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
