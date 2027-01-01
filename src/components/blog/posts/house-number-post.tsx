import React from 'react';
import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import {
  Home,
  Calculator,
  Heart,
  Users,
  Star,
  Sparkles,
  TrendingUp,
  Shield,
  Compass,
  Lightbulb,
  AlertCircle,
  CheckCircle,
  Gem,
  Palette,
  DoorOpen,
  Baby,
  Activity,
  Crown,
  Zap,
  Moon,
  Sun,
  Target,
  Gift
} from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  StatsCard
} from '../blog-content';

interface HouseNumberPostProps {
  locale: string;
}

export default function HouseNumberPost({ locale }: HouseNumberPostProps) {
  const houseNumbers = [
    {
      number: 1,
      title: 'Independent Living',
      vibration: 'Leadership, independence, new beginnings',
      icon: Crown,
      atmosphere: 'Ambitious, forward-thinking, goal-oriented',
      bestFor: 'Single professionals, entrepreneurs, ambitious families',
      effects: [
        'Independence encouraged',
        'Leadership roles emerge',
        'Innovation and creativity',
        'Individual growth valued'
      ],
      challenges: 'May lack cooperation, family independence (people do their own thing)',
      status: 'neutral'
    },
    {
      number: 2,
      title: 'Partnership & Peace',
      vibration: 'Cooperation, harmony, partnership',
      icon: Heart,
      atmosphere: 'Peaceful, harmonious, cooperative',
      bestFor: 'Couples, small families, peacemakers',
      effects: [
        'Cooperation emphasized',
        'Harmony and balance',
        'Peace and sensitivity',
        'Relationship deepening'
      ],
      challenges: 'May lack initiative, boundaries can blur',
      status: 'neutral'
    },
    {
      number: 3,
      title: 'Creative Joyfulness',
      vibration: 'Creativity, joy, communication',
      icon: Sparkles,
      atmosphere: 'Cheerful, creative, social',
      bestFor: 'Artistic families, social people, creative professionals',
      effects: [
        'Creative expression',
        'Joyful atmosphere',
        'Social connections',
        'Fun and entertainment'
      ],
      challenges: 'Can be scattered, focus lacking, expenses increase',
      status: 'challenging'
    },
    {
      number: 4,
      title: 'Stability & Foundation',
      vibration: 'Stability, structure, hard work',
      icon: Shield,
      atmosphere: 'Practical, grounded, organized',
      bestFor: 'Families wanting stability, savers, builders',
      effects: [
        'Solid foundation',
        'Structure and order',
        'Security and stability',
        'Long-term thinking'
      ],
      challenges: 'Can feel rigid, resistance to change',
      status: 'best'
    },
    {
      number: 5,
      title: 'Freedom & Change',
      vibration: 'Freedom, change, adventure',
      icon: Compass,
      atmosphere: 'Dynamic, flexible, adventurous',
      bestFor: 'Adventurous families, travelers, people who move frequently',
      effects: [
        'Flexibility and adaptation',
        'Change embraced',
        'Adventure and variety',
        'Travel and movement'
      ],
      challenges: 'Can feel unstable, commitment difficult',
      status: 'challenging'
    },
    {
      number: 6,
      title: 'Family & Harmony',
      vibration: 'Family, responsibility, nurturing',
      icon: Home,
      atmosphere: 'Warm, welcoming, nurturing',
      bestFor: 'Families with children, caregivers, hospitality',
      effects: [
        'Strong family bonds',
        'Nurturing atmosphere',
        'Harmony and care',
        'Hospitality'
      ],
      challenges: 'May attract demanding people, sacrifice required',
      status: 'best',
      highlight: 'EXCELLENT for family homes'
    },
    {
      number: 7,
      title: 'Spirituality & Wisdom',
      vibration: 'Spirituality, introspection, wisdom',
      icon: Moon,
      atmosphere: 'Peaceful, introspective, spiritual',
      bestFor: 'Spiritual seekers, researchers, introverts',
      effects: [
        'Spiritual growth',
        'Introspection valued',
        'Wisdom sought',
        'Quiet contemplation'
      ],
      challenges: 'Can feel isolated, social withdrawal',
      status: 'neutral'
    },
    {
      number: 8,
      title: 'Abundance & Power',
      vibration: 'Abundance, power, success',
      icon: TrendingUp,
      atmosphere: 'Successful, powerful, prosperous',
      bestFor: 'Business owners, ambitious families, wealth-building',
      effects: [
        'Prosperity attraction',
        'Success energy',
        'Power and authority',
        'Material comfort'
      ],
      challenges: 'May attract jealousy, focus can become money-obsessed',
      status: 'best',
      highlight: 'HIGHEST for financial success'
    },
    {
      number: 9,
      title: 'Transformation & Completion',
      vibration: 'Completion, transformation, endings',
      icon: Zap,
      atmosphere: 'Transformational, philosophical, changing',
      bestFor: 'Spiritual seekers, people in transition, wisdom-focused',
      effects: [
        'Cycles complete',
        'Transformations occur',
        'Endings (moves, separations)',
        'Spiritual evolution'
      ],
      challenges: 'Can feel unstable, uncertainty about future',
      status: 'challenging'
    }
  ];

  const remedies = [
    {
      title: 'Color Enhancement',
      icon: Palette,
      description: 'Paint accent walls in color matching your house number',
      examples: ['#3: Yellow (creativity)', '#5: Blue (freedom, calm)', '#9: Red (completion, grounding)'],
      cost: '₹5,000-15,000'
    },
    {
      title: 'Numerology Plate',
      icon: Target,
      description: 'Place house number plate with lucky number additions',
      examples: ['Instead of House #3', 'Use House #36 (3+6=9)', 'Adds completion energy'],
      cost: '₹1,000-3,000'
    },
    {
      title: 'Crystal Grid',
      icon: Gem,
      description: 'Create crystal grid matching house number’s element',
      examples: ['#3: Citrine (creativity)', '#5: Moonstone (flexibility)', '#9: Red Jasper (grounding)'],
      cost: '₹500-2,000'
    },
    {
      title: 'Entrance Adjustment',
      icon: DoorOpen,
      description: 'Enhance main entrance with lucky elements',
      examples: ['Lucky plant (harmony)', 'Protective symbol (Om/Swastika)', 'Welcoming mat in house color'],
      cost: '₹500-2,000'
    },
    {
      title: 'Conscious Living',
      icon: Lightbulb,
      description: 'Most powerful remedy through intention',
      examples: ['Set clear intentions', 'Treat home with respect', 'Practice gratitude regularly'],
      cost: 'FREE'
    }
  ];

  return (
    <article>
      {/* Introduction */}
      <div className="rd-card mb-12">
        <p>
          <strong>&quot;Why does this home feel so welcoming while another feels heavy? Is it just decoration?&quot;</strong>
        </p>
        <p>
          According to numerology, <strong>your house number carries vibrational energy that directly influences family harmony, health, and happiness.</strong>
        </p>
        <p>
          Your <Link href="/tools/house-number">House Number</Link> isn&apos;t random. Every digit vibrates at a frequency that either:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="rd-card rd-card--good">
            <p className="rd-yes flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Attracts harmony, peace, prosperity, family bonding
            </p>
          </div>
          <div className="rd-card rd-card--warn">
            <p className="rd-no flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Attracts conflict, stress, health issues, separation
            </p>
          </div>
        </div>
      </div>


      {/* Stats Card */}
      <StatsCard
        stats={[
          { label: 'Best for Family', value: '#6' },
          { label: 'Best for Wealth', value: '#8' },
          { label: 'Best for Stability', value: '#4' },
          { label: 'Calculator', value: 'FREE' },
        ]}
      />

      <HighlightBox type="tip">
        <p>Think About It:</p>
        <ul className="space-y-2">
          <li>• Some homes feel instantly warm and welcoming</li>
          <li>• Others feel tense or draining despite beautiful décor</li>
          <li>• Some families thrive in their homes. Others struggle.</li>
          <li>• Guests feel comfortable in some houses, anxious in others</li>
        </ul>
        <p className="mt-3">This isn&apos;t coincidence. It&apos;s the home&apos;s numerological vibration.</p>
      </HighlightBox>

      <SectionDivider />

      {/* Section 1: What is House Number */}
      <section id="what-is">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Home className="w-5 h-5" />
          </span>
          What is Your House Number?
        </h2>

        <p>
          Your <strong>House Number</strong> is calculated by reducing your address digits to a single number (1-9). Your home&apos;s address number vibrates at a frequency that influences everyone living in it.
        </p>


        <InfoCard title="How It Works">
          <div className="space-y-4">
            <p>Think of your house number like:</p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="rd-card text-center">
                <p> Radio Frequency</p>
                <p className="rd-small">Your house broadcasts a specific energy</p>
              </div>
              <div className="rd-card text-center">
                <p> Magnetic Field</p>
                <p className="rd-small">People are attracted to or repelled by it</p>
              </div>
              <div className="rd-card text-center">
                <p> Family Weather</p>
                <p className="rd-small">The vibe inside the home</p>
              </div>
            </div>
          </div>
        </InfoCard>

        <InfoCard title="The Logic">
          <p>A house isn&apos;t just walls and furniture. It&apos;s an energetic entity with:</p>
          <FeatureList
            items={[
              'Personality (based on its number)',
              'Influence (on residents\' lives)',
              'Purpose (what it attracts)',
              'Challenges (what it requires)'
            ]}
            variant="check"
          />
          <p className="mt-4">When you align with your house&apos;s vibration, you thrive. When you resist it, you struggle.</p>
        </InfoCard>

        <div className="rd-card my-8">
          <h4>Hinglish Reality</h4>
          <p>
            &quot;House number matlab aapke ghar ki personality. Agar number acha hai toh family khush rehti hai, property value badhti hai, visitors welcome feel karte hain. Agar challenging number hai toh adjustments zaroori hote hain.&quot;
          </p>
          <p className="rd-small mt-2">
            (Translation: House number is your home&apos;s personality. If the number is good, family is happy, property value increases, visitors feel welcome. If challenging, adjustments are necessary.)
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
          How to Calculate
        </h2>

        <p>
          Simple formula: <strong>Add all digits in address, reduce to single number (1-9).</strong>
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="rd-card">
            <h4>Example 1: House #123</h4>
            <div className="rd-card text-center">
              <p>1 + 2 + 3 = <span className="rd-big">6</span></p>
            </div>
            <p className="rd-small mt-2 text-center">Harmony, family, caring</p>
          </div>
          <div className="rd-card">
            <h4>Example 2: House #5678</h4>
            <div className="rd-card text-center">
              <p>5+6+7+8 = 26 → 2+6 = <span className="rd-big">8</span></p>
            </div>
            <p className="rd-small mt-2 text-center">Power, abundance, strength</p>
          </div>
          <div className="rd-card">
            <h4>Example 3: House #999</h4>
            <div className="rd-card text-center">
              <p>9+9+9 = 27 → 2+7 = <span className="rd-big">9</span></p>
            </div>
            <p className="rd-small mt-2 text-center">Completion, wisdom, transformation</p>
          </div>
        </div>

        <HighlightBox type="important">
          <p>What to Include:</p>
          <div className="space-y-2">
            <p><strong>Include:</strong> Street address numbers only (not apartment number)</p>
            <p><strong>Example:</strong> House #42 → 4 + 2 = 6</p>
            <p><strong>Ignore:</strong> Letters, street name, city name</p>
          </div>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 3: The 9 House Numbers */}
      <section id="nine-houses">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          The 9 House Numbers Explained
        </h2>

        <p>
          Each house number creates a unique family environment. Understanding your home&apos;s vibration helps you thrive.
        </p>


        <div className="space-y-6 mt-8">
          {houseNumbers.map((house) => {
            const IconComponent = house.icon;

            return (
              <div key={house.number} className="rd-card">
                <div className="flex items-start gap-4">
                  <div className="rd-seal rd-seal--l">
                    <span className="rd-big">{house.number}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3>
                        House Number {house.number}: {house.title}
                      </h3>
                      {house.status === 'best' && (
                        <span className="rd-chip">
                           {house.highlight || 'TOP CHOICE'}
                        </span>
                      )}
                      {house.status === 'challenging' && (
                        <span className="rd-chip">
                           Needs Enhancement
                        </span>
                      )}
                    </div>
                    <p className="rd-small flex items-center gap-2">
                      <IconComponent className="w-4 h-4" />
                      {house.vibration}
                    </p>
                    <div className="rd-card space-y-3">
                      <div>
                        <p className="rd-small">Family Effect:</p>
                        <div className="flex flex-wrap gap-2">
                          {house.effects.map((effect, idx) => (
                            <span key={idx} className="rd-chip">
                               {effect}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="rd-small grid md:grid-cols-2 gap-3">
                        <div>
                          <p>Atmosphere:</p>
                          <p>{house.atmosphere}</p>
                        </div>
                        <div>
                          <p>Best For:</p>
                          <p>{house.bestFor}</p>
                        </div>
                      </div>
                      <div className="rd-card">
                        <p className="rd-small">
                          <strong>Challenges:</strong> {house.challenges}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <SectionDivider />

      {/* Section 4: Family Impact */}
      <section id="family-impact">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Users className="w-5 h-5" />
          </span>
          House Energy & Family Impact
        </h2>

        <p>
          Your house number influences residents&apos; lives in specific ways across relationships, parenting, and health.
        </p>


        {/* Marriage & Relationships Table */}
        <div className="mb-8">
          <h3 className="flex items-center gap-2">
            <Heart className="w-5 h-5" />
            Marriage & Relationships
          </h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>House #</th>
                  <th>Relationship Impact</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { num: 1, impact: 'Independence (may keep distance)' },
                  { num: 2, impact: 'Partnership (harmony, closeness)' },
                  { num: 3, impact: 'Fun (playful, entertaining)' },
                  { num: 4, impact: 'Stability (solid, committed)' },
                  { num: 5, impact: 'Freedom (flexibility, space)' },
                  { num: 6, impact: 'Nurturing (caring, bonded)' },
                  { num: 7, impact: 'Spiritual (deep connection)' },
                  { num: 8, impact: 'Supportive (ambitious together)' },
                  { num: 9, impact: 'Transforming (growing together)' }
                ].map((row, idx) => (
                  <tr key={row.num}>
                    <td>{row.num}</td>
                    <td>{row.impact}</td>
                  </tr>
                ))}
              </tbody>
            </ReadingTable>
          </div>
        </div>

        {/* Children & Parenting Table */}
        <div className="mb-8">
          <h3 className="flex items-center gap-2">
            <Baby className="w-5 h-5" />
            Children & Parenting
          </h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>House #</th>
                  <th>Children Thrive In</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { num: 1, trait: 'Independent thinking' },
                  { num: 2, trait: 'Sensitive, cooperative' },
                  { num: 3, trait: 'Creative, expressive' },
                  { num: 4, trait: 'Responsible, grounded' },
                  { num: 5, trait: 'Adventurous, flexible' },
                  { num: 6, trait: 'Bonded, caring, secure' },
                  { num: 7, trait: 'Spiritual, introspective' },
                  { num: 8, trait: 'Ambitious, successful' },
                  { num: 9, trait: 'Wisdom, transformation' }
                ].map((row, idx) => (
                  <tr key={row.num}>
                    <td>{row.num}</td>
                    <td>{row.trait}</td>
                  </tr>
                ))}
              </tbody>
            </ReadingTable>
          </div>
        </div>

        {/* Health & Wellness Table */}
        <div className="mb-8">
          <h3 className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Health & Wellness
          </h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>House #</th>
                  <th>Health Pattern</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { num: 1, pattern: 'Physical vitality' },
                  { num: 2, pattern: 'Emotional sensitivity' },
                  { num: 3, pattern: 'Respiratory/communication' },
                  { num: 4, pattern: 'Bone/structural issues' },
                  { num: 5, pattern: 'Nervous system' },
                  { num: 6, pattern: 'Heart/family stress' },
                  { num: 7, pattern: 'Spiritual/anxiety' },
                  { num: 8, pattern: 'Vitality & strength' },
                  { num: 9, pattern: 'Transformation healing' }
                ].map((row, idx) => (
                  <tr key={row.num}>
                    <td>{row.num}</td>
                    <td>{row.pattern}</td>
                  </tr>
                ))}
              </tbody>
            </ReadingTable>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Best & Worst */}
      <section id="best-worst">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <TrendingUp className="w-5 h-5" />
          </span>
          Best & Worst House Numbers
        </h2>

        {/* Best Numbers */}
        <h3> BEST House Numbers</h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="rd-card rd-card--good">
            <div className="flex items-center gap-2 mb-3">
              <span className="rd-seal">1</span>
              <h4>House #6</h4>
            </div>
            <p className="rd-small rd-yes">Family Harmony</p>
            <FeatureList
              items={['Perfect for families', 'Nurturing energy', 'Strong bonds', 'Hospitality flow']}
              variant="check"
            />
          </div>
          <div className="rd-card rd-card--good">
            <div className="flex items-center gap-2 mb-3">
              <span className="rd-seal">2</span>
              <h4>House #8</h4>
            </div>
            <p className="rd-small rd-yes">Abundance</p>
            <FeatureList
              items={['Prosperity attraction', 'Success energy', 'Financial growth', 'Material comfort']}
              variant="check"
            />
          </div>
          <div className="rd-card rd-card--good">
            <div className="flex items-center gap-2 mb-3">
              <span className="rd-seal">3</span>
              <h4>House #4</h4>
            </div>
            <p className="rd-small rd-yes">Stability</p>
            <FeatureList
              items={['Solid foundation', 'Security feeling', 'Long-term living', 'Strong bonds']}
              variant="check"
            />
          </div>
        </div>

        {/* Challenging Numbers */}
        <h3> CHALLENGING House Numbers</h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="rd-card">
            <h4>House #3</h4>
            <p className="rd-small">Scattered energy, entertainment focused (May overspend)</p>
          </div>
          <div className="rd-card">
            <h4>House #5</h4>
            <p className="rd-small">Unstable, change-focused (May move frequently)</p>
          </div>
          <div className="rd-card">
            <h4>House #9</h4>
            <p className="rd-small">Endings energy, incompleteness (May feel transient)</p>
          </div>
        </div>

        {/* Neutral Numbers */}
        <h3> NEUTRAL House Numbers</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="rd-card">
            <h4>House #1</h4>
            <p className="rd-small">Independence-focused but workable</p>
          </div>
          <div className="rd-card">
            <h4>House #2</h4>
            <p className="rd-small">Peace-focused but needs boundaries</p>
          </div>
          <div className="rd-card">
            <h4>House #7</h4>
            <p className="rd-small">Introspective but can isolate</p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 6: Enhancement & Remedies */}
      <section id="enhancement">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Gift className="w-5 h-5" />
          </span>
          Enhancement & Remedies
        </h2>

        <p>
          If your house number is challenging, enhance its energy with these common remedies.
        </p>


        <div className="space-y-6 mt-8">
          {remedies.map((remedy, index) => {
            const IconComponent = remedy.icon;
            return (
              <div key={index} className="rd-card">
                <div className="flex items-start gap-4">
                  <div className="rd-seal rd-seal--l">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3>
                      Remedy {index + 1}: {remedy.title}
                    </h3>
                    <p>{remedy.description}</p>
                    <div className="rd-card">
                      <div className="flex flex-wrap gap-2 mb-3">
                        {remedy.examples.map((example, idx) => (
                          <span key={idx} className="rd-chip">
                            {example}
                          </span>
                        ))}
                      </div>
                      <div className="rd-small flex gap-4">
                        <span>Cost: {remedy.cost}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <HighlightBox type="tip">
          <p>Most Powerful Remedy:</p>
          <p>
            <strong>Conscious Living</strong> costs nothing, and it is the one most people can start today.
            Set clear intentions for your home, treat it with respect, invite positive people, and practice gratitude regularly.
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Sun className="w-5 h-5" />
          </span>
          Conclusion: Sacred Home
        </h2>

        <div className="rd-card">
          <p>
            Your house number is your home&apos;s personality.
          </p>

          <p>It influences:</p>
          <FeatureList
            items={[
              'Family harmony',
              'Health and wellness',
              'Prosperity and success',
              'Relationships and bonding',
              'Everyone living in it'
            ]}
            variant="check"
          />

          <p>
            Some numbers are naturally harmonious (#6 for families, #8 for wealth). Others require awareness and enhancement (#3 needs focus, #9 needs grounding).
          </p>

          <div className="rd-card">
            <p>Once you understand your home&apos;s vibration, you can:</p>
            <ol className="space-y-2">
              <li><strong>1.</strong> Accept its natural gifts</li>
              <li><strong>2.</strong> Address its challenges</li>
              <li><strong>3.</strong> Enhance its energy</li>
              <li><strong>4.</strong> Create harmony within</li>
            </ol>
          </div>

          <p className="mt-6 text-center">
            Your home is more than a shelter. It&apos;s a living entity with wisdom to offer.
          </p>
        </div>
      </section>

      {/* CTA */}
      <div className="rd-card rd-card--dark mt-12 text-center">
        <h3> Discover Your House Number Meaning</h3>
        <p>Calculate your home&apos;s vibration and enhance family harmony</p>
        <Link
          href="/tools/house-number"
          className="rd-btn">
          Calculate Your House Number →
        </Link>
      </div>

      {/* Related Tools */}
      <div className="rd-card mt-12">
        <h3>Related Numerology Tools</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/tools/room-advisor" className="rd-card">
            <h4>Vastu Room Advisor</h4>
            <p className="rd-small">Room-by-room optimization</p>
          </Link>
          <Link href="/tools/lucky-color" className="rd-card">
            <h4>Lucky Color</h4>
            <p className="rd-small">Home color enhancement</p>
          </Link>
          <Link href="/tools/life-path-number" className="rd-card">
            <h4>Life Path Number</h4>
            <p className="rd-small">Personal alignment</p>
          </Link>
          <Link href="/tools/lo-shu-grid" className="rd-card">
            <h4>Lo Shu Grid</h4>
            <p className="rd-small">9 life areas</p>
          </Link>
        </div>
      </div>

      <div className="rd-card rd-card--dark my-10 text-center">
        <p className="rd-eye">Free Vastu Numerology Tool</p>
        <h3>Check Your House or Flat Number Free</h3>
        <p className="rd-small max-w-xl mx-auto">Include block letters, score compatibility against your birth date, compare two homes, and view practical Vastu remedies.</p>
        <Link href="/tools/house-number" className="rd-btn">
          Open House Number Calculator →
        </Link>
      </div>
    </article>
  );
}
