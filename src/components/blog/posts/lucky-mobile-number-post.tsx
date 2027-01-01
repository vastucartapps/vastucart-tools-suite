import React from 'react';
import { Link } from '@/i18n/navigation';
import { Smartphone, Phone, Calculator, TrendingUp, Briefcase, Users, Heart, Star, Zap, Target, Award, Check, ArrowRight, Crown, Sparkles, MessageCircle, Shield, Lightbulb, Compass, BookOpen, Building, Stethoscope, Scale, Palette, FlaskConical } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  StatsCard
} from '../blog-content';

interface LuckyMobileNumberPostProps {
  locale: string;
}

export default function LuckyMobileNumberPost({ locale }: LuckyMobileNumberPostProps) {
  return (
    <article>
      {/* Opening Hook */}
      <div className="rd-card mb-10">
        <p>
          &quot;Does my phone number affect my luck? Can I choose a better number?&quot;
        </p>
        <p>
          Your <strong>Mobile Number</strong> isn&apos;t random. Every digit vibrates at a specific frequency that either:
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="rd-card rd-card--good">
            <p className="rd-yes flex items-center gap-2">
              <Check className="w-5 h-5" />
              Attracts calls, opportunities &amp; connections
            </p>
          </div>
          <div className="rd-card rd-card--warn">
            <p className="rd-no flex items-center gap-2">
              
              Causes missed calls &amp; communication blocks
            </p>
          </div>
        </div>
        <div className="rd-card">
          <p>
             A phone number does not bring customers by itself. Numerology only shows whether the total agrees with your birth date.
          </p>
        </div>
      </div>

      {/* Prominent CTA to Free Lucky Mobile Number Calculator */}
      <div className="rd-card rd-card--dark mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="rd-eye">
            {locale === 'hi' ? 'निशुल्क वैदिक टूल' : 'Free Numerology Tool'}
          </p>
          <p>
            {locale === 'hi'
              ? 'अपने मोबाइल नंबर का योग, स्कोर और दो नंबरों की तुलना अभी देखें'
              : 'Check Your Lucky Mobile Number & Compare 2 Options'}
          </p>
        </div>
        <Link
          href="/tools/lucky-mobile-number"
          className="rd-btn"
         >
          {locale === 'hi' ? 'मोबाइल नंबर जाँचें →' : 'Check My Number →'}
        </Link>
      </div>

      {/* What You'll Learn */}
      <InfoCard title="What You&apos;ll Learn">
        <div className="grid md:grid-cols-2 gap-3">
          {[
            'Calculate your phone number\'s luck score',
            'Understand what each total means',
            'Choose a new lucky number if needed',
            'Know best numbers for business vs personal',
            'Learn career-specific lucky numbers',
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <Check className="w-4 h-4" />
              <span className="rd-small">{item}</span>
            </div>
          ))}
        </div>
      </InfoCard>

      <SectionDivider />

      {/* Section 1: What is Lucky Mobile Number */}
      <section id="what-is-lucky">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Smartphone className="w-5 h-5" />
          </span>
          What is a Lucky Mobile Number?
        </h2>

        <p>
          Your <strong>Mobile Number&apos;s</strong> luck is calculated by reducing all digits to a single number (1-9). This number determines your phone&apos;s vibrational frequency.
        </p>


        {/* How It Works */}
        <div className="rd-card mb-6">
          <h3 className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            How It Works
          </h3>
          <p>Your phone number vibrates at a frequency. That frequency either attracts or repels opportunities:</p>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="rd-card text-center">
              <div className="rd-seal mx-auto mb-2">8</div>
              <p className="rd-small">Wealth Number</p>
              <p className="rd-small">Attracts business &amp; opportunities</p>
            </div>
            <div className="rd-card text-center">
              <div className="rd-seal mx-auto mb-2">4</div>
              <p className="rd-small">Stability Number</p>
              <p className="rd-small">Attracts steady connections</p>
            </div>
            <div className="rd-card text-center">
              <div className="rd-seal mx-auto mb-2">2</div>
              <p className="rd-small">Partnership Number</p>
              <p className="rd-small">Attracts collaboration</p>
            </div>
          </div>
        </div>

        {/* The Logic */}
        <div className="rd-card mb-6">
          <h3 className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            The Logic
          </h3>
          <p>Every time someone calls your number, they&apos;re &quot;tuning into&quot; that frequency:</p>
          <ul className="space-y-2">
            <li className="rd-small flex items-start gap-2">
              <Check className="w-4 h-4 mt-0.5" />
              Dialing a lucky number feels smooth and gets through easily
            </li>
            <li className="rd-small flex items-start gap-2">
              <Check className="w-4 h-4 mt-0.5" />
              Dialing an unlucky number can feel blocked or &quot;off&quot;
            </li>
            <li className="rd-small flex items-start gap-2">
              <Check className="w-4 h-4 mt-0.5" />
              When your number vibrates right, the universe routes more people to you
            </li>
          </ul>
        </div>

        {/* Hinglish Box */}
        <HighlightBox type="tip">
          <p>समझें हिंदी में</p>
          <p>
            &quot;Mobile number ka vibration matlab aapke communication channel. Agar number lucky hai toh calls zyada aate hain, opportunities zyada aate hain, business better chalti hai. Agar unlucky hai toh communication blocks rehte hain, important calls miss hote hain.&quot;
          </p>
          <p className="rd-small mt-2">
            (Mobile number vibration is your communication channel. If the number is lucky, more calls come, opportunities increase, business runs better. If unlucky, communication blocks persist, important calls get missed.)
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
          Simple formula: <strong>Add all digits, reduce to single number (1-9)</strong>. Use our <Link href="/tools/lucky-mobile-number">Lucky Mobile Number Calculator</Link> for instant results.
        </p>


        {/* Calculation Examples */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Example 1 */}
          <div className="rd-card">
            <h3>Example 1: +91 98765 43210</h3>
            <div className="rd-card space-y-2">
              <p>9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 + 0 = <span>45</span></p>
              <p>4 + 5 = <span>9</span></p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <div className="rd-seal">9</div>
              <div>
                <p>Lucky Number = 9</p>
                <p className="rd-small">Completion, closure, wisdom</p>
              </div>
            </div>
          </div>

          {/* Example 2 */}
          <div className="rd-card">
            <h3>Example 2: +1 415 555 0123</h3>
            <div className="rd-card space-y-2">
              <p>4 + 1 + 5 + 5 + 5 + 5 + 0 + 1 + 2 + 3 = <span>31</span></p>
              <p>3 + 1 = <span>4</span></p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <div className="rd-seal">4</div>
              <div>
                <p>Lucky Number = 4</p>
                <p className="rd-small">Stability, foundation</p>
              </div>
            </div>
          </div>
        </div>

        {/* Step by Step */}
        <div className="rd-card mb-6">
          <h3>Step-by-Step Process</h3>
          <div className="space-y-3">
            {[
              { step: 1, text: 'Write down your full mobile number' },
              { step: 2, text: 'Add all digits (ignore + signs, spaces, dashes)' },
              { step: 3, text: 'If total is two digits, add them again' },
              { step: 4, text: 'Keep reducing until single digit (1-9)' },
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
          <h3> Calculate Your Mobile Number Luck</h3>
          <p>Discover your phone number&apos;s vibrational frequency instantly</p>
          <Link
            href="/tools/lucky-mobile-number"
            className="rd-btn">
            Check Your Mobile Number Luck →
          </Link>
        </div>
      </section>

      <SectionDivider />

      {/* Section 3: Luck Scores Explained */}
      <section id="luck-scores">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          Luck Scores Explained
        </h2>

        <p>
          Each number (1-9) has specific meaning for mobile numbers. Find your number below to understand its effect on your communication.
        </p>


        {/* Number Cards */}
        <div className="space-y-4">
          {/* Number 1 */}
          <div className="rd-card rd-card--warn">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">1</div>
              <div className="flex-1">
                <h3>Communication Leader</h3>
                <p className="rd-small rd-no">Vibration: New connections, leadership communication</p>
                <div className="grid md:grid-cols-2 gap-2 mb-2">
                  {['Natural leader energy', 'People want to work with you', 'New business inquiries', 'Bold communication'].map((item, i) => (
                    <div key={i} className="rd-small flex items-center gap-1">
                      <Check className="rd-no w-3 h-3" />
                      {item}
                    </div>
                  ))}
                </div>
                <p className="rd-small"><strong>Best for:</strong> Entrepreneurs, CEOs, Sales leaders</p>
              </div>
            </div>
          </div>

          {/* Number 2 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">2</div>
              <div className="flex-1">
                <h3>Partnership &amp; Diplomacy</h3>
                <p className="rd-small">Vibration: Cooperation, teamwork, sensitivity</p>
                <div className="grid md:grid-cols-2 gap-2 mb-2">
                  {['Attracts collaborative opportunities', 'Great for partnerships', 'Smooth negotiations', 'Loyal client relationships'].map((item, i) => (
                    <div key={i} className="rd-small flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      {item}
                    </div>
                  ))}
                </div>
                <p className="rd-small"><strong>Best for:</strong> HR professionals, Counselors, Team leaders</p>
              </div>
            </div>
          </div>

          {/* Number 3 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">3</div>
              <div className="flex-1">
                <h3>Creative Communication</h3>
                <p className="rd-small">Vibration: Expression, creativity, joy</p>
                <div className="grid md:grid-cols-2 gap-2 mb-2">
                  {['Attracts creative opportunities', 'Social calls increase', 'Fun, light-hearted interactions', 'Networking comes naturally'].map((item, i) => (
                    <div key={i} className="rd-small flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      {item}
                    </div>
                  ))}
                </div>
                <p className="rd-small"><strong>Best for:</strong> Artists, Writers, Entertainers, Social Media professionals</p>
              </div>
            </div>
          </div>

          {/* Number 4 */}
          <div className="rd-card rd-card--good">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">4</div>
              <div className="flex-1">
                <h3>Reliable Stability</h3>
                <p className="rd-small rd-yes">Vibration: Dependability, foundation, security</p>
                <div className="grid md:grid-cols-2 gap-2 mb-2">
                  {['Attracts steady clients', 'Long-term relationships', 'Trusted advisor energy', 'Business consistency'].map((item, i) => (
                    <div key={i} className="rd-small flex items-center gap-1">
                      <Check className="rd-yes w-3 h-3" />
                      {item}
                    </div>
                  ))}
                </div>
                <p className="rd-small"><strong>Best for:</strong> Accountants, Builders, Consultants, Managers</p>
              </div>
            </div>
          </div>

          {/* Number 5 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">5</div>
              <div className="flex-1">
                <h3>Change &amp; Opportunity</h3>
                <p className="rd-small">Vibration: Freedom, change, variety</p>
                <div className="grid md:grid-cols-2 gap-2 mb-2">
                  {['Attracts varied opportunities', 'Constant communication flow', 'Travel-related calls', 'Dynamic interactions'].map((item, i) => (
                    <div key={i} className="rd-small flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      {item}
                    </div>
                  ))}
                </div>
                <p className="rd-small"><strong>Best for:</strong> Travel agents, Sales, Consultants, Journalists</p>
              </div>
            </div>
          </div>

          {/* Number 6 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">6</div>
              <div className="flex-1">
                <h3>Service &amp; Care</h3>
                <p className="rd-small">Vibration: Responsibility, nurturing, harmony</p>
                <div className="grid md:grid-cols-2 gap-2 mb-2">
                  {['Attracts clients needing help', 'Long-term care relationships', 'Family-oriented callers', 'Emotional support requests'].map((item, i) => (
                    <div key={i} className="rd-small flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      {item}
                    </div>
                  ))}
                </div>
                <p className="rd-small"><strong>Best for:</strong> Nurses, Teachers, Counselors, Therapists</p>
              </div>
            </div>
          </div>

          {/* Number 7 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">7</div>
              <div className="flex-1">
                <h3>Wisdom &amp; Analysis</h3>
                <p className="rd-small">Vibration: Spirituality, research, depth</p>
                <div className="grid md:grid-cols-2 gap-2 mb-2">
                  {['Attracts serious inquiries', 'Expert positioning', 'Spiritual/philosophical calls', 'Research-related opportunities'].map((item, i) => (
                    <div key={i} className="rd-small flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      {item}
                    </div>
                  ))}
                </div>
                <p className="rd-small"><strong>Best for:</strong> Researchers, Spiritual teachers, Therapists, Analysts</p>
              </div>
            </div>
          </div>

          {/* Number 8 - HIGHLIGHTED */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">8</div>
              <div className="flex-1">
                <h3 className="flex items-center gap-2">
                  Power &amp; Wealth
                  <span className="rd-chip">HIGHEST LUCK FOR BUSINESS</span>
                </h3>
                <p className="rd-small">Vibration: Business, authority, abundance</p>
                <div className="grid md:grid-cols-2 gap-2 mb-2">
                  {['Attracts business opportunities', 'High-value client calls', 'Money-related discussions', 'Authority and respect'].map((item, i) => (
                    <div key={i} className="rd-small flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      <Check className="w-3 h-3" />
                      {item}
                    </div>
                  ))}
                </div>
                <p className="rd-small"><strong>Best for:</strong> Business owners, Entrepreneurs, Executives, Investors</p>
              </div>
            </div>
          </div>

          {/* Number 9 */}
          <div className="rd-card rd-card--warn">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">9</div>
              <div className="flex-1">
                <h3>Completion &amp; Wisdom</h3>
                <p className="rd-small rd-no">Vibration: Closure, universal service, completion</p>
                <div className="grid md:grid-cols-2 gap-2 mb-2">
                  {['Attracts completion-related calls', 'Final negotiations', 'Wise counsel requests', 'Healing/transformation calls'].map((item, i) => (
                    <div key={i} className="rd-small flex items-center gap-1">
                      <Check className="rd-no w-3 h-3" />
                      {item}
                    </div>
                  ))}
                </div>
                <p className="rd-small"><strong>Best for:</strong> Healers, Teachers, Social workers, Spiritual guides</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 4: Business vs Personal */}
      <section id="business-personal">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Briefcase className="w-5 h-5" />
          </span>
          Business vs Personal Numbers
        </h2>

        <p>
          Different numbers suit different purposes. Choose based on whether you&apos;ll use the number primarily for business or personal communication.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Best for Business */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-4">
              <Briefcase className="w-6 h-6" />
              <h3>Best for BUSINESS</h3>
            </div>
            <div className="space-y-3">
              <div className="rd-card">
                <div className="flex items-center gap-2 mb-2">
                  <div className="rd-seal">8</div>
                  <span>Rank 1: HIGHEST</span>
                  <Crown className="w-4 h-4" />
                </div>
                <p className="rd-small">Attracts money, business, high-value clients. Best for entrepreneurs/executives.</p>
              </div>
              <div className="rd-card">
                <div className="flex items-center gap-2 mb-2">
                  <div className="rd-seal">1</div>
                  <span>Rank 2</span>
                </div>
                <p className="rd-small">Leadership energy, new business inquiries. Good for sales.</p>
              </div>
              <div className="rd-card">
                <div className="flex items-center gap-2 mb-2">
                  <div className="rd-seal">4</div>
                  <span>Rank 3</span>
                </div>
                <p className="rd-small">Steady clients, long-term relationships. Good for consultants.</p>
              </div>
            </div>
          </div>

          {/* Best for Personal */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-6 h-6" />
              <h3>Best for PERSONAL USE</h3>
            </div>
            <div className="space-y-3">
              <div className="rd-card">
                <div className="flex items-center gap-2 mb-2">
                  <div className="rd-seal">2</div>
                  <span>Rank 1</span>
                  <Star className="w-4 h-4" />
                </div>
                <p className="rd-small">Friendly, approachable, warm connections. Good for social people.</p>
              </div>
              <div className="rd-card">
                <div className="flex items-center gap-2 mb-2">
                  <div className="rd-seal">3</div>
                  <span>Rank 2</span>
                </div>
                <p className="rd-small">Fun, engaging, social energy. Good for networkers.</p>
              </div>
              <div className="rd-card">
                <div className="flex items-center gap-2 mb-2">
                  <div className="rd-seal">6</div>
                  <span>Rank 3</span>
                </div>
                <p className="rd-small">Caring, supportive, family-friendly. Good for family-oriented.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dual Purpose */}
        <div className="rd-card">
          <h4 className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Dual Purpose (Business + Personal)
          </h4>
          <div className="grid grid-cols-3 gap-3">
            <div className="rd-card text-center">
              <div className="rd-seal mx-auto mb-1">4</div>
              <p className="rd-small">Reliable for both</p>
            </div>
            <div className="rd-card text-center">
              <div className="rd-seal mx-auto mb-1">5</div>
              <p className="rd-small">Varied for both</p>
            </div>
            <div className="rd-card text-center">
              <div className="rd-seal mx-auto mb-1">7</div>
              <p className="rd-small">Serious for both</p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Career-Specific Numbers */}
      <section id="career-numbers">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Award className="w-5 h-5" />
          </span>
          Career-Specific Numbers
        </h2>

        <p>
          Choose based on your profession for optimal communication alignment. Match your career to the best mobile number vibration.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Doctors */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-3">
              <div className="rd-seal">
                <Stethoscope className="rd-no w-5 h-5" />
              </div>
              <h4>Doctors &amp; Healthcare</h4>
            </div>
            <div className="flex gap-2">
              <span className="rd-chip">3</span>
              <span className="rd-chip">6</span>
            </div>
            <p className="rd-small mt-2">Creative healing &amp; Caring service</p>
          </div>

          {/* Lawyers */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-3">
              <div className="rd-seal">
                <Scale className="w-5 h-5" />
              </div>
              <h4>Lawyers &amp; Judges</h4>
            </div>
            <div className="flex gap-2">
              <span className="rd-chip">1</span>
              <span className="rd-chip">8</span>
            </div>
            <p className="rd-small mt-2">Strong authority &amp; Powerful presence</p>
          </div>

          {/* Teachers */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-3">
              <div className="rd-seal">
                <BookOpen className="w-5 h-5" />
              </div>
              <h4>Teachers &amp; Counselors</h4>
            </div>
            <div className="flex gap-2">
              <span className="rd-chip">2</span>
              <span className="rd-chip">6</span>
            </div>
            <p className="rd-small mt-2">Empathetic listening &amp; Nurturing support</p>
          </div>

          {/* Artists */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-3">
              <div className="rd-seal">
                <Palette className="w-5 h-5" />
              </div>
              <h4>Artists &amp; Creators</h4>
            </div>
            <div className="flex gap-2">
              <span className="rd-chip">3</span>
              <span className="rd-chip">7</span>
            </div>
            <p className="rd-small mt-2">Creative expression &amp; Spiritual depth</p>
          </div>

          {/* Business Owners */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-3">
              <div className="rd-seal">
                <Building className="w-5 h-5" />
              </div>
              <h4>Business Owners</h4>
              <Crown className="w-4 h-4" />
            </div>
            <div className="flex gap-2">
              <span className="rd-chip">8 </span>
              <span className="rd-chip">1</span>
            </div>
            <p className="rd-small mt-2">8 = HIGHEST wealth attraction</p>
          </div>

          {/* Researchers */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-3">
              <div className="rd-seal">
                <FlaskConical className="rd-yes w-5 h-5" />
              </div>
              <h4>Researchers &amp; Analysts</h4>
            </div>
            <div className="flex gap-2">
              <span className="rd-chip">7</span>
              <span className="rd-chip">4</span>
            </div>
            <p className="rd-small mt-2">Deep insight &amp; Systematic approach</p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 6: Choosing a New Number */}
      <section id="choosing-new">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Sparkles className="w-5 h-5" />
          </span>
          Choosing a New Lucky Number
        </h2>

        <p>
          If your current number isn&apos;t optimal for your needs, follow these steps to choose a better one.
        </p>


        {/* Steps */}
        <div className="space-y-4 mb-6">
          {[
            {
              step: 1,
              title: 'Identify Your Need',
              content: (
                <div className="space-y-2">
                  <p className="rd-small">Do you need the number for:</p>
                  <ul className="space-y-1">
                    <li className="rd-small flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      <span><strong>Business/professional:</strong> choose 8, 1, or 4</span>
                    </li>
                    <li className="rd-small flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      <span><strong>Personal/social:</strong> choose 2, 3, or 6</span>
                    </li>
                    <li className="rd-small flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      <span><strong>Both purposes:</strong> choose 4, 5, or 7</span>
                    </li>
                  </ul>
                </div>
              )
            },
            {
              step: 2,
              title: 'Check Available Numbers',
              content: <p className="rd-small">Ask your provider what numbers are available. Many carriers offer number selection for a small fee.</p>
            },
            {
              step: 3,
              title: 'Test Numerologically',
              content: <p className="rd-small">Add the digits of candidate numbers and reduce to single digit. Verify it matches your target number.</p>
            },
            {
              step: 4,
              title: 'Choose & Activate',
              content: (
                <div className="space-y-1">
                  <p className="rd-small">Once chosen:</p>
                  <ol className="list-decimal list-inside space-y-1 ml-2">
                    <li>Use it actively</li>
                    <li>Write it down and meditate on it</li>
                    <li>Tell key people your new number</li>
                    <li>Save it with intention</li>
                  </ol>
                </div>
              )
            },
          ].map((item) => (
            <div key={item.step} className="rd-card">
              <div className="flex items-start gap-4">
                <div className="rd-seal">
                  {item.step}
                </div>
                <div className="flex-1">
                  <h4>{item.title}</h4>
                  {item.content}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Example */}
        <div className="rd-card">
          <h4 className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            Example: Wanting a Business Number
          </h4>
          <div className="rd-card">
            <p>Candidate: +91 98765 43218</p>
            <p>9+8+7+6+5+4+3+2+1+8 = 53 = 5+3 = <span>8</span> </p>
            <p className="mt-2">Perfect for business!</p>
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
        <h3> Check Your Mobile Number Now</h3>
        <p className="max-w-xl mx-auto">
          Calculate your current number&apos;s luck score and find the perfect business or personal number.
        </p>
        <Link
          href="/tools/lucky-mobile-number"
          className="rd-btn">
          Calculate Mobile Number Luck →
        </Link>
      </div>

      {/* Related Tools */}
      <div className="mt-12">
        <h3>Related Numerology Tools</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'Lucky Number', slug: 'lucky-number', desc: 'Personal lucky numbers', icon: <Star className="w-5 h-5" /> },
            { name: 'Business Name', slug: 'business-name', desc: 'Brand numerology', icon: <Building className="w-5 h-5" /> },
            { name: 'Lucky Vehicle', slug: 'lucky-vehicle-number', desc: 'Car number luck', icon: <Compass className="w-5 h-5" /> },
            { name: 'Career Predictor', slug: 'career-predictor', desc: 'Career alignment', icon: <Briefcase className="w-5 h-5" /> },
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
