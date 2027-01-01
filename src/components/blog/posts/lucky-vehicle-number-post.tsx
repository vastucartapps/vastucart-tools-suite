import React from 'react';
import { Link } from '@/i18n/navigation';
import { Car, Calculator, Shield, AlertTriangle, Star, Zap, Check, Crown, Sparkles, Lightbulb, Heart, Target, Gem, Eye, HandMetal, Flower2, Brain, AlertCircle, XCircle } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  StatsCard
} from '../blog-content';

interface LuckyVehicleNumberPostProps {
  locale: string;
}

export default function LuckyVehicleNumberPost({ locale }: LuckyVehicleNumberPostProps) {
  return (
    <article>
      {/* Opening Hook */}
      <div className="rd-card mb-10">
        <p>
          &quot;Is my car&apos;s license plate number safe? Can I choose a better number?&quot;
        </p>
        <p>
          Your <strong>Vehicle Number</strong> isn&apos;t random. Numerology adds it up and compares it with your birth date. What it can and cannot tell you:
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="rd-card rd-card--good">
            <p className="rd-yes flex items-center gap-2">
              <Check className="w-5 h-5" />
              Whether the total agrees with your birth date
            </p>
          </div>
          <div className="rd-card rd-card--warn">
            <p className="rd-no flex items-center gap-2">
              <XCircle className="w-5 h-5" />
              Whether a car is safe. No number can show that
            </p>
          </div>
        </div>
        <div className="rd-card">
          <p>
             No plate number is dangerous. Accidents come from speed, tiredness, distraction and poor upkeep, not from numbers.
          </p>
        </div>
      </div>

      {/* What You'll Learn */}
      <InfoCard title="What You&apos;ll Learn">
        <div className="grid md:grid-cols-2 gap-3">
          {[
            'Work out the total of your vehicle number',
            'See why no number is unsafe',
            'Understand what each number means',
            'Choose a lucky vehicle number',
            'Know the customs people follow for a new vehicle',
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <Check className="w-4 h-4" />
              <span className="rd-small">{item}</span>
            </div>
          ))}
        </div>
      </InfoCard>

      <SectionDivider />

      {/* Section 1: What is Lucky Vehicle Number */}
      <section id="what-is-lucky">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Car className="w-5 h-5" />
          </span>
          What is a Lucky Vehicle Number?
        </h2>

        <p>
          Your <strong>Vehicle Number</strong> is the total of every letter and digit on your plate, reduced to a single number (1-9). Each number belongs to a planet.
        </p>

        {/* How It Works */}
        <div className="rd-card mb-6">
          <h3 className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            How It Works
          </h3>
          <p>The reading looks at:</p>
          <div className="grid md:grid-cols-2 gap-3">
            {[
              { icon: <Shield className="w-4 h-4" />, text: 'The total of the plate' },
              { icon: <Car className="w-4 h-4" />, text: 'The planet of that total' },
              { icon: <AlertTriangle className="w-4 h-4" />, text: 'Your birth number and Life Path' },
              { icon: <Target className="w-4 h-4" />, text: 'Whether those planets are friends' },
            ].map((item, i) => (
              <div key={i} className="rd-card flex items-center gap-2">
                <span>{item.icon}</span>
                <span className="rd-small">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Examples */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="rd-card text-center">
            <div className="rd-seal mx-auto mb-2">1</div>
            <p className="rd-small">Leadership</p>
            <p className="rd-small">Planet: Sun</p>
          </div>
          <div className="rd-card text-center">
            <div className="rd-seal mx-auto mb-2">4</div>
            <p className="rd-small">Stability</p>
            <p className="rd-small">Planet: Rahu</p>
          </div>
          <div className="rd-card text-center">
            <div className="rd-seal mx-auto mb-2">8</div>
            <p className="rd-small">Power</p>
            <p className="rd-small">Planet: Saturn</p>
          </div>
        </div>

        {/* Hinglish Box */}
        <HighlightBox type="tip">
          <p>समझें हिंदी में</p>
          <p>
            &quot;Gaadi ke number ka jod dekha jaata hai aur use aapki janm tithi se milaya jaata hai. Koi bhi number khatarnak nahi hota. Suraksha seat belt, sahi speed aur achhi servicing se aati hai.&quot;
          </p>
          <p className="rd-small mt-2">
            (The total of the vehicle number is compared with your birth date. No number is dangerous. Safety comes from seat belts, a sensible speed and good servicing.)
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
          How to Calculate Your Number
        </h2>

        <p>
          Simple formula: <strong>Add all letters and digits on your license plate, reduce to a single number (1-9)</strong>. Use our <Link href="/tools/lucky-vehicle-number">Lucky Vehicle Number Calculator</Link> for instant results.
        </p>


        {/* Calculation Examples */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Example 1 */}
          <div className="rd-card">
            <h3>Example 1: MH 02 AB 1234</h3>
            <div className="rd-card space-y-2">
              <p>4 + 5 + 0 + 2 + 1 + 2 + 1 + 2 + 3 + 4 = <span>24</span></p>
              <p>2 + 4 = <span>6</span></p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <div className="rd-seal">6</div>
              <div>
                <p>Vehicle Number = 6</p>
                <p className="rd-small">Comfort and beauty (Venus)</p>
              </div>
            </div>
          </div>

          {/* Example 2 */}
          <div className="rd-card">
            <h3>Example 2: DL 01 CD 5678</h3>
            <div className="rd-card space-y-2">
              <p>4 + 3 + 0 + 1 + 3 + 4 + 5 + 6 + 7 + 8 = <span>41</span></p>
              <p>4 + 1 = <span>5</span></p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <div className="rd-seal">5</div>
              <div>
                <p>Vehicle Number = 5</p>
                <p className="rd-small">Movement and trade (Mercury)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Step by Step */}
        <div className="rd-card mb-6">
          <h3>Step-by-Step Process</h3>
          <div className="space-y-3">
            {[
              { step: 1, text: 'Give each letter its Chaldean value: A, I, J, Q, Y = 1; B, K, R = 2; C, G, L, S = 3; D, M, T = 4; E, H, N, X = 5; U, V, W = 6; O, Z = 7; F, P = 8' },
              { step: 2, text: 'Add these to the digits' },
              { step: 3, text: 'If two digits, add them again' },
              { step: 4, text: 'Reduce to single digit (1-9)' },
            ].map((item) => (
              <div key={item.step} className="rd-card flex items-center gap-3">
                <div className="rd-seal">
                  {item.step}
                </div>
                <p className="rd-small">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Calculator CTA */}
        <div className="rd-card rd-card--dark text-center">
          <h3> Calculate Your Vehicle Number Luck</h3>
          <p>See how your plate agrees with your birth date</p>
          <Link
            href="/tools/lucky-vehicle-number"
            className="rd-btn">
            Check My Vehicle Number →
          </Link>
        </div>
      </section>

      <SectionDivider />

      <section id="safe-unsafe">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Shield className="w-5 h-5" />
          </span>
          Are Some Numbers Unsafe?
        </h2>

        <p>
          No. We know of no accident record that shows one plate number to be more dangerous than another. Many websites call 3 or 9 unlucky for cars, but they give no evidence.
        </p>

        <p>
          What numerology does compare is friendship. If the planet of your plate is a friend of the planets of your birth number and Life Path, the number is said to suit you. The same plate can suit one owner and not another.
        </p>

      </section>

      <SectionDivider />

      <section id="safety-numbers">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          What Each Number Stands For
        </h2>

        <p>
          These are the traditional meanings. None of them is a safety rating.
        </p>


        <div className="space-y-3 mt-6">
          {[
            { num: 1, planet: 'Sun', theme: 'Leadership and new beginnings' },
            { num: 2, planet: 'Moon', theme: 'Family and shared journeys' },
            { num: 3, planet: 'Jupiter', theme: 'Learning and long journeys' },
            { num: 4, planet: 'Rahu', theme: 'Order and daily work' },
            { num: 5, planet: 'Mercury', theme: 'Movement and trade' },
            { num: 6, planet: 'Venus', theme: 'Comfort and beauty' },
            { num: 7, planet: 'Ketu', theme: 'Quiet and pilgrimage' },
            { num: 8, planet: 'Saturn', theme: 'Patience and heavy work' },
            { num: 9, planet: 'Mars', theme: 'Energy and courage' },
          ].map((row) => (
            <div key={row.num} className="rd-card flex items-center gap-4">
              <div className="rd-seal">{row.num}</div>
              <div>
                <p>{row.planet}</p>
                <p className="rd-small">{row.theme}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <SectionDivider />

      <section id="accident-prone">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <AlertTriangle className="w-5 h-5" />
          </span>
          What Really Prevents Accidents
        </h2>

        <p>
          If your plate adds up to 3 or 9, you do not need to change it. These habits protect you with any number:
        </p>

        <FeatureList
          items={[
            'Wear a seat belt or helmet on every trip',
            'Keep to the speed limit and leave space ahead',
            'Never drive when tired or after drinking',
            'Keep the phone away while driving',
            'Check tyres, brakes and lights every month',
          ]}
          variant="check"
        />
      </section>

      <SectionDivider />

      {/* Section 6: Remedies */}
      <section id="remedies">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Sparkles className="w-5 h-5" />
          </span>
          Customs for a New Vehicle
        </h2>

        <p>
          Many families follow these customs. They are a matter of faith and do not replace careful driving.
        </p>


        {/* Remedy Cards */}
        <div className="space-y-4">
          {/* Remedy 1 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <HandMetal className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3>Dashboard Deity</h3>
                <p className="rd-small">A small idol or picture, fixed firmly where it does not block the view.</p>
                <div className="rd-small grid md:grid-cols-2 gap-3">
                  <div className="rd-card">
                    <p>Best</p>
                    <p className="rd-small">Hanuman, Durga</p>
                  </div>
                  <div className="rd-card">
                    <p>Cost</p>
                    <p className="rd-small">₹100-500</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 2 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Eye className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3>A Sacred Symbol</h3>
                <p className="rd-small">A small symbol inside the car. Keep the windscreen and the number plate clear.</p>
                <div className="rd-small grid md:grid-cols-2 gap-3">
                  <div className="rd-card">
                    <p>Best</p>
                    <p className="rd-small">Om, Swastika, Eye symbol</p>
                  </div>
                  <div className="rd-card">
                    <p>Cost</p>
                    <p className="rd-small">₹50-200</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 3 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Target className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3>A Chosen Number</h3>
                <p className="rd-small">If you are buying a vehicle, you can ask for a number whose total suits your birth date.</p>
                <div className="rd-small grid md:grid-cols-2 gap-3">
                  <div className="rd-card">
                    <p>Best Numbers</p>
                    <p className="rd-small">See your result</p>
                  </div>
                  <div className="rd-card">
                    <p>Cost</p>
                    <p className="rd-small">Set by your transport office</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 4 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Gem className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3>Crystal or Stone</h3>
                <p className="rd-small">Kept in the console, never loose under the seat near the pedals.</p>
                <div className="rd-small grid md:grid-cols-2 gap-3">
                  <div className="rd-card">
                    <p>Best</p>
                    <p className="rd-small">Black Tourmaline, Clear Quartz</p>
                  </div>
                  <div className="rd-card">
                    <p>Cost</p>
                    <p className="rd-small">₹300-1000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 5 - BEST */}
          <div className="rd-card rd-card--good">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Brain className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="flex items-center gap-2">
                  Mindful Driving
                  <span className="rd-chip">MOST USEFUL</span>
                </h3>
                <p className="rd-small">This one really does make journeys safer.</p>
                <div className="grid md:grid-cols-2 gap-2 mb-3">
                  {['Practice defensive driving', 'Meditation before travel', 'Gratitude for safe journeys', 'Conscious awareness on road'].map((item, i) => (
                    <div key={i} className="rd-card flex items-center gap-2">
                      <Check className="rd-yes w-4 h-4" />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="rd-small grid md:grid-cols-2 gap-3">
                  <div className="rd-card">
                    <p>Cost</p>
                    <p className="rd-small rd-yes">FREE</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Stats Card */}
      <StatsCard
        stats={[
          { label: 'Input', value: 'Number + birth date' },
          { label: 'Based On', value: 'Numerology' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      {/* Final CTA */}
      <div className="rd-card rd-card--dark text-center mt-10">
        <h3> Check Your Vehicle Number Now</h3>
        <p className="max-w-xl mx-auto">
          See what your plate adds up to and how it agrees with your birth date.
        </p>
        <Link
          href="/tools/lucky-vehicle-number"
          className="rd-btn">
          Check My Vehicle Number →
        </Link>
      </div>

      {/* Related Tools */}
      <div className="mt-12">
        <h3>Related Numerology Tools</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'Lucky Number', slug: 'lucky-number', desc: 'Personal luck', icon: <Star className="w-5 h-5" /> },
            { name: 'Lucky Mobile', slug: 'lucky-mobile-number', desc: 'Phone luck', icon: <Target className="w-5 h-5" /> },
            { name: 'House Number', slug: 'house-number', desc: 'Home luck', icon: <Heart className="w-5 h-5" /> },
            { name: 'Lucky Color', slug: 'lucky-color', desc: 'Energy boost', icon: <Sparkles className="w-5 h-5" /> },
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
