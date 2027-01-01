import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import { Book, BookOpen, Calculator, Clock, Compass, Gem, Heart, Hourglass, Moon, Search, Shield, Sparkles, Star, Sun, Target, TrendingUp, Users } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
  ComparisonTable,
} from '../blog-content';

interface NakshatraPostProps {
  locale: string;
}

export default function NakshatraPost({ locale }: NakshatraPostProps) {
  return (
    <div className="space-y-8">
      {/* Introduction */}
      <p>
        Ever noticed how two people born on the same day can have completely different personalities? The secret isn't in your Sun sign—it's in your <strong>Nakshatra</strong> (birth star).
      </p>

      <p>
        While most Western astrology focuses on your birth date alone, Vedic astrology goes deeper. Your Nakshatra is the lunar mansion where the Moon was positioned at your exact birth moment. It's like your cosmic DNA—the hidden blueprint of your personality, talents, and life path.
      </p>

      <HighlightBox type="important">
        <strong>Eye-Opening Fact:</strong> There are exactly 27 Nakshatras in Vedic astrology, each with distinct characteristics. <strong>Ashwini Nakshatra</strong> people are natural healers and innovators. <strong>Bharani</strong> people are passionate transformers. <strong>Kritika</strong> people are sharp-minded leaders. Yet most of us live our entire lives not knowing which Nakshatra we belong to!
      </HighlightBox>

      <InfoCard title="What You'll Discover" icon={<Sparkles className="w-5 h-5" />}>
        <FeatureList
          variant="check"
          items={[
            'What your Nakshatra actually means (beyond the mystical descriptions)',
            'All 27 Nakshatras explained with personality profiles',
            'Your compatibility with other Nakshatras',
            'Career & life path predictions based on your birth star',
            'Remedies & gemstones specific to your Nakshatra',
            'How to calculate your Nakshatra instantly',
          ]}
        />
      </InfoCard>

      <StatsCard
        stats={[
          { label: 'Nakshatras', value: '27' },
          { label: 'Moon Stays', value: 'About 1 day' },
          { label: 'Based On', value: 'Vedic' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      <SectionDivider />

      {/* Section 1: What is Nakshatra */}
      <section id="what-is-nakshatra">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          What is a Nakshatra? The Lunar Blueprint
        </h2>

        <p>
          A <strong>Nakshatra</strong> (also spelled Nakshetra) is a{' '}
          <a href="https://en.wikipedia.org/wiki/Nakshatra" target="_blank" rel="nofollow noopener noreferrer">lunar mansion</a>{' '}
          or "birth star" in Vedic astrology. Think of the zodiac as a circle, and that circle is divided into <strong>27 equal segments</strong>. Each segment is one Nakshatra, and each Nakshatra is connected to one star or star cluster visible from Earth based on{' '}
          <a href="https://www.britannica.com/science/sidereal-time" target="_blank" rel="nofollow noopener noreferrer">sidereal astronomy</a>.
        </p>

        <p>
          Your Nakshatra is determined by the <strong>exact position of the Moon at your birth moment</strong>. Unlike your Sun sign (which repeats every 12 months) or your <Link href="/tools/lagna">Lagna</Link> (which changes every 2 hours), your Nakshatra is incredibly specific—it provides a detailed personality map unique to your birth.
        </p>

        <InfoCard title="The Ancient Science Behind Nakshatras">
          <p>
            Vedic astrology is based on the <strong>sidereal zodiac</strong>—the actual positions of stars as they appear in the sky. Modern Western astrology uses the <strong>tropical zodiac</strong>—based on seasons.
          </p>
          <p>
            This is why Western "December 25 Capricorn" might actually be a Sagittarius in Vedic astrology. <strong>Result?</strong> Vedic predictions using Nakshatras are vastly more accurate because they're based on actual cosmic positions, not seasonal approximations.
          </p>
        </InfoCard>


        <h3>Why Your Nakshatra Matters More Than You Think</h3>

        <ComparisonTable
          headers={['Aspect', 'Sun Sign (Western)', 'Nakshatra (Vedic)']}
          rows={[
            ['Frequency', 'Changes once yearly', 'Stays with you for life'],
            ['Divisions', '12 signs', '27 nakshatras'],
            ['Revelation', 'General tendencies', 'Specific personality blueprint'],
            ['Timing', 'Broad predictions', 'Precise event timing'],
            ['Remedies', 'Generic', 'Customized to your star'],
            ['Career Guidance', 'Vague', 'Specific talent identification'],
          ]}
        />

        <HighlightBox type="tip">
          <strong>Example:</strong> Two Capricorns born on December 25, 2000—one at 8 AM in Delhi, one at 8 PM in Mumbai. Their Sun sign is identical, but their Nakshatras are completely different. One might be Ashwini (pioneering healer), the other Kritika (sharp leader). Their personalities, talents, and destinies are poles apart.
        </HighlightBox>

        <div className="rd-card my-6">
          <h4> Hinglish Insight:</h4>
          <p className="rd-small">
            "Zyada tar log kehte hain 'Mera zodiac sign yeh hai,' lekin apna Nakshatra nahi jaante. Yeh bilkul galat hai! Nakshatra hi tumhara sach personality batata hai, zodiac sign nahi. Isliye Nakshatra calculator se poora sach jaanna zaroori hai."
          </p>
          <p className="rd-small mt-2">
            (Translation: "Most people say 'My zodiac sign is this,' but don't know their Nakshatra. That's completely wrong! Your Nakshatra reveals your true personality, not your zodiac sign.")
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
          How to Calculate Your Nakshatra
        </h2>

        <p>
          Calculating your Nakshatra is surprisingly simple (though the math behind it is complex).
        </p>

        <h3>Step 1: Gather Your Birth Details</h3>

        <p>To calculate your exact Nakshatra, you need:</p>

        <FeatureList
          variant="number"
          items={[
            'Birth Date: Day, Month, Year (e.g., 15 December 1990)',
            'Birth Time: Hour & Minute (crucial for Moon position accuracy)',
            'Birth Location: City or GPS coordinates',
          ]}
        />

        <HighlightBox type="warning">
          <strong>Important:</strong> Your birth time must be as accurate as possible. Even a 20-minute difference can shift your Nakshatra slightly. Check your birth certificate or hospital records.
        </HighlightBox>

        <h3>Step 2: Use Our Free Nakshatra Calculator</h3>

        {/* CTA Card */}
        <div className="rd-card rd-card--dark text-center my-8">
          <h3>Calculate Your Nakshatra Now</h3>
          <p>Enter your birth details to instantly discover your birth star and cosmic blueprint</p>
          <Link
            href="/tools/nakshatra"
            className="rd-btn">
            <Calculator className="w-5 h-5" />
            Launch Nakshatra Calculator
          </Link>
        </div>

        <p>Once you enter your details, our calculator will:</p>

        <div className="grid md:grid-cols-2 gap-4 my-6">
          <div className="rd-card">
            <div className="flex items-center gap-2 mb-2">
              <Moon className="w-5 h-5" />
              <span>Moon Position</span>
            </div>
            <p className="rd-small">Calculate your exact Moon position at birth using Vedic ephemeris data</p>
          </div>

          <div className="rd-card">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-5 h-5" />
              <span>Nakshatra ID</span>
            </div>
            <p className="rd-small">Identify which of the 27 Nakshatras the Moon occupies</p>
          </div>

          <div className="rd-card">
            <div className="flex items-center gap-2 mb-2">
              <Sun className="w-5 h-5" />
              <span>Nakshatra Lord</span>
            </div>
            <p className="rd-small">Determine your Nakshatra's ruling planet</p>
          </div>

          <div className="rd-card">
            <div className="flex items-center gap-2 mb-2">
              <Compass className="w-5 h-5" />
              <span>Pada Details</span>
            </div>
            <p className="rd-small">Show your Nakshatra's Pada (sub-division) for deeper insights</p>
          </div>
        </div>

{/* Quick Process Flow Visual */}
        <div className="rd-card my-6">
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <div className="rd-card">
              <div className="text-center">
                <div className="rd-small">Birth Data</div>
              </div>
            </div>
            <div>→</div>
            <div className="rd-card">
              <div className="text-center">
                <div className="rd-small">Moon Position</div>
              </div>
            </div>
            <div>→</div>
            <div className="rd-card">
              <div className="text-center">
                <div className="rd-small">Your Nakshatra</div>
              </div>
            </div>
          </div>
        </div>


        <h3>Step 3: Understand Your Nakshatra Report</h3>

        <div className="space-y-4">
          <InfoCard title="A. Your Birth Star Name">
            <ul className="space-y-2">
              <li>• One of the 27 Nakshatras (e.g., Ashwini, Bharani, Kritika, etc.)</li>
              <li>• Your Nakshatra's ruling planet</li>
              <li>• Your Nakshatra's presiding deity</li>
            </ul>
          </InfoCard>

          <InfoCard title="B. Your Pada (Sub-Section)">
            <ul className="space-y-2">
              <li>• Each Nakshatra has 4 quarters (Padas)</li>
              <li>• Your specific Pada gives additional personality nuances</li>
              <li>• Example: "Ashwini Pada 2" has different traits than "Ashwini Pada 3"</li>
            </ul>
          </InfoCard>

          <InfoCard title="C. Personality Traits">
            <ul className="space-y-2">
              <li>• Your natural talents & strengths</li>
              <li>• Potential challenges & growth areas</li>
              <li>• Ideal career paths for your Nakshatra</li>
              <li>• Compatible partner Nakshatras</li>
            </ul>
          </InfoCard>

          <InfoCard title="D. Nakshatra-Specific Remedies">
            <ul className="space-y-2">
              <li>• Recommended <Link href="/tools/gemstone-recommender">gemstone</Link> for your Nakshatra</li>
              <li>• Mantra to strengthen your Nakshatra's influence</li>
              <li>• Auspicious days/colors for your star</li>
              <li>• Rituals & practices for your Nakshatra</li>
            </ul>
          </InfoCard>
        </div>
      </section>

      <SectionDivider />

      {/* Section 3: All 27 Nakshatras */}
      <section id="27-nakshatras">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Book className="w-5 h-5" />
          </span>
          All 27 Nakshatras: Complete Reference Guide
        </h2>

        <p>
          Here are all 27 birth stars with brief profiles. Find yours and see how accurately it describes you:
        </p>

        {/* Group 1 */}
        <h3>Group 1: Ashwini to Mrigashirsha (Aries-Gemini)</h3>

        <div className="mb-8">
          <ReadingTable>
            <thead>
              <tr>
                <th>#</th>
                <th>Nakshatra</th>
                <th>Ruling Planet</th>
                <th>Meaning</th>
                <th>Core Trait</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Ashwini</td>
                <td>Ketu</td>
                <td>Horsemen/Healers</td>
                <td>Pioneering, Quick, Healer</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Bharani</td>
                <td>Venus</td>
                <td>Bearers</td>
                <td>Transformative, Passionate</td>
              </tr>
              <tr>
                <td>3</td>
                <td>Kritika</td>
                <td>Sun</td>
                <td>The Cutter</td>
                <td>Sharp-minded, Leader</td>
              </tr>
              <tr>
                <td>4</td>
                <td>Rohini</td>
                <td>Moon</td>
                <td>The Reddish</td>
                <td>Attractive, Sensual, Stable</td>
              </tr>
              <tr>
                <td>5</td>
                <td>Mrigashirsha</td>
                <td>Mercury</td>
                <td>Deer's Head</td>
                <td>Curious, Quick-learner</td>
              </tr>
            </tbody>
          </ReadingTable>
        </div>

        {/* Group 2 */}
        <h3>Group 2: Ardra to Pushya (Gemini-Cancer)</h3>

        <div className="mb-8">
          <ReadingTable>
            <thead>
              <tr>
                <th>#</th>
                <th>Nakshatra</th>
                <th>Ruling Planet</th>
                <th>Meaning</th>
                <th>Core Trait</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>6</td>
                <td>Ardra</td>
                <td>Rahu</td>
                <td>The Moist</td>
                <td>Intense, Stormy, Intellectual</td>
              </tr>
              <tr>
                <td>7</td>
                <td>Punarvasu</td>
                <td>Jupiter</td>
                <td>Renewal</td>
                <td>Adaptable, Generous, Fortunate</td>
              </tr>
              <tr>
                <td>8</td>
                <td>Pushya</td>
                <td>Saturn</td>
                <td>Nourisher</td>
                <td>Spiritual, Protective, Wise</td>
              </tr>
            </tbody>
          </ReadingTable>
        </div>

        {/* Group 3 */}
        <h3>Group 3: Ashlesha to Magha (Cancer-Leo)</h3>

        <div className="mb-8">
          <ReadingTable>
            <thead>
              <tr>
                <th>#</th>
                <th>Nakshatra</th>
                <th>Ruling Planet</th>
                <th>Meaning</th>
                <th>Core Trait</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>9</td>
                <td>Ashlesha</td>
                <td>Mercury</td>
                <td>The Coiled</td>
                <td>Secretive, Strategic</td>
              </tr>
              <tr>
                <td>10</td>
                <td>Magha</td>
                <td>Ketu</td>
                <td>The Great</td>
                <td>Authoritative, Traditional</td>
              </tr>
            </tbody>
          </ReadingTable>
        </div>

        {/* Group 4-8: Condensed for space */}
        <div className="rd-card mb-6">
          <h4>Remaining Nakshatras (11-27)</h4>
          <div className="rd-small grid md:grid-cols-2 gap-4">
            <div>
              <p>Group 4: Leo-Virgo</p>
              <ul className="space-y-1">
                <li>11. <strong>Purva Phalguni</strong> (Venus) - Creative, Entertaining</li>
                <li>12. <strong>Uttara Phalguni</strong> (Sun) - Responsible, Loyal</li>
                <li>13. <strong>Hasta</strong> (Moon) - Skillful, Dexterous</li>
              </ul>
            </div>
            <div>
              <p>Group 5: Virgo-Scorpio</p>
              <ul className="space-y-1">
                <li>14. <strong>Chitra</strong> (Mars) - Perfectionist, Creative</li>
                <li>15. <strong>Swati</strong> (Rahu) - Independent, Ethical</li>
                <li>16. <strong>Vishakha</strong> (Jupiter) - Ambitious, Determined</li>
                <li>17. <strong>Anuradha</strong> (Saturn) - Dedicated, Protective</li>
              </ul>
            </div>
            <div>
              <p>Group 6: Scorpio-Sagittarius</p>
              <ul className="space-y-1">
                <li>18. <strong>Jyeshtha</strong> (Mercury) - Authoritative, Courageous</li>
                <li>19. <strong>Mula</strong> (Ketu) - Spiritual, Truth-seeker</li>
              </ul>
            </div>
            <div>
              <p>Group 7: Sagittarius-Capricorn</p>
              <ul className="space-y-1">
                <li>20. <strong>Purvashadha</strong> (Venus) - Popular, Brave</li>
                <li>21. <strong>Uttarashadha</strong> (Sun) - Wise, Fearless</li>
                <li>22. <strong>Sravana</strong> (Moon) - Devoted, Communicative</li>
              </ul>
            </div>
            <div className="md:col-span-2">
              <p>Group 8: Capricorn-Pisces</p>
              <ul className="space-y-1 grid md:grid-cols-2 gap-1">
                <li>23. <strong>Dhanishta</strong> (Mars) - Musical, Confident</li>
                <li>24. <strong>Shatabhisha</strong> (Rahu) - Innovative, Independent</li>
                <li>25. <strong>Purva Bhadrapada</strong> (Jupiter) - Spiritual, Mystical</li>
                <li>26. <strong>Uttara Bhadrapada</strong> (Saturn) - Wise, Focused</li>
                <li>27. <strong>Revati</strong> (Mercury) - Kind, Intuitive, Protective</li>
              </ul>
            </div>
          </div>
        </div>

      </section>

      <SectionDivider />

      {/* Section 4: Understanding Your Nakshatra */}
      <section id="nakshatra-meaning">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Target className="w-5 h-5" />
          </span>
          Understanding Your Nakshatra's Meaning
        </h2>

        <p>
          Now that you know all 27 Nakshatras, let's decipher what yours actually means for your life:
        </p>

        <h3>The Four Pada System</h3>

        <p>
          Each Nakshatra has <strong>4 Padas</strong> (quarters), and your specific Pada adds another layer of accuracy:
        </p>

        <div className="grid md:grid-cols-2 gap-4 my-6">
          <div className="rd-card rd-card--dark">
            <h4>Pada 1</h4>
            <p className="rd-small">Most direct expression of Nakshatra energy</p>
          </div>
          <div className="rd-card rd-card--dark">
            <h4>Pada 2</h4>
            <p className="rd-small">Refined, more spiritual version</p>
          </div>
          <div className="rd-card rd-card--dark">
            <h4>Pada 3</h4>
            <p className="rd-small">Practical, grounded application</p>
          </div>
          <div className="rd-card rd-card--dark">
            <h4>Pada 4</h4>
            <p className="rd-small">Transcendent, mystical dimension</p>
          </div>
        </div>

        <HighlightBox type="tip">
          <strong>Example:</strong> If you're Ashwini Nakshatra Pada 3, you're a practical healer/innovator. Ashwini Pada 4 is a transcendent, mystical healer. Same star, completely different spiritual evolution.
        </HighlightBox>

        <h3>Nakshatra Strengths & Challenges</h3>

        <p>
          Every Nakshatra has both gifts and growth areas:
        </p>

        <div className="space-y-3 my-6">
          {[
            { name: 'Ashwini', gift: 'Innovation', challenge: 'Impatience' },
            { name: 'Bharani', gift: 'Transformation', challenge: 'Intensity' },
            { name: 'Kritika', gift: 'Leadership', challenge: 'Over-criticism' },
            { name: 'Rohini', gift: 'Stability', challenge: 'Stubbornness' },
            { name: 'Mrigashirsha', gift: 'Curiosity', challenge: 'Scattered focus' },
          ].map((item, index) => (
            <div key={index} className="rd-card flex items-center gap-4">
              <div className="rd-seal">
                {index + 1}
              </div>
              <div className="flex-1">
                <span>{item.name}:</span>
                <span className="ml-2">Gift = <span>{item.gift}</span>, Challenge = <span>{item.challenge}</span></span>
              </div>
            </div>
          ))}
        </div>

        <HighlightBox type="important">
          <strong>The key insight:</strong> You're not "good" or "bad" based on your Nakshatra. You're simply wired with specific strengths to amplify and challenges to transform.
        </HighlightBox>

        <h3>Career Path by Nakshatra</h3>

        <p>
          Your Nakshatra reveals your natural career direction:
        </p>

        <div className="grid md:grid-cols-2 gap-4 my-6">
          <InfoCard title="Business & Leadership">
            <p className="rd-small">
              <strong>Ashwini, Rohini, Dhanishta:</strong> Business, Innovation, Leadership roles
            </p>
          </InfoCard>

          <InfoCard title="Arts & Creativity">
            <p className="rd-small">
              <strong>Bharani, Chitra, Purva Bhadrapada:</strong> Arts, Creativity, Design
            </p>
          </InfoCard>

          <InfoCard title="Authority & Law">
            <p className="rd-small">
              <strong>Kritika, Magha, Uttarashadha:</strong> Law, Authority, Government
            </p>
          </InfoCard>

          <InfoCard title="Communication">
            <p className="rd-small">
              <strong>Mrigashirsha, Hasta, Sravana:</strong> Communication, Teaching, Writing
            </p>
          </InfoCard>

          <InfoCard title="Spirituality & Healing">
            <p className="rd-small">
              <strong>Pushya, Anuradha, Uttara Bhadrapada:</strong> Spirituality, Counseling, Healing
            </p>
          </InfoCard>

          <InfoCard title="Research & Technology">
            <p className="rd-small">
              <strong>Jyeshtha, Swati, Shatabhisha:</strong> Research, Technology, Innovation
            </p>
          </InfoCard>
        </div>

        <HighlightBox type="tip">
          Don't force yourself into careers that fight your Nakshatra's nature. Work WITH your cosmic blueprint, not against it.
        </HighlightBox>

        {/* Career Matrix Visual */}
        <div className="rd-card my-8">
          <h4 className="text-center">Nakshatra Career & Personality Matrix</h4>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="rd-card">
              <div className="flex items-center gap-2 mb-2">
                
                <h5>Business Leaders</h5>
              </div>
              <p className="rd-small">Ashwini, Rohini, Dhanishta</p>
            </div>
            <div className="rd-card">
              <div className="flex items-center gap-2 mb-2">
                
                <h5>Creative Artists</h5>
              </div>
              <p className="rd-small">Bharani, Chitra, Purva Bhadrapada</p>
            </div>
            <div className="rd-card">
              <div className="flex items-center gap-2 mb-2">
                
                <h5>Authority Figures</h5>
              </div>
              <p className="rd-small">Kritika, Magha, Uttarashadha</p>
            </div>
            <div className="rd-card">
              <div className="flex items-center gap-2 mb-2">
                
                <h5>Communicators</h5>
              </div>
              <p className="rd-small">Mrigashirsha, Hasta, Sravana</p>
            </div>
            <div className="rd-card">
              <div className="flex items-center gap-2 mb-2">
                
                <h5>Spiritual Healers</h5>
              </div>
              <p className="rd-small">Pushya, Anuradha, Uttara Bhadrapada</p>
            </div>
            <div className="rd-card">
              <div className="flex items-center gap-2 mb-2">
                
                <h5>Researchers</h5>
              </div>
              <p className="rd-small">Jyeshtha, Swati, Shatabhisha</p>
            </div>
          </div>
          <p className="rd-small text-center mt-6">
            Nakshatra personality traits and career compatibility matrix
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Compatibility */}
      <section id="nakshatra-compatibility">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Heart className="w-5 h-5" />
          </span>
          Nakshatra Compatibility & Relationships
        </h2>

        <p>
          One of the most practical uses of Nakshatra is <strong>marriage compatibility analysis</strong>. In traditional Vedic astrology, Nakshatra matching (Nakshetra Milan) is considered even more important than zodiac sign matching.
        </p>

        <h3>The Nakshetra Milan System (8-Point Compatibility)</h3>

        <p>Traditional systems check:</p>

        <div className="grid md:grid-cols-2 gap-3 my-6">
          {[
            { num: 1, name: 'Tara Guna', desc: 'Star proximity compatibility' },
            { num: 2, name: 'Yoni', desc: 'Sexual/emotional compatibility' },
            { num: 3, name: 'Rajju', desc: 'Longevity together' },
            { num: 4, name: 'Vasya', desc: 'Dominance balance' },
            { num: 5, name: 'Mahendra', desc: 'Auspiciousness' },
            { num: 6, name: 'Isha', desc: 'Mutual affection' },
            { num: 7, name: 'Graha Maitri', desc: 'Planetary friendship' },
            { num: 8, name: 'Gana', desc: 'Temperament harmony' },
          ].map((item) => (
            <div key={item.num} className="rd-card flex items-center gap-3">
              <div className="rd-seal">
                {item.num}
              </div>
              <div>
                <span>{item.name}</span>
                <span className="rd-small ml-1">— {item.desc}</span>
              </div>
            </div>
          ))}
        </div>

        <HighlightBox type="important">
          <strong>Scoring:</strong> Out of 36 points, 24+ is considered an excellent match. Use our <Link href="/tools/marriage-matching">Marriage Matching Calculator</Link> to check your compatibility score.
        </HighlightBox>

        <h3>Quick Nakshatra Compatibility Guide</h3>

        <InfoCard title="Most Compatible Nakshatra Pairs" icon={<Heart className="w-5 h-5" />}>
          <ul className="space-y-2">
            <li>• <strong>Ashwini</strong> + Chitra, Sravana, Magha</li>
            <li>• <strong>Bharani</strong> + Kritika, Rohini, Dhanishta</li>
            <li>• <strong>Kritika</strong> + Bharani, Magha, Uttarashadha</li>
            <li>• <strong>Rohini</strong> + Bharani, Mrigashirsha, Shatabhisha</li>
            <li>• <strong>Mrigashirsha</strong> + Rohini, Ardra, Anuradha</li>
          </ul>
        </InfoCard>

        <HighlightBox type="warning">
          <strong>Note:</strong> These are generalized patterns. A complete compatibility analysis requires looking at all 9 planets' positions, not just Nakshatras.
        </HighlightBox>

        <h3>Nakshatra & Marriage Timing</h3>

        <p>
          Your Nakshatra also indicates favorable periods for marriage:
        </p>

        <div className="space-y-4">
          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l"><Heart className="w-7 h-7" aria-hidden="true" /></div>
              <div className="flex-1">
                <h4>Venus-ruled Nakshatras</h4>
                <p className="rd-small">(Bharani, Purva Phalguni, Purvashadha)</p>
                <p className="rd-small">Naturally romantic, early marriage likely</p>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l"><Star className="w-7 h-7" aria-hidden="true" /></div>
              <div className="flex-1">
                <h4>Jupiter-ruled Nakshatras</h4>
                <p className="rd-small">(Punarvasu, Vishakha, Purva Bhadrapada)</p>
                <p className="rd-small">Balanced relationships, marriage in mid-20s to 30s</p>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l"><Hourglass className="w-7 h-7" aria-hidden="true" /></div>
              <div className="flex-1">
                <h4>Saturn-ruled Nakshatras</h4>
                <p className="rd-small">(Pushya, Anuradha, Uttara Bhadrapada)</p>
                <p className="rd-small">Delayed marriage, but long-lasting unions (30s+)</p>
              </div>
            </div>
          </div>
        </div>

        <HighlightBox type="tip">
          This is a tendency, not destiny. Your 7th house and Venus placement matter equally. Check your complete <Link href="/tools/kundli">Kundli</Link> for full marriage predictions.
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 6: Career & Remedies */}
      <section id="career-remedies">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Gem className="w-5 h-5" />
          </span>
          Career, Remedies & Life Path
        </h2>

        <h3>Nakshatra-Specific Gemstones</h3>

        <p>
          Each Nakshatra has a recommended <Link href="/tools/gemstone-recommender">gemstone</Link> to strengthen its positive qualities:
        </p>

        <div className="mb-8">
          <ReadingTable>
            <thead>
              <tr>
                <th>Nakshatra</th>
                <th>Gemstone</th>
                <th>Color</th>
                <th>Day to Wear</th>
                <th>Benefits</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Ashwini</td>
                <td>Diamond/White Coral</td>
                <td>Clear/White</td>
                <td>Wednesday</td>
                <td>Innovation, Speed, Healing</td>
              </tr>
              <tr>
                <td>Bharani</td>
                <td>Coral/Garnet</td>
                <td>Red</td>
                <td>Tuesday</td>
                <td>Courage, Passion</td>
              </tr>
              <tr>
                <td>Kritika</td>
                <td>Ruby</td>
                <td>Crimson</td>
                <td>Sunday</td>
                <td>Leadership, Authority</td>
              </tr>
              <tr>
                <td>Rohini</td>
                <td>Pearl</td>
                <td>White</td>
                <td>Monday</td>
                <td>Stability, Peace</td>
              </tr>
              <tr>
                <td>Mrigashirsha</td>
                <td>Emerald</td>
                <td>Green</td>
                <td>Wednesday</td>
                <td>Communication, Learning</td>
              </tr>
              <tr>
                <td>Ardra</td>
                <td>Hessonite</td>
                <td>Golden-brown</td>
                <td>Saturday</td>
                <td>Clarity, Growth</td>
              </tr>
              <tr>
                <td>Punarvasu</td>
                <td>Yellow Sapphire</td>
                <td>Yellow</td>
                <td>Thursday</td>
                <td>Wisdom, Luck</td>
              </tr>
              <tr>
                <td>Pushya</td>
                <td>Blue Sapphire</td>
                <td>Blue</td>
                <td>Saturday</td>
                <td>Spirituality, Protection</td>
              </tr>
              <tr>
                <td>Ashlesha</td>
                <td>Emerald</td>
                <td>Green</td>
                <td>Wednesday</td>
                <td>Intellect, Strategy</td>
              </tr>
              <tr>
                <td>Magha</td>
                <td>Ruby</td>
                <td>Red</td>
                <td>Sunday</td>
                <td>Authority, Legacy</td>
              </tr>
            </tbody>
          </ReadingTable>
        </div>

        <HighlightBox type="warning">
          <strong>Remember:</strong> Gemstones should be worn only after astrological consultation. The wrong gemstone can backfire. Use our <Link href="/tools/gemstone-recommender">Gemstone Recommender</Link> for personalized advice.
        </HighlightBox>

        <h3>Nakshatra Mantras</h3>

        <p>
          Chanting your Nakshatra's mantra daily amplifies its positive effects:
        </p>

        <div className="grid md:grid-cols-2 gap-3 my-6">
          {[
            { nakshatra: 'Ashwini', mantra: 'Om Ashwinyabhyam Namah' },
            { nakshatra: 'Bharani', mantra: 'Om Yamaya Namah' },
            { nakshatra: 'Kritika', mantra: 'Om Agniaye Namah' },
            { nakshatra: 'Rohini', mantra: 'Om Prajapataye Namah' },
            { nakshatra: 'Mrigashirsha', mantra: 'Om Somaya Namah' },
            { nakshatra: 'Ardra', mantra: 'Om Rudraya Namah' },
            { nakshatra: 'Punarvasu', mantra: 'Om Aditiyaya Namah' },
            { nakshatra: 'Pushya', mantra: 'Om Brhaspataye Namah' },
            { nakshatra: 'Ashlesha', mantra: 'Om Sarpebhyo Namah' },
            { nakshatra: 'Magha', mantra: 'Om Pitrubhyo Namah' },
          ].map((item, index) => (
            <div key={index} className="rd-card">
              <span>{item.nakshatra}:</span>
              <span className="ml-2">"{item.mantra}"</span>
            </div>
          ))}
        </div>

        <HighlightBox type="tip">
          <strong>Practice:</strong> Chant your Nakshatra mantra 108 times each morning for 40 days to see noticeable shifts in your life.
        </HighlightBox>

        <h3>Nakshatra Remedies & Life Practices</h3>

        <p>
          Beyond gemstones and mantras, here are Nakshatra-specific remedies:
        </p>

        <div className="space-y-3">
          {[
            { nakshatra: 'Ashwini', remedy: 'Donate medical supplies or help heal animals. Wear white clothes on Wednesdays.' },
            { nakshatra: 'Bharani', remedy: 'Practice intense physical exercise (yoga, gym). Engage in transformative work.' },
            { nakshatra: 'Kritika', remedy: 'Offer food to Sun (meditate facing sunrise). Build authority in your field.' },
            { nakshatra: 'Rohini', remedy: 'Nurture family bonds. Plant trees. Support agriculture or farming.' },
            { nakshatra: 'Mrigashirsha', remedy: 'Travel, read, learn new languages. Keep a journal.' },
            { nakshatra: 'Ardra', remedy: 'Meditate on letting go. Accept life\'s storms as teachers.' },
            { nakshatra: 'Punarvasu', remedy: 'Be generous with wealth. Help others restart their lives.' },
            { nakshatra: 'Pushya', remedy: 'Serve spiritually. Protect the vulnerable. Fast on Saturdays.' },
            { nakshatra: 'Ashlesha', remedy: 'Study occult sciences. Practice secret charity (unseen giving).' },
            { nakshatra: 'Magha', remedy: 'Respect ancestors. Perform family rituals. Maintain traditions.' },
          ].map((item, index) => (
            <div key={index} className="rd-card">
              <span>{item.nakshatra}:</span>
              <span className="ml-2">{item.remedy}</span>
            </div>
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Sparkles className="w-5 h-5" />
          </span>
          Your Nakshatra Journey
        </h2>

        <p>
          Your Nakshatra is your <strong>cosmic name</strong>—the star that watched you take your first breath and has been influencing your personality, talents, and destiny ever since.
        </p>

        <InfoCard title="Here's What You Now Know" icon={<Star className="w-5 h-5" />}>
          <FeatureList
            variant="check"
            items={[
              'Your Nakshatra reveals more about you than your Sun sign',
              'All 27 Nakshatras have specific personality profiles',
              'Your Nakshatra influences your career, relationships, and timing',
              'Specific remedies (gemstones, mantras, rituals) amplify Nakshatra benefits',
              'Nakshatra compatibility is crucial for marriage harmony',
            ]}
          />
        </InfoCard>

        {/* Final CTA */}
        <div className="rd-card rd-card--dark text-center my-8">
          <h3>Discover Your Birth Star Today</h3>
          <p>Calculate your Nakshatra and unlock the cosmic secrets your birth star has been hiding</p>
          <Link
            href="/tools/nakshatra"
            className="rd-btn">
            <Calculator className="w-5 h-5" />
            Calculate Your Nakshatra Now
          </Link>
        </div>

        {/* Related Tools */}
        <h3>Related Tools to Deepen Your Understanding</h3>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <RelatedToolCard
            title="Kundli Calculator"
            description="See all 9 planets & complete birth chart"
            href="/tools/kundli"
            icon={<Star className="w-5 h-5" />} />
          <RelatedToolCard
            title="Moon Sign Calculator"
            description="Understand your emotional nature"
            href="/tools/moon-sign"
            icon={<Moon className="w-5 h-5" />} />
          <RelatedToolCard
            title="Lagna Calculator"
            description="Know how the world perceives you"
            href="/tools/lagna"
            icon={<Sun className="w-5 h-5" />} />
          <RelatedToolCard
            title="Marriage Matching"
            description="Check Nakshatra compatibility with your partner"
            href="/tools/marriage-matching"
            icon={<Heart className="w-5 h-5" />} />
        </div>

        <HighlightBox type="important">
          <strong>Your Nakshatra is Your Superpower.</strong> Don't just know your Nakshatra—<em>live it</em>. Embrace your Nakshatra's strengths, work with your challenges, align your career with your cosmic nature, and watch how your life transforms when you stop fighting your cosmic blueprint and start collaborating with it.
        </HighlightBox>

{/* Journey transformation visual */}
        <div className="rd-card my-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="rd-seal rd-seal--l mx-auto mb-2"><Search className="w-6 h-6" aria-hidden="true" /></div>
              <h5>Discovery</h5>
              <p className="rd-small">Calculate</p>
            </div>
            <div className="text-center">
              <div className="rd-seal rd-seal--l mx-auto mb-2"><BookOpen className="w-6 h-6" aria-hidden="true" /></div>
              <h5>Understanding</h5>
              <p className="rd-small">Learn traits</p>
            </div>
            <div className="text-center">
              <div className="rd-seal rd-seal--l mx-auto mb-2"><Compass className="w-6 h-6" aria-hidden="true" /></div>
              <h5>Alignment</h5>
              <p className="rd-small">Apply wisdom</p>
            </div>
            <div className="text-center">
              <div className="rd-seal rd-seal--l mx-auto mb-2"><Sparkles className="w-6 h-6" aria-hidden="true" /></div>
              <h5>Transform</h5>
              <p className="rd-small">Live truth</p>
            </div>
          </div>
        </div>

      </section>

      <div className="rd-card rd-card--dark my-10 text-center">
        <p className="rd-eye">Free Birth Star Tool</p>
        <h3>Find Your Nakshatra, Pada &amp; Ruling Deity</h3>
        <p className="rd-small max-w-xl mx-auto">Includes all 27 Nakshatra artworks, deity portraits, planet rulers, gana, guna, nadi &amp; suitable careers.</p>
        <Link href="/tools/nakshatra" className="rd-btn">
          Open Nakshatra Calculator →
        </Link>
      </div>
    </div>
  );
}
