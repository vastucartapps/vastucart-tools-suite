import React from 'react';
import { Link } from '@/i18n/navigation';
import { Banknote, Calculator, TrendingUp, AlertTriangle, Star, Zap, Check, Crown, Sparkles, Lightbulb, Target, Award, XCircle, PiggyBank, Building, Briefcase, Heart, Users, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  StatsCard
} from '../blog-content';

interface LuckyBankAccountPostProps {
  locale: string;
}

export default function LuckyBankAccountPost({ locale }: LuckyBankAccountPostProps) {
  return (
    <article>
      {/* Opening Hook */}
      <div className="rd-card mb-10">
        <p>
          &quot;Does my bank account number affect my wealth? Can I choose a better one?&quot;
        </p>
        <p>
          Your <strong>Bank Account Number</strong> isn&apos;t random. Numerology adds it up and compares it with your birth date. What it can and cannot tell you:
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
              Whether you will gain or lose money. No number can show that
            </p>
          </div>
        </div>
        <div className="rd-card">
          <p>
             An account number does not make money grow. Saving regularly does. Numerology only shows whether the total agrees with your birth date.
          </p>
        </div>
      </div>

      {/* Prominent CTA to Free Lucky Bank Account Calculator */}
      <div className="rd-card rd-card--dark mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="rd-eye">
            {locale === 'hi' ? 'निशुल्क व गोपनीय टूल' : 'Free & Private Tool'}
          </p>
          <p>
            {locale === 'hi'
              ? 'अपना बैंक खाता नंबर योग जाँचें — केवल अंतिम 4 अंक दिखते हैं'
              : 'Check Your Lucky Bank Account Number Privately'}
          </p>
        </div>
        <Link
          href="/tools/lucky-bank-account-number"
          className="rd-btn"
         >
          {locale === 'hi' ? 'खाता नंबर जाँचें →' : 'Check My Number →'}
        </Link>
      </div>

      {/* What You'll Learn */}
      <InfoCard title="What You&apos;ll Learn">
        <div className="grid md:grid-cols-2 gap-3">
          {[
            'Work out the total of your account number',
            'What each number stands for',
            'Why no number causes a loss',
            'Choose a lucky account number',
            'Learn account opening strategy',
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <Check className="w-4 h-4" />
              <span className="rd-small">{item}</span>
            </div>
          ))}
        </div>
      </InfoCard>

      <SectionDivider />

      {/* Section 1: What is Lucky Bank Account Number */}
      <section id="what-is-account-numerology">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Banknote className="w-5 h-5" />
          </span>
          What is a Lucky Bank Account Number?
        </h2>

        <p>
          Your <strong>Bank Account Number&apos;s</strong> luck is calculated by reducing all digits to a single number (1-9). This number determines your account&apos;s financial vibration.
        </p>

        {/* How It Works */}
        <div className="rd-card mb-6">
          <h3 className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            How It Works
          </h3>
          <p>Your account number vibrates at a frequency that either attracts or repels money:</p>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="rd-card rd-card--good text-center">
              <div className="rd-seal mx-auto mb-2">6</div>
              <p className="rd-small">Wealth Harmony</p>
              <p className="rd-small rd-yes">Steady financial growth</p>
            </div>
            <div className="rd-card text-center">
              <div className="rd-seal mx-auto mb-2">8</div>
              <p className="rd-small">Abundance</p>
              <p className="rd-small">Money multiplication</p>
            </div>
            <div className="rd-card rd-card--warn text-center">
              <div className="rd-seal mx-auto mb-2">2</div>
              <p className="rd-small">Division</p>
              <p className="rd-small rd-no">Money loss &amp; scattering</p>
            </div>
          </div>
        </div>

        {/* The Logic */}
        <div className="rd-card mb-6">
          <h3 className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            The Logic
          </h3>
          <p>Every transaction through that account carries its vibrational frequency:</p>
          <ul className="space-y-2">
            <li className="rd-small flex items-start gap-2">
              <ArrowUpRight className="rd-yes w-4 h-4 mt-0.5" />
              Lucky numbers multiply money energy
            </li>
            <li className="rd-small flex items-start gap-2">
              <ArrowDownRight className="rd-no w-4 h-4 mt-0.5" />
              Unlucky numbers divide money energy
            </li>
            <li className="rd-small flex items-start gap-2">
              <Check className="w-4 h-4 mt-0.5" />
              Your account becomes a magnet for matching frequencies
            </li>
          </ul>
        </div>

        {/* Hinglish Box */}
        <HighlightBox type="tip">
          <p>समझें हिंदी में</p>
          <p>
            &quot;Bank account number ka vibration matlab aapka financial channel. Agar number lucky hai toh paise accumulate hote hain, savings increase hote hain, returns better aate hain. Agar unlucky hai toh unexpected expenses aate hain, savings drain hote hain.&quot;
          </p>
          <p className="rd-small mt-2">
            (Bank account number vibration is your financial channel. If the number is lucky, money accumulates, savings increase, returns are better. If unlucky, unexpected expenses occur, savings drain away.)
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
          Simple formula: <strong>Add all digits in account number, reduce to single number (1-9)</strong>. Use our <Link href="/tools/lucky-bank-account-number">Lucky Bank Account Calculator</Link> for instant results.
        </p>


        {/* Calculation Examples */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Example 1 */}
          <div className="rd-card">
            <h3>Example 1: #12345678901234</h3>
            <div className="rd-card space-y-2">
              <p>1+2+3+4+5+6+7+8+9+0+1+2+3+4 = <span>55</span></p>
              <p>5 + 5 = <span>10</span></p>
              <p>1 + 0 = <span>1</span></p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <div className="rd-seal">1</div>
              <div>
                <p>Account Number = 1</p>
                <p className="rd-small">New beginnings, fresh starts</p>
              </div>
            </div>
          </div>

          {/* Example 2 */}
          <div className="rd-card rd-card--warn">
            <h3>Example 2: #98765432109876</h3>
            <div className="rd-card rd-card--warn space-y-2">
              <p>9+8+7+6+5+4+3+2+1+0+9+8+7+6 = <span className="rd-no">92</span></p>
              <p>9 + 2 = <span className="rd-no">11</span></p>
              <p>1 + 1 = <span className="rd-no">2</span></p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <div className="rd-seal">2</div>
              <div>
                <p className="rd-no">Account Number = 2</p>
                <p className="rd-small rd-no">Division, separation (Avoid!)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Calculator CTA */}
        <div className="rd-card rd-card--dark text-center">
          <h3> Calculate Your Bank Account Luck</h3>
          <p>See how your account number agrees with your birth date</p>
          <Link
            href="/tools/lucky-bank-account-number"
            className="rd-btn">
            Check Account Number Luck →
          </Link>
        </div>
      </section>

      <SectionDivider />

      {/* Section 3: Wealth Numbers Explained */}
      <section id="number-rankings">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          Wealth Numbers Explained
        </h2>

        <p>
          Each number (1-9) has specific meaning for bank accounts. Find your number&apos;s financial effect below.
        </p>


        {/* Number Cards */}
        <div className="space-y-4">
          {/* Number 1 - Good */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">1</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3>New Wealth Beginning</h3>
                  <span className="rd-chip">GOOD</span>
                </div>
                <p className="rd-small">Vibration: Fresh start, opportunity, new money</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">
                  {['New income sources', 'Investment opportunities', 'Business ventures succeed', 'Money growth initiation'].map((item, i) => (
                    <span key={i} className="rd-chip">
                      <Check className="w-3 h-3" />{item}
                    </span>
                  ))}
                </div>
                <p className="rd-small"><strong>Best for:</strong> Starting new financial journey, investments</p>
              </div>
            </div>
          </div>

          {/* Number 2 - Avoid */}
          <div className="rd-card rd-card--warn">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">2</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3>Money Division</h3>
                  <span className="rd-chip">AVOID</span>
                </div>
                <p className="rd-small rd-no">Vibration: Division, separation, loss</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">
                  {['Money scattered', 'Joint account issues', 'Partner conflicts', 'Unexpected expenses'].map((item, i) => (
                    <span key={i} className="rd-chip">
                      <XCircle className="rd-no w-3 h-3" />{item}
                    </span>
                  ))}
                </div>
                <p className="rd-small rd-no">Growth Rate: SLOW (money tends to divide)</p>
              </div>
            </div>
          </div>

          {/* Number 3 - Risky */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">3</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3>Scattered Finances</h3>
                  <span className="rd-chip">RISKY</span>
                </div>
                <p className="rd-small">Vibration: Creativity, communication, scattered</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">
                  {['Impulsive spending', 'Entertainment expenses', 'Social spending', 'Difficulty saving'].map((item, i) => (
                    <span key={i} className="rd-chip">
                      <AlertTriangle className="w-3 h-3" />{item}
                    </span>
                  ))}
                </div>
                <p className="rd-small"><strong>Avoid for:</strong> Long-term savings</p>
              </div>
            </div>
          </div>

          {/* Number 4 - Excellent */}
          <div className="rd-card rd-card--good">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">4</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3>Stable &amp; Reliable</h3>
                  <span className="rd-chip">EXCELLENT</span>
                </div>
                <p className="rd-small rd-yes">Vibration: Stability, foundation, long-term</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">
                  {['Steady savings', 'Reliable returns', 'Emergency fund', 'Long-term security'].map((item, i) => (
                    <span key={i} className="rd-chip">
                      <Check className="rd-yes w-3 h-3" />{item}
                    </span>
                  ))}
                </div>
                <p className="rd-small"><strong>Best for:</strong> Savings, fixed deposits, safety</p>
              </div>
            </div>
          </div>

          {/* Number 5 - Variable */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">5</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3>Variable Income</h3>
                  <span className="rd-chip">VARIABLE</span>
                </div>
                <p className="rd-small">Vibration: Change, variety, unpredictability</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">
                  {['Income fluctuates', 'Unexpected gains/losses', 'Travel expenses', 'Variable returns'].map((item, i) => (
                    <span key={i} className="rd-chip">
                      <AlertTriangle className="w-3 h-3" />{item}
                    </span>
                  ))}
                </div>
                <p className="rd-small"><strong>Use for:</strong> Active trading, variable income</p>
              </div>
            </div>
          </div>

          {/* Number 6 - Good */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">6</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3>Comfortable Wealth</h3>
                  <span className="rd-chip">GOOD</span>
                </div>
                <p className="rd-small">Vibration: Harmony, balance, comfort</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">
                  {['Comfortable lifestyle', 'Balanced spending', 'Family wealth', 'Smooth finances'].map((item, i) => (
                    <span key={i} className="rd-chip">
                      <Check className="w-3 h-3" />{item}
                    </span>
                  ))}
                </div>
                <p className="rd-small"><strong>Best for:</strong> Family accounts, household savings</p>
              </div>
            </div>
          </div>

          {/* Number 7 - Good */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">7</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3>Wise Investments</h3>
                  <span className="rd-chip">GOOD</span>
                </div>
                <p className="rd-small">Vibration: Wisdom, analysis, research</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">
                  {['Strategic investments', 'Thoughtful planning', 'Research-backed', 'Long-term building'].map((item, i) => (
                    <span key={i} className="rd-chip">
                      <Check className="w-3 h-3" />{item}
                    </span>
                  ))}
                </div>
                <p className="rd-small"><strong>Best for:</strong> Investment accounts, retirement</p>
              </div>
            </div>
          </div>

          {/* Number 8 - HIGHEST */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">8</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3>Wealth &amp; Abundance</h3>
                  <span className="rd-chip">HIGHEST LUCK</span>
                  <Crown className="w-4 h-4" />
                </div>
                <p className="rd-small">Vibration: Money, power, abundance</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">
                  {['Money multiplication', 'Business success', 'High returns', 'Wealth accumulation'].map((item, i) => (
                    <span key={i} className="rd-chip">
                      <Check className="w-3 h-3" /><Check className="w-3 h-3" />{item}
                    </span>
                  ))}
                </div>
                <p className="rd-small"><strong>Best for:</strong> Business, investments, wealth accounts | Growth Rate: RAPID &amp; ABUNDANT</p>
              </div>
            </div>
          </div>

          {/* Number 9 - Avoid */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">9</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3>Completion &amp; Closure</h3>
                  <span className="rd-chip">AVOID</span>
                </div>
                <p className="rd-small">Vibration: Endings, completion, closure</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">
                  {['Account closures', 'Business endings', 'Financial transitions', 'Cycle completions'].map((item, i) => (
                    <span key={i} className="rd-chip">
                      <AlertTriangle className="w-3 h-3" />{item}
                    </span>
                  ))}
                </div>
                <p className="rd-small"><strong>Use only for:</strong> Closing old accounts, settlements</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 4: Best Numbers Rankings */}
      <section id="account-type-guide">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Award className="w-5 h-5" />
          </span>
          Best Numbers for Financial Growth
        </h2>

        <p>
          Choose the right number based on your financial goals. Here&apos;s the ranking from best to worst.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {/* Rank 1 */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-3">
              
              <span>RANK 1</span>
              <div className="rd-seal">8</div>
            </div>
            <ul className="space-y-1 mb-3">
              <li>• Wealth multiplication</li>
              <li>• Business success</li>
              <li>• Rapid growth</li>
              <li>• Maximum returns</li>
            </ul>
            <p className="rd-card">
              <strong>Recommendation:</strong> Open business account with 8
            </p>
          </div>

          {/* Rank 2 */}
          <div className="rd-card rd-card--good">
            <div className="flex items-center gap-2 mb-3">
              
              <span className="rd-yes">RANK 2</span>
              <div className="rd-seal">4</div>
            </div>
            <ul className="space-y-1 mb-3">
              <li>• Stable savings</li>
              <li>• Reliable growth</li>
              <li>• Emergency funds</li>
              <li>• Security building</li>
            </ul>
            <p className="rd-card">
              <strong>Recommendation:</strong> Savings account for stability
            </p>
          </div>

          {/* Rank 3 */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-3">
              
              <span>RANK 3</span>
              <div className="rd-seal">1</div>
            </div>
            <ul className="space-y-1 mb-3">
              <li>• New opportunities</li>
              <li>• Investment growth</li>
              <li>• Fresh income</li>
              <li>• Expansion</li>
            </ul>
            <p className="rd-card">
              <strong>Recommendation:</strong> Investment account for growth
            </p>
          </div>

          {/* Rank 4 */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-3">
              <span>RANK 4</span>
              <div className="rd-seal">6</div>
            </div>
            <ul className="space-y-1 mb-3">
              <li>• Comfortable growth</li>
              <li>• Family wealth</li>
              <li>• Balanced living</li>
            </ul>
            <p className="rd-card">
              <strong>Recommendation:</strong> Family joint account
            </p>
          </div>

          {/* Rank 5 */}
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-3">
              <span>RANK 5</span>
              <div className="rd-seal">7</div>
            </div>
            <ul className="space-y-1 mb-3">
              <li>• Wise investments</li>
              <li>• Strategic growth</li>
              <li>• Long-term planning</li>
            </ul>
            <p className="rd-card">
              <strong>Recommendation:</strong> Retirement/pension account
            </p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Numbers to Avoid */}
      <section id="numbers-to-avoid">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <AlertTriangle className="w-5 h-5" />
          </span>
          Do Some Numbers Cause Losses?
        </h2>

        <p>
          No. An account number cannot cause a loss, and you do not need to close an account because of its total. Numerology gives each number a theme, nothing more. These habits do protect your money:
        </p>

        <FeatureList
          items={[
            'Never share your PIN, password or one-time code',
            'Check your statement every month',
            'Keep some savings for emergencies',
            'Compare interest and charges before choosing a bank',
          ]}
          variant="check"
        />
      </section>

      <SectionDivider />

      {/* Section 6: Account Opening Strategy */}
      <section id="bank-selection">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Sparkles className="w-5 h-5" />
          </span>
          Account Opening Strategy
        </h2>

        <p>
          Follow this strategy to open a lucky bank account and maximize your financial growth.
        </p>


        {/* Steps */}
        <div className="space-y-4 mb-6">
          {[
            {
              step: 1,
              title: 'Know Your Goal',
              content: (
                <div className="grid md:grid-cols-2 gap-2">
                  {[
                    { goal: 'Rapid wealth growth', num: '8' },
                    { goal: 'Stable savings', num: '4' },
                    { goal: 'Investment growth', num: '1' },
                    { goal: 'Family wealth', num: '6' },
                    { goal: 'Wise retirement', num: '7' },
                  ].map((item, i) => (
                    <div key={i} className="rd-card flex items-center justify-between">
                      <span>{item.goal}</span>
                      <span>→ Choose {item.num}</span>
                    </div>
                  ))}
                </div>
              )
            },
            {
              step: 2,
              title: 'Request Account Number',
              content: <p className="rd-small">Most banks allow requesting specific account numbers (or ranges). Ask your banker: <em>&quot;Do you have available account numbers starting with 8/4/1?&quot;</em></p>
            },
            {
              step: 3,
              title: 'Verify Luck Score',
              content: <p className="rd-small">Before finalizing, calculate the full number&apos;s luck score. Sometimes the bank&apos;s suggested number reduces to lucky digits.</p>
            },
            {
              step: 4,
              title: 'Open & Activate',
              content: (
                <div className="space-y-1">
                  <p className="rd-small">Once opened:</p>
                  <ol className="list-decimal list-inside space-y-1 ml-2">
                    <li>Make first deposit with gratitude</li>
                    <li>Set wealth intention for account</li>
                    <li>Visualize money flowing in</li>
                    <li>Use actively for wealth building</li>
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

        {/* Smart Wealth Builder Tip */}
        <HighlightBox type="important">
          <p>Smart Wealth Builder Tip</p>
          <p>Maintain multiple accounts for different purposes:</p>
          <div className="grid md:grid-cols-3 gap-2">
            <div className="rd-card text-center">
              <div className="rd-seal mx-auto mb-1">8</div>
              <p className="rd-small">Business/Investment</p>
              <p className="rd-small">(Rapid growth)</p>
            </div>
            <div className="rd-card text-center">
              <div className="rd-seal mx-auto mb-1">4</div>
              <p className="rd-small">Savings</p>
              <p className="rd-small rd-yes">(Stability)</p>
            </div>
            <div className="rd-card text-center">
              <div className="rd-seal mx-auto mb-1">1</div>
              <p className="rd-small">New Ventures</p>
              <p className="rd-small">(Opportunities)</p>
            </div>
          </div>
        </HighlightBox>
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
        <h3> Optimize Your Banking Luck</h3>
        <p className="max-w-xl mx-auto">
          See the total of your account number and how it agrees with your birth date.
        </p>
        <Link
          href="/tools/lucky-bank-account-number"
          className="rd-btn">
          Calculate Bank Account Luck →
        </Link>
      </div>

      {/* Related Tools */}
      <div className="mt-12">
        <h3>Related Numerology Tools</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'Lucky Number', slug: 'lucky-number', desc: 'Personal luck', icon: <Star className="w-5 h-5" /> },
            { name: 'Bhagyodaya Year', slug: 'bhagyodaya-year', desc: 'Wealth timing', icon: <TrendingUp className="w-5 h-5" /> },
            { name: 'Business Name', slug: 'business-name', desc: 'Business luck', icon: <Building className="w-5 h-5" /> },
            { name: 'Lucky Mobile', slug: 'lucky-mobile-number', desc: 'Phone luck', icon: <Target className="w-5 h-5" /> },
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
