import React from 'react';
import { Link } from '@/i18n/navigation';
import {
  Heart,
  Calculator,
  Users,
  Star,
  Sparkles,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  Target,
  Zap,
  MessageCircle,
  Palette,
  Calendar,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  SectionDivider,
  StatsCard
} from '../blog-content';

interface LoveCompatibilityPostProps {
  locale: string;
}

export default function LoveCompatibilityPost({ locale }: LoveCompatibilityPostProps) {
  return (
    <article>
      {/* Introduction */}
      <div className="rd-card mb-12">
        <p>
          <strong>&quot;Are we meant to be together? Will this relationship work?&quot;</strong>
        </p>
        <p>
          Here&apos;s what lovers rarely know: <strong>Your compatibility with another person can be predicted through numerology with surprising accuracy.</strong>
        </p>

        <div className="rd-card mb-6">
          <h4>Your Love Compatibility is calculated by comparing:</h4>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="rd-small flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Life Path Numbers (core personality)
            </div>
            <div className="rd-small flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Expression Numbers (how you express love)
            </div>
            <div className="rd-small flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Soul Urge Numbers (what you truly desire)
            </div>
            <div className="rd-small flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Combined relationship vibration
            </div>
          </div>
        </div>

        <HighlightBox type="tip">
          <p>The Power of Compatibility</p>
          <p>Understanding your compatibility helps you navigate relationship challenges, strengthen bonds, and determine if this person is truly your match.</p>
        </HighlightBox>
      </div>

      <StatsCard
        stats={[
          { label: 'Input', value: 'Two birth dates' },
          { label: 'Factors', value: '3+' },
          { label: 'Analysis', value: 'Instant' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      {/* What is Love Compatibility */}
      <section id="what-is-compatibility">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Heart className="w-5 h-5" />
          </span>
          What is Love Compatibility?
        </h2>

        <p>
          Your <Link href="/tools/love-compatibility-numerology">Love Compatibility</Link> measures how well two people&apos;s numerological vibrations align.
        </p>


        <InfoCard title="How It Works">
          <p>Numerology compares multiple numbers:</p>
          <ol className="space-y-2">
            <li className="flex items-start gap-2">
              <span className="rd-seal rd-seal--s">1</span>
              <span><strong>Life Path Numbers</strong> - Core personality match</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="rd-seal rd-seal--s">2</span>
              <span><strong>Expression Numbers</strong> - Communication style match</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="rd-seal rd-seal--s">3</span>
              <span><strong>Soul Urge Numbers</strong> - Desire/motivation match</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="rd-seal rd-seal--s">4</span>
              <span><strong>Combined Number</strong> - Relationship destiny</span>
            </li>
          </ol>
          <p className="mt-4">Together, these create compatibility score (0-100%).</p>
        </InfoCard>

        <div className="grid md:grid-cols-2 gap-6 my-8">
          <div className="rd-card rd-card--good">
            <h4 className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              Natural Harmonizers
            </h4>
            <ul className="space-y-2">
              <li><strong>1 + 3:</strong> Leader + Creator (excellent)</li>
              <li><strong>2 + 6:</strong> Sensitivity + Care (natural harmony)</li>
              <li><strong>3 + 3:</strong> Joy + Joy (mutual creativity)</li>
              <li><strong>4 + 8:</strong> Foundation + Power (balanced)</li>
            </ul>
          </div>
          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Requires Work
            </h4>
            <ul className="space-y-2">
              <li><strong>1 + 2:</strong> Leader + Follower (power dynamic)</li>
              <li><strong>5 + 7:</strong> Change + Stability (opposing)</li>
              <li><strong>3 + 9:</strong> Scattered + Wisdom (different paces)</li>
            </ul>
          </div>
        </div>

        <HighlightBox type="note">
          <p>समझें हिंदी में</p>
          <p>&quot;Love compatibility matlab dono partners ki numerology kitni well-aligned hai. Agar numbers complement hote hain toh relationship smooth rehti hai, understanding easy hoti hai. Agar conflicting numbers hote hain toh constant adjustment zaroori hota hai.&quot;</p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* How to Calculate Numbers */}
      <section id="how-to-calculate">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Calculator className="w-5 h-5" />
          </span>
          How to Calculate Compatibility Numbers
        </h2>


        <div className="space-y-6 my-8">
          {/* Step 1 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <span className="rd-seal">1</span>
              <div className="flex-1">
                <h4>Calculate Both Life Path Numbers</h4>
                <p className="rd-small">Formula: Birth month + Birth day + Birth year</p>
                <div className="rd-card">
                  <p><strong>Example - March 15, 1990:</strong></p>
                  <p>Month: 3</p>
                  <p>Day: 15 = 1 + 5 = 6</p>
                  <p>Year: 1990 = 1+9+9+0 = 19 = 1+9 = 10 = 1</p>
                  <p className="mt-2">Total: 3 + 6 + 1 = 10 = 1 (Life Path = 1)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <span className="rd-seal">2</span>
              <div className="flex-1">
                <h4>Calculate Expression Numbers</h4>
                <p className="rd-small">Formula: Full name converted to numbers (A=1... Z=26)</p>
                <div className="rd-card">
                  <p><strong>Example - &quot;JOHN SMITH&quot;:</strong></p>
                  <p>JOHN = J(1) + O(6) + H(8) + N(5) = 20 = 2</p>
                  <p>SMITH = S(1) + M(4) + I(9) + T(2) + H(8) = 24 = 6</p>
                  <p className="mt-2">Total = 2 + 6 = 8 (Expression = 8)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <span className="rd-seal">3</span>
              <div className="flex-1">
                <h4>Calculate Soul Urge Numbers</h4>
                <p className="rd-small">Formula: Vowels in full name (A=1, E=5, I=9, O=6, U=3)</p>
                <div className="rd-card">
                  <p><strong>Example - &quot;JOHN SMITH&quot;:</strong></p>
                  <p>Vowels: O(6) + I(9) = 15 = 1+5</p>
                  <p className="mt-2">Soul Urge = 6</p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="rd-card rd-card--good">
            <div className="flex items-start gap-4">
              <span className="rd-seal">4</span>
              <div className="flex-1">
                <h4>Analyze Compatibility</h4>
                <p>Compare both partners&apos; Life Path, Expression, and Soul Urge numbers to calculate overall compatibility score.</p>
                <p className="rd-yes">Use our calculator for instant compatibility score.</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="rd-card text-center my-8">
          <h3>Calculate Your Love Compatibility</h3>
          <p>Discover your relationship destiny through numerology</p>
          <Link
            href="/tools/love-compatibility-numerology"
            className="rd-btn">
            Check Compatibility Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <SectionDivider />

      {/* Compatibility Numbers */}
      <section id="compatibility-numbers">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Users className="w-5 h-5" />
          </span>
          Compatibility Number Pairings
        </h2>


        <div className="grid md:grid-cols-2 gap-4 my-8">
          {/* 1 + 3 */}
          <div className="rd-card rd-card--good">
            <div className="flex items-center justify-between mb-3">
              <h4>1 + 3: Leader + Creator</h4>
              <span className="rd-chip">Excellent</span>
            </div>
            <ul className="space-y-1">
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Excellent dynamic</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Mutual support</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Growth together</li>
            </ul>
          </div>

          {/* 1 + 5 */}
          <div className="rd-card rd-card--good">
            <div className="flex items-center justify-between mb-3">
              <h4>1 + 5: Leader + Freedom</h4>
              <span className="rd-chip">Very good</span>
            </div>
            <ul className="space-y-1">
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Exciting relationship</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Adventure together</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Independence respected</li>
            </ul>
          </div>

          {/* 2 + 4 */}
          <div className="rd-card rd-card--good relative">
            <div className="rd-chip">BEST</div>
            <div className="flex items-center justify-between mb-3">
              <h4>2 + 4: Sensitive + Stable</h4>
              <span className="rd-chip">Excellent</span>
            </div>
            <ul className="space-y-1">
              <li className="flex items-center gap-2"><Star className="rd-yes w-4 h-4" /> Perfect balance</li>
              <li className="flex items-center gap-2"><Star className="rd-yes w-4 h-4" /> Emotional + Grounded</li>
              <li className="flex items-center gap-2"><Star className="rd-yes w-4 h-4" /> Mutual support</li>
            </ul>
          </div>

          {/* 2 + 6 */}
          <div className="rd-card rd-card--good">
            <div className="flex items-center justify-between mb-3">
              <h4>2 + 6: Sensitive + Caring</h4>
              <span className="rd-chip">Excellent</span>
            </div>
            <ul className="space-y-1">
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Deep compassion</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Nurturing bond</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Emotional harmony</li>
            </ul>
          </div>

          {/* 3 + 6 */}
          <div className="rd-card rd-card--good">
            <div className="flex items-center justify-between mb-3">
              <h4>3 + 6: Creator + Caregiver</h4>
              <span className="rd-chip">Very good</span>
            </div>
            <ul className="space-y-1">
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Creative + Supportive</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Joy + Responsibility</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Great combination</li>
            </ul>
          </div>

          {/* 4 + 8 */}
          <div className="rd-card rd-card--good">
            <div className="flex items-center justify-between mb-3">
              <h4>4 + 8: Foundation + Power</h4>
              <span className="rd-chip">Very good</span>
            </div>
            <ul className="space-y-1">
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Stability + Ambition</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Building together</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Complementary goals</li>
            </ul>
          </div>

          {/* 6 + 6 */}
          <div className="rd-card rd-card--good">
            <div className="flex items-center justify-between mb-3">
              <h4>6 + 6: Caring + Caring</h4>
              <span className="rd-chip">Very good</span>
            </div>
            <ul className="space-y-1">
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Mutual support</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Deep understanding</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Family-focused</li>
            </ul>
          </div>

          {/* 8 + 8 */}
          <div className="rd-card rd-card--good">
            <div className="flex items-center justify-between mb-3">
              <h4>8 + 8: Power Couple</h4>
              <span className="rd-chip">Very good</span>
            </div>
            <ul className="space-y-1">
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Ambitious together</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Success partners</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Shared vision</li>
            </ul>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Perfect Matches */}
      <section id="perfect-matches">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          Perfect Matches (High Compatibility)
        </h2>


        <div className="space-y-6 my-8">
          {/* 2 + 4: The Dream Couple */}
          <div className="rd-card rd-card--good">
            <div className="flex items-center justify-between mb-4">
              <h3>2 + 4: The Dream Couple</h3>
              <span className="rd-chip">Excellent</span>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rd-card">
                <h4>Why it works:</h4>
                <ul className="space-y-1">
                  <li>• 2 (sensitive) needs stability → 4 provides it</li>
                  <li>• 4 (grounded) needs softness → 2 provides it</li>
                  <li>• Natural balance & mutual completion</li>
                </ul>
              </div>
              <div className="rd-card">
                <h4>Relationship style:</h4>
                <ul className="space-y-1">
                  <li>• Emotional depth + Practical support</li>
                  <li>• Caring + Reliable</li>
                  <li>• Harmony + Structure</li>
                </ul>
              </div>
            </div>
            <p className="rd-yes mt-4">Challenges: None major (both work well together)</p>
          </div>

          {/* 3 + 6: Creative & Nurturing */}
          <div className="rd-card">
            <div className="flex items-center justify-between mb-4">
              <h3>3 + 6: Creative & Nurturing</h3>
              <span className="rd-chip">Very good</span>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rd-card">
                <h4>Why it works:</h4>
                <ul className="space-y-1">
                  <li>• 3 (creative) needs support → 6 provides it</li>
                  <li>• 6 (caring) needs joy → 3 provides it</li>
                  <li>• Creativity flourishes with care</li>
                </ul>
              </div>
              <div className="rd-card">
                <h4>Relationship style:</h4>
                <ul className="space-y-1">
                  <li>• Fun + Responsibility</li>
                  <li>• Creative + Supportive</li>
                  <li>• Playful + Grounded</li>
                </ul>
              </div>
            </div>
            <p className="mt-4">Challenges: Minor (3 can scatter, 6 can worry)</p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Challenging Matches */}
      <section id="challenging-matches">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <AlertTriangle className="w-5 h-5" />
          </span>
          Challenging Matches (Work Required)
        </h2>

        <HighlightBox type="warning">
          <p>Not Doomed - Just Needs Effort</p>
          <p>These pairings can absolutely work. They just require more conscious effort, communication, and understanding than naturally harmonious pairs.</p>
        </HighlightBox>

        <div className="space-y-6 my-8">
          {/* 1 + 2 */}
          <div className="rd-card">
            <div className="flex items-center justify-between mb-4">
              <h3>1 + 2: Leader + Follower</h3>
              <span className="rd-chip">Needs work</span>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rd-card">
                <h4>Why it&apos;s challenging:</h4>
                <ul className="space-y-1">
                  <li>• 1 (independent) may dominate</li>
                  <li>• 2 (sensitive) may become submissive</li>
                  <li>• Power imbalance possible</li>
                </ul>
              </div>
              <div className="rd-card">
                <h4>How to make it work:</h4>
                <ul className="space-y-1">
                  <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> 1 must respect 2&apos;s sensitivity</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> 2 must assert boundaries</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Open communication essential</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 3 + 5 */}
          <div className="rd-card">
            <div className="flex items-center justify-between mb-4">
              <h3>3 + 5: Scattered + Restless</h3>
              <span className="rd-chip">Needs work</span>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rd-card">
                <h4>Why it&apos;s challenging:</h4>
                <ul className="space-y-1">
                  <li>• Both scattered and changeable</li>
                  <li>• Lack of grounding together</li>
                  <li>• Difficulty with commitment</li>
                </ul>
              </div>
              <div className="rd-card">
                <h4>How to make it work:</h4>
                <ul className="space-y-1">
                  <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Find stability through structure</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Create anchoring practices</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Commit to shared goals</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 5 + 7 */}
          <div className="rd-card rd-card--warn">
            <div className="flex items-center justify-between mb-4">
              <h3>5 + 7: Freedom + Isolation</h3>
              <span className="rd-chip">Needs work</span>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rd-card">
                <h4>Why it&apos;s challenging:</h4>
                <ul className="space-y-1">
                  <li>• 5 wants variety and excitement</li>
                  <li>• 7 wants depth and solitude</li>
                  <li>• Conflicting social needs</li>
                </ul>
              </div>
              <div className="rd-card">
                <h4>How to make it work:</h4>
                <ul className="space-y-1">
                  <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> 5 respects 7&apos;s need for space</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> 7 joins 5&apos;s adventures sometimes</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="rd-yes w-4 h-4" /> Schedule quality time</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Strengthening Your Relationship */}
      <section id="strengthen">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Lightbulb className="w-5 h-5" />
          </span>
          Strengthening Your Relationship
        </h2>


        <div className="grid md:grid-cols-2 gap-6 my-8">
          {/* Strategy 1 */}
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="rd-seal">
                <Target className="w-5 h-5" />
              </div>
              <h4>Understand Differences</h4>
            </div>
            <p className="rd-small">Your numbers reveal natural differences. Accept them, appreciate them, use them as strengths.</p>
            <div className="rd-card">
              <p><strong>Example 1 + 2:</strong></p>
              <p>• 1 provides direction</p>
              <p>• 2 provides emotional depth</p>
              <p>Together = balance</p>
            </div>
          </div>

          {/* Strategy 2 */}
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="rd-seal">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h4>Communicate Numerologically</h4>
            </div>
            <p className="rd-small">Use numbers to understand conflicts:</p>
            <div className="rd-card">
              <p><strong>Conflict:</strong> &quot;You&apos;re too controlling!&quot;</p>
              <p className="mt-2"><strong>Insight:</strong> &quot;1 naturally leads (gift). 2 is sensitive (gift). Let 1 lead in some areas, 2 nurture in others.&quot;</p>
            </div>
          </div>

          {/* Strategy 3 */}
          <div className="rd-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="rd-seal">
                <Calendar className="w-5 h-5" />
              </div>
              <h4>Create Rituals Together</h4>
            </div>
            <p className="rd-small">Based on your numbers:</p>
            <ul className="space-y-1">
              <li><strong>1 + 3:</strong> Create something new monthly</li>
              <li><strong>2 + 6:</strong> Monthly nurturing rituals</li>
              <li><strong>4 + 8:</strong> Financial planning sessions</li>
              <li><strong>6 + 6:</strong> Family bonding rituals</li>
            </ul>
          </div>

          {/* Strategy 4 */}
          <div className="rd-card rd-card--good">
            <div className="flex items-center gap-3 mb-4">
              <div className="rd-seal">
                <Palette className="w-5 h-5" />
              </div>
              <h4>Use Complementary Colors</h4>
            </div>
            <p className="rd-small">Strengthen connection through color:</p>
            <ul className="space-y-1">
              <li>• Both wear colors that strengthen each number</li>
              <li>• Creates energetic alignment</li>
              <li>• Subconscious harmony</li>
            </ul>
            <Link href="/tools/lucky-color">
              → Find your lucky colors
            </Link>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <div className="rd-card rd-card--dark">
          <h2 className="flex items-center gap-3">
            <Sparkles className="w-8 h-8" />
            Destiny & Choice
          </h2>

          <p>
            <strong>Numerology shows compatibility potential. Love is a choice.</strong>
          </p>

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="rd-card">
              <p>Numerologically Destined Couples:</p>
              <ul className="space-y-1">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Natural harmony</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Effortless understanding</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Mutual growth</li>
              </ul>
            </div>
            <div className="rd-card">
              <p>Building Destiny Together:</p>
              <ul className="space-y-1">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Conscious effort</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Deep understanding</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Chosen love</li>
              </ul>
            </div>
          </div>

          <p>
            The best relationships combine: <strong>Compatible numbers</strong> (aligned vibration) + <strong>Real effort</strong> (conscious work) + <strong>Genuine love</strong> (heart commitment)
          </p>

          <div className="text-center">
            <Link
              href="/tools/love-compatibility-numerology"
              className="rd-btn">
              <Heart className="w-6 h-6" />
              Check Your Love Compatibility
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Related Tools */}
      <section>
        <h3>Related Numerology Tools</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href="/tools/life-path-number" className="rd-card block">
            <h4>Life Path Number</h4>
            <p className="rd-small">Discover your core personality</p>
          </Link>
          <Link href="/tools/destiny-number" className="rd-card block">
            <h4>Destiny Number</h4>
            <p className="rd-small">Calculate your life path</p>
          </Link>
          <Link href="/tools/lucky-color" className="rd-card block">
            <h4>Lucky Color Calculator</h4>
            <p className="rd-small">Find colors that strengthen your bond</p>
          </Link>
          <Link href="/tools/marriage-matching" className="rd-card block">
            <h4>Kundli Matching</h4>
            <p className="rd-small">Vedic marriage compatibility</p>
          </Link>
        </div>
      </section>

      <div className="rd-card rd-card--dark my-10 text-center">
        <p className="rd-eye">Free Relationship Tool</p>
        <h3>Check Your Love Compatibility Score</h3>
        <p className="rd-small max-w-xl mx-auto">Compare both partners across Life Path, Birth Day, Name Destiny &amp; Heart&apos;s Desire with practical strengths and advice.</p>
        <Link href="/tools/love-compatibility-numerology" className="rd-btn">
          Open Love Compatibility Calculator →
        </Link>
      </div>
    </article>
  );
}
