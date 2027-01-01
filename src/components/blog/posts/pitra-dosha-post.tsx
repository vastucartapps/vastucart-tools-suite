'use client';

import { Link } from '@/i18n/navigation';
import { Calculator, Users, Heart, Briefcase, Activity, AlertTriangle, CheckCircle, Sparkles, Shield, TrendingUp, Target } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  BlogImage,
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
        <h4 className="font-bold text-warmaccent-800 mb-2">Your Challenges May Not Be Yours Alone</h4>
        <p className="text-gray-700 text-sm">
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
        <h2 className="text-2xl md:text-3xl font-bold text-deepteal-800 mb-6 flex items-center gap-3">
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-warmaccent-100 text-warmaccent-600">
            <AlertTriangle className="w-5 h-5" />
          </span>
          What Is Pitra Dosha?
        </h2>

        <p className="text-gray-700 mb-6 leading-relaxed">
          <strong className="text-deepteal-700">Pitra = Ancestors. Dosha = Debt or Flaw.</strong>
        </p>

        <p className="text-gray-700 mb-6 leading-relaxed">
          Pitra Dosha is a <strong>karmic obligation inherited from your ancestors</strong>. In Vedic astrology, the
          universe operates on karma: good actions create positive karma, bad actions or unfulfilled duties create
          negative karma—and this karma doesn't disappear, it passes to the next generation.
        </p>

        <BlogImage
          src="/images/blog/pitra-dosha/concept.webp"
          alt="Pitra Dosha Ancestral Karma Concept"
          caption="Understanding ancestral debt: How your ancestor's unfulfilled karma becomes your responsibility to resolve"
        />

        <div className="bg-gradient-to-br from-warmaccent-50 to-orange-50 rounded-2xl p-6 border border-warmaccent-200 shadow-sm mb-6">
          <h3 className="font-bold text-warmaccent-800 text-lg mb-4">How Ancestral Debt Works</h3>
          <p className="text-gray-700 text-sm mb-4">
            If your ancestors broke promises, mistreated others, neglected responsibilities, died with unresolved
            conflicts, or betrayed someone's trust—their unpaid karma becomes YOUR burden.
          </p>
          <div className="bg-white/80 backdrop-blur rounded-xl p-4 border border-warmaccent-100">
            <p className="text-sm font-bold text-warmaccent-700 mb-2">Think of it like inherited financial debt:</p>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Your ancestor borrowed money but didn't repay</li>
              <li>• The debt gets passed to the next generation</li>
              <li>• You inherit the responsibility</li>
              <li>• The chain continues until someone pays it back</li>
            </ul>
          </div>
        </div>

        {/* Astrological Causes */}
        <div className="bg-gradient-to-br from-deepteal-50 to-deepteal-100 rounded-2xl p-6 border border-deepteal-200 shadow-sm mb-6">
          <h3 className="font-bold text-deepteal-800 text-lg mb-4">Astrological Causes of Pitra Dosha</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white/80 backdrop-blur rounded-xl p-4 border border-deepteal-100">
              <p className="font-bold text-deepteal-700 mb-2">1. Rahu/Ketu in 9th House</p>
              <p className="text-sm text-gray-700">Most common cause. Indicates unresolved ancestral issues in the dharma house.</p>
            </div>
            <div className="bg-white/80 backdrop-blur rounded-xl p-4 border border-deepteal-100">
              <p className="font-bold text-deepteal-700 mb-2">2. Debilitated Sun</p>
              <p className="text-sm text-gray-700">Sun in Libra (weakest). Weak father line, weak ancestral authority.</p>
            </div>
            <div className="bg-white/80 backdrop-blur rounded-xl p-4 border border-deepteal-100">
              <p className="font-bold text-deepteal-700 mb-2">3. Weak 9th House</p>
              <p className="text-sm text-gray-700">9th house = ancestors. Afflicted planets here indicate ancestral debt.</p>
            </div>
            <div className="bg-white/80 backdrop-blur rounded-xl p-4 border border-deepteal-100">
              <p className="font-bold text-deepteal-700 mb-2">4. Weak/Retrograde Jupiter</p>
              <p className="text-sm text-gray-700">Jupiter = dharma. Weak Jupiter means inability to complete ancestral duties.</p>
            </div>
          </div>
        </div>

        <HighlightBox type="tip">
          <p className="text-sm text-gray-700">
            <strong className="text-deepteal-700">Liberating Truth:</strong> Unlike other doshas, Pitra Dosha is COMPLETELY
            CURABLE through specific ancestral remedies. Once you acknowledge, perform remedies, and resolve the debt,
            it completely disappears—and your life transforms.
          </p>
        </HighlightBox>

        <HighlightBox type="note">
          <p className="text-sm text-gray-700">
            <strong className="text-deepteal-700">Hinglish Reality:</strong> "Pitra Dosha ka matlab yeh nahi ki aap 'unlucky'
            ho. Matlab aapke ancestors ne kuch unfinished business chod di, aur voh karma ab aapke paas aa gaya. Lekin
            shukar hai, aap isko resolve kar sakte ho. Jab aap apne ancestors ke liye proper rituals karte ho, toh unka
            dosha khatam hota hai—aur aapka life badal jata hai."
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 2: How to Check */}
      <section id="how-to-check">
        <h2 className="text-2xl md:text-3xl font-bold text-deepteal-800 mb-6 flex items-center gap-3">
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-deepteal-100 text-deepteal-600">
            <Calculator className="w-5 h-5" />
          </span>
          How to Check If You Have Pitra Dosha
        </h2>

        <p className="text-gray-700 mb-6 leading-relaxed">
          You need to examine your <Link href="/tools/kundli" className="text-warmaccent-600 hover:underline">birth chart</Link> for specific planetary placements. Generate your complete Kundli with exact birth date, time, and location.
        </p>

        {/* Step-by-step cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-deepteal-50 to-deepteal-100 rounded-2xl p-5 border border-deepteal-200 shadow-sm">
            <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-deepteal-500 to-deepteal-600 text-white mb-3 shadow-md text-lg font-bold">
              1
            </div>
            <h3 className="font-bold text-deepteal-800 text-base mb-2">Generate Chart</h3>
            <p className="text-gray-700 text-sm">
              Use <Link href="/tools/kundli" className="font-semibold text-deepteal-700 hover:text-warmaccent-600 transition-colors">Kundli Calculator</Link> for full natal chart.
            </p>
          </div>

          <div className="bg-gradient-to-br from-warmaccent-50 to-orange-50 rounded-2xl p-5 border border-warmaccent-200 shadow-sm">
            <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-warmaccent-500 to-orange-500 text-white mb-3 shadow-md text-lg font-bold">
              2
            </div>
            <h3 className="font-bold text-warmaccent-800 text-base mb-2">Check 9th House</h3>
            <p className="text-gray-700 text-sm">
              Look for Rahu/Ketu in 9th house (ancestral house).
            </p>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl p-5 border border-amber-200 shadow-sm">
            <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-white mb-3 shadow-md text-lg font-bold">
              3
            </div>
            <h3 className="font-bold text-amber-800 text-base mb-2">Check Sun/Jupiter</h3>
            <p className="text-gray-700 text-sm">
              Verify if Sun is debilitated or Jupiter is weak/retrograde.
            </p>
          </div>

          <div className="bg-gradient-to-br from-deepteal-50 to-deepteal-100 rounded-2xl p-5 border border-deepteal-200 shadow-sm">
            <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-deepteal-500 to-deepteal-600 text-white mb-3 shadow-md text-lg font-bold">
              4
            </div>
            <h3 className="font-bold text-deepteal-800 text-base mb-2">Use Calculator</h3>
            <p className="text-gray-700 text-sm">
              <Link href="/tools/pitra-dosha" className="font-semibold text-deepteal-700 hover:text-warmaccent-600 transition-colors">Pitra Dosha Calculator</Link> analyzes instantly.
            </p>
          </div>
        </div>

        {/* Indicator strength table */}
        <div className="bg-gradient-to-br from-warmaccent-50 to-orange-50 rounded-2xl p-6 border border-warmaccent-200 shadow-sm mb-6">
          <h3 className="font-bold text-warmaccent-800 text-lg mb-4">Pitra Dosha Strength Levels</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-warmaccent-200">
                  <th className="text-left p-2 font-bold text-warmaccent-800">Indicator</th>
                  <th className="text-left p-2 font-bold text-warmaccent-800">Presence</th>
                  <th className="text-left p-2 font-bold text-warmaccent-800">Strength</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-warmaccent-100">
                  <td className="p-2 text-gray-700">Rahu/Ketu in 9th</td>
                  <td className="p-2 text-gray-700">Yes</td>
                  <td className="p-2 font-bold text-orange-700">Strong Pitra Dosha</td>
                </tr>
                <tr className="border-b border-warmaccent-100">
                  <td className="p-2 text-gray-700">Debilitated Sun</td>
                  <td className="p-2 text-gray-700">Yes</td>
                  <td className="p-2 font-bold text-amber-700">Moderate Pitra Dosha</td>
                </tr>
                <tr className="border-b border-warmaccent-100">
                  <td className="p-2 text-gray-700">Weak Jupiter</td>
                  <td className="p-2 text-gray-700">Yes</td>
                  <td className="p-2 font-bold text-amber-700">Moderate Pitra Dosha</td>
                </tr>
                <tr className="border-b border-warmaccent-100">
                  <td className="p-2 text-gray-700">Multiple indicators</td>
                  <td className="p-2 text-gray-700">Yes</td>
                  <td className="p-2 font-bold text-orange-700">Very Strong Pitra Dosha</td>
                </tr>
                <tr>
                  <td className="p-2 text-gray-700">No indicators</td>
                  <td className="p-2 text-gray-700">No</td>
                  <td className="p-2 font-bold text-deepteal-700">No Pitra Dosha</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <RelatedToolCard
          title="Pitra Dosha Calculator"
          description="Instant analysis: Yes/No status, strength level, ancestral line affected, and specific remedies"
          icon={<Calculator className="w-6 h-6" />}
          href="/tools/pitra-dosha"
        />
      </section>

      <SectionDivider />

      {/* Section 3: Family patterns */}
      <section id="patterns">
        <h2 className="text-2xl md:text-3xl font-bold text-deepteal-800 mb-6 flex items-center gap-3">
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-warmaccent-100 text-warmaccent-600">
            <Users className="w-5 h-5" />
          </span>
          Do Family Problems Prove Pitra Dosha?
        </h2>

        <p className="text-gray-700 mb-6">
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

        <p className="text-gray-700 mb-6">
          No one in your family is to blame, and nobody inherits a punishment. In a birth chart, only the position of the Sun, Rahu, Ketu and the 9th house decides whether the dosha is said to be present.
        </p>

      </section>

      <SectionDivider />

      {/* Section 4: What tradition says */}
      <section id="how-affects">
        <h2 className="text-2xl md:text-3xl font-bold text-deepteal-800 mb-6 flex items-center gap-3">
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-warmaccent-100 text-warmaccent-600">
            <Target className="w-5 h-5" />
          </span>
          What the Tradition Says
        </h2>

        <p className="text-gray-700 mb-6">
          The idea behind Pitra Dosha is remembrance. Hindu families honour their ancestors as one of the debts of gratitude a person is born with, along with those owed to the gods and to teachers. A chart with this sign is read as a reminder to keep that custom.
        </p>

        <p className="text-gray-700 mb-6">
          Astrologers connect it with the matters of the Sun and the 9th house: the father, elders, blessings and good fortune. How it is read depends on the rest of the chart. About one chart in four has it, and most of those people live ordinary, happy lives.
        </p>

      </section>

      <SectionDivider />

      {/* Section 5: Keeping the custom */}
      <section id="breaking-cycles">
        <h2 className="text-2xl md:text-3xl font-bold text-deepteal-800 mb-6 flex items-center gap-3">
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-warmaccent-100 text-warmaccent-600">
            <TrendingUp className="w-5 h-5" />
          </span>
          How Families Keep the Custom
        </h2>

        <p className="text-gray-700 mb-6">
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
        <h2 className="text-2xl md:text-3xl font-bold text-deepteal-800 mb-6 flex items-center gap-3">
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-warmaccent-100 text-warmaccent-600">
            <Shield className="w-5 h-5" />
          </span>
          Pitra Dosha Remedies (5 Powerful Solutions)
        </h2>

        <p className="text-gray-700 mb-6 leading-relaxed">
          These are the most effective remedies for resolving ancestral karma. Unlike other doshas, Pitra Dosha
          responds powerfully to ancestral rituals and can be completely resolved.
        </p>

        <BlogImage
          src="/images/blog/pitra-dosha/ritual.webp"
          alt="Pitra Dosha Remedies and Ancestral Rituals"
          caption="5 powerful solutions: Shradh ritual, ancestral donations, Yellow Sapphire, Aditya Hridayam, and sacred pilgrimages"
        />

        {/* 5 Remedies */}
        <div className="space-y-4 mb-6">
          {/* Remedy 1: Shradh - MOST POWERFUL */}
          <div className="bg-gradient-to-br from-deepteal-100 to-deepteal-200 rounded-2xl p-6 border-2 border-deepteal-400 shadow-lg">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-deepteal-500 to-deepteal-600 text-white flex-shrink-0 shadow-md">
                <Sparkles className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-deepteal-800 text-lg mb-2 flex items-center gap-2">
                  Remedy #1: Perform Shradh Ritual
                  <span className="text-xs bg-deepteal-500 text-white px-2 py-1 rounded-full">MOST POWERFUL</span>
                </h3>
                <div className="bg-white/90 backdrop-blur rounded-xl p-4 space-y-2 border border-deepteal-200">
                  <p className="text-sm text-gray-700"><strong className="text-deepteal-700">What it is:</strong> Sacred ritual honoring deceased ancestors</p>
                  <p className="text-sm text-gray-700"><strong className="text-deepteal-700">Cost:</strong> ₹1,000-5,000 (priest fees)</p>
                  <p className="text-sm text-gray-700"><strong className="text-deepteal-700">When:</strong> New moon day (Amavasya) monthly or ancestor's death anniversary</p>
                  <p className="text-sm text-gray-700"><strong className="text-deepteal-700">How:</strong> Invite Brahmin priest, offer food (khichdi, tilkul, black sesame), chant `Om Pitru Devaya Namaha`, feed 3-5 Brahmins</p>
                  <p className="text-sm text-gray-700"><strong className="text-deepteal-700">Why it works:</strong> Directly communicates with ancestors and fulfills incomplete desires</p>
                  <p className="text-xs text-deepteal-600 font-bold mt-2"> Continue monthly/annually for 1-3 years until dosha resolves</p>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 2: Donations */}
          <div className="bg-gradient-to-br from-warmaccent-50 to-orange-50 rounded-2xl p-6 border border-warmaccent-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-warmaccent-500 to-orange-500 text-white flex-shrink-0 shadow-md">
                <Heart className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-warmaccent-800 text-lg mb-2">Remedy #2: Donate in Ancestor's Name</h3>
                <div className="bg-white/80 backdrop-blur rounded-xl p-4 space-y-2 border border-warmaccent-100">
                  <p className="text-sm text-gray-700"><strong className="text-warmaccent-700">What to donate:</strong> Food (rice, wheat, lentils), clothes, medical help, education to poor children</p>
                  <p className="text-sm text-gray-700"><strong className="text-warmaccent-700">Cost:</strong> ₹500-5,000 per month</p>
                  <p className="text-sm text-gray-700"><strong className="text-warmaccent-700">When:</strong> On Amavasya (new moon) days</p>
                  <p className="text-sm text-gray-700"><strong className="text-warmaccent-700">Intention:</strong> "I donate this in the name of my ancestors"—give with genuine compassion</p>
                  <p className="text-sm text-gray-700"><strong className="text-warmaccent-700">Why it works:</strong> Creates positive karma that cancels negative ancestral debt</p>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 3: Yellow Sapphire */}
          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl p-6 border border-amber-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-white flex-shrink-0 shadow-md">
                <Sparkles className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-amber-800 text-lg mb-2">Remedy #3: Wear Yellow Sapphire (Pukhraj)</h3>
                <div className="bg-white/80 backdrop-blur rounded-xl p-4 space-y-2 border border-amber-100">
                  <p className="text-sm text-gray-700"><strong className="text-amber-700">For whom:</strong> People with weak Jupiter in chart</p>
                  <p className="text-sm text-gray-700"><strong className="text-amber-700">Cost:</strong> ₹3,000-15,000</p>
                  <p className="text-sm text-gray-700"><strong className="text-amber-700">How to wear:</strong> Gold/yellow metal ring on index finger of right hand, Thursday</p>
                  <p className="text-sm text-gray-700"><strong className="text-amber-700">Mantra:</strong> `Om Gram Greem Graum Sah Guravay Namah` (108 times)</p>
                  <p className="text-sm text-gray-700"><strong className="text-amber-700">Why it works:</strong> Strengthens Jupiter, planet of dharma and ancestral duty</p>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 4: Aditya Hridayam */}
          <div className="bg-gradient-to-br from-deepteal-50 to-deepteal-100 rounded-2xl p-6 border border-deepteal-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-deepteal-500 to-deepteal-600 text-white flex-shrink-0 shadow-md">
                <Sparkles className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-deepteal-800 text-lg mb-2">Remedy #4: Chant Aditya Hridayam (Sun Prayer)</h3>
                <div className="bg-white/80 backdrop-blur rounded-xl p-4 space-y-2 border border-deepteal-100">
                  <p className="text-sm text-gray-700"><strong className="text-deepteal-700">For whom:</strong> Those with weak Sun in chart</p>
                  <p className="text-sm text-gray-700"><strong className="text-deepteal-700">What to chant:</strong> Aditya Hridayam (12-line hymn to Sun God)</p>
                  <p className="text-sm text-gray-700"><strong className="text-deepteal-700">When:</strong> Every morning facing East at sunrise</p>
                  <p className="text-sm text-gray-700"><strong className="text-deepteal-700">Duration:</strong> 40 days minimum, ideally 120 days</p>
                  <p className="text-sm text-gray-700"><strong className="text-deepteal-700">Cost:</strong> FREE</p>
                  <p className="text-sm text-gray-700"><strong className="text-deepteal-700">Why it works:</strong> Sun represents father/ancestors/dharma. Strengthens ancestral line and restores paternal blessings</p>
                </div>
              </div>
            </div>
          </div>

          {/* Remedy 5: Pilgrimage */}
          <div className="bg-gradient-to-br from-warmaccent-50 to-orange-50 rounded-2xl p-6 border border-warmaccent-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-warmaccent-500 to-orange-500 text-white flex-shrink-0 shadow-md">
                <Target className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-warmaccent-800 text-lg mb-2">Remedy #5: Pilgrimage to Sacred Sites</h3>
                <div className="bg-white/80 backdrop-blur rounded-xl p-4 space-y-2 border border-warmaccent-100">
                  <p className="text-sm text-gray-700"><strong className="text-warmaccent-700">Recommended:</strong> Gaya (Bodh Gaya) - most powerful, Varanasi, Kurukshetra, Rishikesh</p>
                  <p className="text-sm text-gray-700"><strong className="text-warmaccent-700">Cost:</strong> ₹10,000-50,000 (travel + accommodation + rituals)</p>
                  <p className="text-sm text-gray-700"><strong className="text-warmaccent-700">Duration:</strong> 3-7 days</p>
                  <p className="text-sm text-gray-700"><strong className="text-warmaccent-700">Ritual:</strong> Perform Pind Daan (offering rice balls) for ancestors at sacred sites</p>
                  <p className="text-sm text-gray-700"><strong className="text-warmaccent-700">Why it works:</strong> These sites have concentrated spiritual energy for ancestral liberation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <h2 className="text-2xl md:text-3xl font-bold text-deepteal-800 mb-6 flex items-center gap-3">
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-warmaccent-100 text-warmaccent-600">
            <CheckCircle className="w-5 h-5" />
          </span>
          Heal Your Family Line
        </h2>

        <div className="bg-gradient-to-br from-deepteal-50 to-deepteal-100 rounded-2xl p-8 border-2 border-deepteal-300 shadow-lg mb-6">
          <h3 className="font-bold text-deepteal-800 text-xl mb-4">The Liberating Truth About Pitra Dosha:</h3>
          <p className="text-gray-700 mb-4 leading-relaxed">
            Your family's repeating problems are <strong className="text-warmaccent-700">not random misfortune. They're
            ancestral karma asking for resolution.</strong>
          </p>
          <p className="text-gray-700 mb-4 leading-relaxed">
            And unlike most karmic debts that take lifetimes to resolve, <strong className="text-deepteal-700">Pitra Dosha
            can be resolved in 1-3 years through conscious remedies.</strong>
          </p>
          <div className="bg-white/80 backdrop-blur rounded-xl p-6 border border-deepteal-200">
            <h4 className="font-bold text-deepteal-700 mb-3">This means:</h4>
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

        <div className="bg-gradient-to-br from-warmaccent-50 to-orange-50 rounded-2xl p-8 border-2 border-warmaccent-300 shadow-lg mb-6">
          <p className="text-lg text-gray-700 mb-4 leading-relaxed">
            <strong className="text-warmaccent-800">The question isn't "Can I escape ancestral karma?"</strong>
          </p>
          <p className="text-xl font-bold text-deepteal-700 mb-4">
            The question is "Will I be the generation that finally resolves it?"
          </p>
          <p className="text-gray-700 leading-relaxed">
            When you perform Shradh, donate in ancestor's name, chant for ancestors, and honor their memory—you're not
            doing it for them. <strong className="text-warmaccent-700">You're doing it for yourself and your descendants.</strong>
          </p>
        </div>

        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          Your family's suffering doesn't have to continue. Break the cycle. Heal your ancestors. Free your descendants.
        </p>

        <p className="text-gray-700 text-xl leading-relaxed font-bold text-center">
          <span className="text-deepteal-700">The power to change your family line starts with you.</span>
        </p>
      </section>

      {/* Related Tools */}
      <div className="grid md:grid-cols-2 gap-4 mt-8">
        <RelatedToolCard
          title="Kundli Generator"
          description="See your 9th house (ancestral house) and Jupiter placement to understand Pitra Dosha"
          icon={<Calculator className="w-6 h-6" />}
          href="/tools/kundli"
        />
        <RelatedToolCard
          title="Sade Sati Calculator"
          description="Saturn may test your ancestral karma resolution during its 7.5-year cycle"
          icon={<Shield className="w-6 h-6" />}
          href="/tools/sade-sati"
        />
        <RelatedToolCard
          title="Lagna Calculator"
          description="Understand how ancestral patterns affect your personality and approach to life"
          icon={<Target className="w-6 h-6" />}
          href="/tools/lagna"
        />
        <RelatedToolCard
          title="Mahadasha Calculator"
          description="Check if Jupiter Dasha is activating ancestral issues in your life timeline"
          icon={<TrendingUp className="w-6 h-6" />}
          href="/tools/mahadasha"
        />
      </div>

      <div className="my-10 rounded-2xl p-6 text-center" style={{ background: 'linear-gradient(135deg, #2b0f13 0%, #4a181e 100%)', border: '1.5px solid #dfbe83', color: '#fdf6e8', boxShadow: '0 14px 30px rgba(32,10,12,0.2)' }}>
        <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#f0d7a0' }}>Calm Ancestral Reading</p>
        <h3 className="text-2xl font-bold mb-2" style={{ color: '#fdf6e8' }}>Check Pitra Dosha &amp; Shradh Remedies</h3>
        <p className="text-sm max-w-xl mx-auto mb-5" style={{ color: '#f2e4ca' }}>Review primary and secondary classical chart indicators clearly framed with constructive remembrance practices.</p>
        <Link href="/tools/pitra-dosha" className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm" style={{ background: 'linear-gradient(180deg, #fae8c0 0%, #d8b26e 100%)', color: '#2b0d10', border: '1px solid #fff3d6' }}>
          Open Free Pitra Dosha Checker →
        </Link>
      </div>
    </div>
  );
}
