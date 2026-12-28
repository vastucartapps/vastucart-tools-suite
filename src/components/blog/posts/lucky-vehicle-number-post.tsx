'use client';

import React from 'react';
import { Link } from '@/i18n/navigation';
import { Car, Calculator, Shield, AlertTriangle, Star, Zap, Check, Crown, Sparkles, Lightbulb, Heart, Target, Gem, Eye, HandMetal, Flower2, Brain, AlertCircle, XCircle } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  BlogImage,
  StatsCard
} from '../blog-content';

interface LuckyVehicleNumberPostProps {
  locale: string;
}

export default function LuckyVehicleNumberPost({ locale }: LuckyVehicleNumberPostProps) {
  return (
    <article className="prose prose-lg max-w-none">
      {/* Opening Hook */}
      <div className="bg-gradient-to-r from-deepteal-50 to-warmaccent-50 rounded-2xl p-8 mb-10 border border-deepteal-100">
        <p className="text-xl md:text-2xl font-medium text-deepteal-800 mb-4 italic">
          &quot;Is my car&apos;s license plate number safe? Can I choose a better number?&quot;
        </p>
        <p className="text-gray-700 mb-4">
          Your <strong className="text-deepteal-700">Vehicle Number</strong> isn&apos;t random. Numerology adds it up and compares it with your birth date. What it can and cannot tell you:
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="bg-green-50 rounded-xl p-4 border border-green-200">
            <p className="text-green-700 font-medium flex items-center gap-2 mb-0">
              <Check className="w-5 h-5" />
              Whether the total agrees with your birth date
            </p>
          </div>
          <div className="bg-red-50 rounded-xl p-4 border border-red-200">
            <p className="text-red-700 font-medium flex items-center gap-2 mb-0">
              <XCircle className="w-5 h-5" />
              Whether a car is safe. No number can show that
            </p>
          </div>
        </div>
        <div className="bg-white/80 rounded-xl p-4 border border-warmaccent-200">
          <p className="text-warmaccent-700 font-semibold mb-0">
             No plate number is dangerous. Accidents come from speed, tiredness, distraction and poor upkeep, not from numbers.
          </p>
        </div>
      </div>

      {/* What You'll Learn */}
      <InfoCard title="What You&apos;ll Learn" variant="deepteal">
        <div className="grid md:grid-cols-2 gap-3">
          {[
            'Work out the total of your vehicle number',
            'See why no number is unsafe',
            'Understand what each number means',
            'Choose a lucky vehicle number',
            'Know the customs people follow for a new vehicle',
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-deepteal-600 flex-shrink-0" />
              <span className="text-sm text-gray-700">{item}</span>
            </div>
          ))}
        </div>
      </InfoCard>

      <SectionDivider />

      {/* Section 1: What is Lucky Vehicle Number */}
      <section id="what-is-lucky" className="mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-deepteal-800 mb-6 flex items-center gap-3">
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-warmaccent-100 text-warmaccent-600">
            <Car className="w-5 h-5" />
          </span>
          What is a Lucky Vehicle Number?
        </h2>

        <p className="text-gray-700 mb-6">
          Your <strong>Vehicle Number</strong> is the total of every letter and digit on your plate, reduced to a single number (1-9). Each number belongs to a planet.
        </p>

        {/* How It Works */}
        <div className="bg-gradient-to-br from-deepteal-50 to-deepteal-100 rounded-2xl p-6 mb-6 border border-deepteal-200">
          <h3 className="font-bold text-deepteal-800 text-lg mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-warmaccent-600" />
            How It Works
          </h3>
          <p className="text-gray-700 mb-4">The reading looks at:</p>
          <div className="grid md:grid-cols-2 gap-3">
            {[
              { icon: <Shield className="w-4 h-4" />, text: 'The total of the plate' },
              { icon: <Car className="w-4 h-4" />, text: 'The planet of that total' },
              { icon: <AlertTriangle className="w-4 h-4" />, text: 'Your birth number and Life Path' },
              { icon: <Target className="w-4 h-4" />, text: 'Whether those planets are friends' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 bg-white/70 rounded-lg p-2">
                <span className="text-deepteal-600">{item.icon}</span>
                <span className="text-sm text-gray-700">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Examples */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm text-center">
            <div className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-2">1</div>
            <p className="text-sm font-medium text-gray-800">Leadership</p>
            <p className="text-xs text-gray-600">Planet: Sun</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm text-center">
            <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-2">4</div>
            <p className="text-sm font-medium text-gray-800">Stability</p>
            <p className="text-xs text-gray-600">Planet: Rahu</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-amber-300 shadow-sm text-center border-2">
            <div className="w-10 h-10 bg-amber-500 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-2">8</div>
            <p className="text-sm font-medium text-gray-800">Power</p>
            <p className="text-xs text-gray-600">Planet: Saturn</p>
          </div>
        </div>

        {/* Hinglish Box */}
        <HighlightBox type="tip">
          <p className="font-bold text-deepteal-800 mb-2">समझें हिंदी में</p>
          <p className="text-gray-700 italic">
            &quot;Gaadi ke number ka jod dekha jaata hai aur use aapki janm tithi se milaya jaata hai. Koi bhi number khatarnak nahi hota. Suraksha seat belt, sahi speed aur achhi servicing se aati hai.&quot;
          </p>
          <p className="text-sm text-gray-600 mt-2">
            (The total of the vehicle number is compared with your birth date. No number is dangerous. Safety comes from seat belts, a sensible speed and good servicing.)
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 2: How to Calculate */}
      <section id="how-to-calculate" className="mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-deepteal-800 mb-6 flex items-center gap-3">
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-warmaccent-100 text-warmaccent-600">
            <Calculator className="w-5 h-5" />
          </span>
          How to Calculate Your Number
        </h2>

        <p className="text-gray-700 mb-6">
          Simple formula: <strong>Add all letters and digits on your license plate, reduce to a single number (1-9)</strong>. Use our <Link href="/tools/lucky-vehicle-number" className="text-warmaccent-600 hover:underline">Lucky Vehicle Number Calculator</Link> for instant results.
        </p>

        <BlogImage
          src="/images/blog/lucky-vehicle-number/process.webp"
          alt="Vehicle number calculation process"
          caption="Step-by-step process to find the total of your license plate"
        />

        {/* Calculation Examples */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Example 1 */}
          <div className="bg-gradient-to-br from-deepteal-50 to-deepteal-100 rounded-2xl p-6 border border-deepteal-200">
            <h3 className="font-bold text-deepteal-800 text-lg mb-3">Example 1: MH 02 AB 1234</h3>
            <div className="bg-white/80 rounded-xl p-4 font-mono text-sm space-y-2 border border-deepteal-100">
              <p className="text-gray-700">4 + 5 + 0 + 2 + 1 + 2 + 1 + 2 + 3 + 4 = <span className="text-deepteal-700 font-bold">24</span></p>
              <p className="text-gray-700">2 + 4 = <span className="text-deepteal-700 font-bold">6</span></p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <div className="w-10 h-10 bg-deepteal-600 text-white rounded-full flex items-center justify-center font-bold text-xl">6</div>
              <div>
                <p className="font-bold text-deepteal-800">Vehicle Number = 6</p>
                <p className="text-xs text-gray-600">Comfort and beauty (Venus)</p>
              </div>
            </div>
          </div>

          {/* Example 2 */}
          <div className="bg-gradient-to-br from-warmaccent-50 to-amber-50 rounded-2xl p-6 border border-warmaccent-200">
            <h3 className="font-bold text-warmaccent-800 text-lg mb-3">Example 2: DL 01 CD 5678</h3>
            <div className="bg-white/80 rounded-xl p-4 font-mono text-sm space-y-2 border border-warmaccent-100">
              <p className="text-gray-700">4 + 3 + 0 + 1 + 3 + 4 + 5 + 6 + 7 + 8 = <span className="text-warmaccent-700 font-bold">41</span></p>
              <p className="text-gray-700">4 + 1 = <span className="text-warmaccent-700 font-bold">5</span></p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <div className="w-10 h-10 bg-warmaccent-600 text-white rounded-full flex items-center justify-center font-bold text-xl">5</div>
              <div>
                <p className="font-bold text-warmaccent-800">Vehicle Number = 5</p>
                <p className="text-xs text-gray-600">Movement and trade (Mercury)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Step by Step */}
        <div className="bg-gradient-to-br from-cream-50 to-amber-50 rounded-2xl p-6 mb-6 border border-amber-200">
          <h3 className="font-bold text-amber-800 text-lg mb-4">Step-by-Step Process</h3>
          <div className="space-y-3">
            {[
              { step: 1, text: 'Give each letter its Chaldean value: A, I, J, Q, Y = 1; B, K, R = 2; C, G, L, S = 3; D, M, T = 4; E, H, N, X = 5; U, V, W = 6; O, Z = 7; F, P = 8' },
              { step: 2, text: 'Add these to the digits' },
              { step: 3, text: 'If two digits, add them again' },
              { step: 4, text: 'Reduce to single digit (1-9)' },
            ].map((item) => (
              <div key={item.step} className="flex items-center gap-3 bg-white/70 rounded-lg p-3">
                <div className="w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {item.step}
                </div>
                <p className="text-gray-700 text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Calculator CTA */}
        <div className="bg-gradient-to-r from-deepteal-600 to-warmaccent-600 rounded-2xl p-6 text-center text-white">
          <h3 className="text-xl font-bold mb-2"> Calculate Your Vehicle Number Luck</h3>
          <p className="text-deepteal-100 mb-4">See how your plate agrees with your birth date</p>
          <Link
            href="/tools/lucky-vehicle-number"
            className="inline-block bg-white text-deepteal-700 font-bold px-6 py-3 rounded-xl hover:bg-cream-50 transition-colors shadow-lg"
          >
            Check My Vehicle Number →
          </Link>
        </div>
      </section>

      <SectionDivider />

      <section id="safe-unsafe" className="mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-deepteal-800 mb-6 flex items-center gap-3">
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-warmaccent-100 text-warmaccent-600">
            <Shield className="w-5 h-5" />
          </span>
          Are Some Numbers Unsafe?
        </h2>

        <p className="text-gray-700 mb-6">
          No. We know of no accident record that shows one plate number to be more dangerous than another. Many websites call 3 or 9 unlucky for cars, but they give no evidence.
        </p>

        <p className="text-gray-700 mb-6">
          What numerology does compare is friendship. If the planet of your plate is a friend of the planets of your birth number and Life Path, the number is said to suit you. The same plate can suit one owner and not another.
        </p>

      </section>

      <SectionDivider />

      <section id="safety-numbers" className="mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-deepteal-800 mb-6 flex items-center gap-3">
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-warmaccent-100 text-warmaccent-600">
            <Star className="w-5 h-5" />
          </span>
          What Each Number Stands For
        </h2>

        <p className="text-gray-700 mb-6">
          These are the traditional meanings. None of them is a safety rating.
        </p>

        <BlogImage
          src="/images/blog/lucky-vehicle-number/process.webp"
          alt="Working out the total of a vehicle number"
          caption="Find the total first, then read its meaning"
        />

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
            <div key={row.num} className="flex items-center gap-4 bg-cream-50 rounded-xl p-4 border border-cream-300">
              <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-deepteal-600 text-white font-bold flex-shrink-0">{row.num}</div>
              <div>
                <p className="font-bold text-deepteal-800 mb-0">{row.planet}</p>
                <p className="text-sm text-gray-700 mb-0">{row.theme}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <SectionDivider />

      <section id="accident-prone" className="mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-deepteal-800 mb-6 flex items-center gap-3">
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-warmaccent-100 text-warmaccent-600">
            <AlertTriangle className="w-5 h-5" />
          </span>
          What Really Prevents Accidents
        </h2>

        <p className="text-gray-700 mb-6">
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
      <section id="remedies" className="mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-deepteal-800 mb-6 flex items-center gap-3">
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-warmaccent-100 text-warmaccent-600">
            <Sparkles className="w-5 h-5" />
          </span>
          Customs for a New Vehicle
        </h2>

        <p className="text-gray-700 mb-6">
          Many families follow these customs. They are a matter of faith and do not replace careful driving.
        </p>

        <BlogImage
          src="/images/blog/lucky-vehicle-number/remedy.webp"
          alt="Customs for a new vehicle"
          caption="Follow the ones that mean something to you"
        />

        {/* Remedy Cards */}
        <div className="space-y-4">
          {/* Remedy 1 */}
          <div className="bg-gradient-to-br from-warmaccent-50 to-amber-50 rounded-2xl p-6 border border-warmaccent-200">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-warmaccent-600 text-white shadow-md flex-shrink-0">
                <HandMetal className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-warmaccent-800 text-lg mb-1">Dashboard Deity</h3>
                <p className="text-sm text-gray-700 mb-3">A small idol or picture, fixed firmly where it does not block the view.</p>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div className="bg-white/70 rounded-lg p-2">
                    <p className="font-medium text-gray-800">Best</p>
                    <p className="text-xs text-gray-600">Hanuman, Durga</p>
                  </div>
                  <div className="bg-white/70 rounded-lg p-2">
                    <p className="font-medium text-gray-800">Cost</p>
                    <p className="text-xs text-gray-600">₹100-500</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 2 */}
          <div className="bg-gradient-to-br from-deepteal-50 to-deepteal-100 rounded-2xl p-6 border border-deepteal-200">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-deepteal-600 text-white shadow-md flex-shrink-0">
                <Eye className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-deepteal-800 text-lg mb-1">A Sacred Symbol</h3>
                <p className="text-sm text-gray-700 mb-3">A small symbol inside the car. Keep the windscreen and the number plate clear.</p>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div className="bg-white/70 rounded-lg p-2">
                    <p className="font-medium text-gray-800">Best</p>
                    <p className="text-xs text-gray-600">Om, Swastika, Eye symbol</p>
                  </div>
                  <div className="bg-white/70 rounded-lg p-2">
                    <p className="font-medium text-gray-800">Cost</p>
                    <p className="text-xs text-gray-600">₹50-200</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 3 */}
          <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-6 border border-amber-200">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-amber-600 text-white shadow-md flex-shrink-0">
                <Target className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-amber-800 text-lg mb-1">A Chosen Number</h3>
                <p className="text-sm text-gray-700 mb-3">If you are buying a vehicle, you can ask for a number whose total suits your birth date.</p>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div className="bg-white/70 rounded-lg p-2">
                    <p className="font-medium text-gray-800">Best Numbers</p>
                    <p className="text-xs text-gray-600">See your result</p>
                  </div>
                  <div className="bg-white/70 rounded-lg p-2">
                    <p className="font-medium text-gray-800">Cost</p>
                    <p className="text-xs text-gray-600">Set by your transport office</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 4 */}
          <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-6 border border-violet-200">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-violet-600 text-white shadow-md flex-shrink-0">
                <Gem className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-violet-800 text-lg mb-1">Crystal or Stone</h3>
                <p className="text-sm text-gray-700 mb-3">Kept in the console, never loose under the seat near the pedals.</p>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div className="bg-white/70 rounded-lg p-2">
                    <p className="font-medium text-gray-800">Best</p>
                    <p className="text-xs text-gray-600">Black Tourmaline, Clear Quartz</p>
                  </div>
                  <div className="bg-white/70 rounded-lg p-2">
                    <p className="font-medium text-gray-800">Cost</p>
                    <p className="text-xs text-gray-600">₹300-1000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 5 - BEST */}
          <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 border-2 border-green-400">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-green-600 text-white shadow-md flex-shrink-0">
                <Brain className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-green-800 text-lg mb-1 flex items-center gap-2">
                  Mindful Driving
                  <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full">MOST USEFUL</span>
                </h3>
                <p className="text-sm text-gray-700 mb-3">This one really does make journeys safer.</p>
                <div className="grid md:grid-cols-2 gap-2 mb-3">
                  {['Practice defensive driving', 'Meditation before travel', 'Gratitude for safe journeys', 'Conscious awareness on road'].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm bg-white/70 rounded-lg p-2">
                      <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div className="bg-white/70 rounded-lg p-2">
                    <p className="font-medium text-gray-800">Cost</p>
                    <p className="text-xs text-green-600 font-bold">FREE</p>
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
      <div className="bg-gradient-to-r from-deepteal-600 to-warmaccent-600 rounded-2xl p-8 text-center text-white mt-10">
        <h3 className="text-2xl font-bold mb-3"> Check Your Vehicle Number Now</h3>
        <p className="text-deepteal-100 mb-6 max-w-xl mx-auto">
          See what your plate adds up to and how it agrees with your birth date.
        </p>
        <Link
          href="/tools/lucky-vehicle-number"
          className="inline-block bg-white text-deepteal-700 font-bold px-8 py-4 rounded-xl hover:bg-cream-50 transition-colors shadow-lg text-lg"
        >
          Check My Vehicle Number →
        </Link>
      </div>

      {/* Related Tools */}
      <div className="mt-12">
        <h3 className="text-xl font-bold text-deepteal-800 mb-6">Related Numerology Tools</h3>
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
              className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm hover:shadow-md hover:border-deepteal-300 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-deepteal-100 text-deepteal-600 group-hover:bg-deepteal-600 group-hover:text-white transition-colors">
                  {tool.icon}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 group-hover:text-deepteal-700 transition-colors">{tool.name}</h4>
                  <p className="text-xs text-gray-600">{tool.desc}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
