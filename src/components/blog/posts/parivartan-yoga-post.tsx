import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import { RefreshCcw, ArrowRightLeft, Star, Target, Zap, TrendingUp, CheckCircle, Users, Sparkles, Gem, Crown } from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  RelatedToolCard,
  StatsCard,
} from '../blog-content';

interface ParivatanYogaPostProps {
  locale: string;
}

export default function ParivatanYogaPost({ locale }: ParivatanYogaPostProps) {
  return (
    <div className="space-y-8">
      {/* Opening Box */}
      <HighlightBox type="tip">
        <h4>The Exchange of Power Yoga</h4>
        <p className="rd-small">
          Parivarthan Yoga is one of the rarest and most powerful yogas—created when two planets exchange their house positions.
          This mutual trade creates unusual power and opens unconventional success paths. If your life doesn&apos;t follow the normal path
          yet you succeed in unexpected ways, Parivarthan might be your secret advantage.
        </p>
      </HighlightBox>

      <StatsCard
        stats={[
          { label: 'Type', value: 'Exchange Yoga' },
          { label: 'Rarity', value: 'Very Rare' },
          { label: 'Power Level', value: 'Exceptional' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      {/* Section 1: What Is Parivarthan Yoga */}
      <section id="what-is-parivarthan">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <ArrowRightLeft className="w-5 h-5" />
          </span>
          What Is Parivarthan Yoga?
        </h2>

        <p>
          <strong>Parivarthan = Exchange/Swap.</strong> Parivarthan Yoga is a <strong>mutual exchange of planetary positions</strong> that creates unusual power. It occurs when two planets occupy each other&apos;s houses in your <Link href="/tools/kundli">birth chart</Link>.
        </p>


        {/* How It Forms */}
        <div className="rd-card mt-6">
          <h3 className="flex items-center gap-2">
            <RefreshCcw className="w-5 h-5" />
            How Parivarthan Forms
          </h3>
          <div className="space-y-3">
            <div className="rd-card flex items-center gap-3">
              <div className="rd-seal">A</div>
              <span>Planet A is in Planet B&apos;s house</span>
            </div>
            <div className="flex items-center justify-center">
              <ArrowRightLeft className="w-6 h-6" />
            </div>
            <div className="rd-card flex items-center gap-3">
              <div className="rd-seal">B</div>
              <span>Planet B is in Planet A&apos;s house</span>
            </div>
            <div className="rd-small text-center mt-3">
              = Mutual Exchange = Parivarthan Yoga!
            </div>
          </div>
        </div>

        {/* Exchange Mechanism */}
        <div className="rd-card mt-6">
          <h3 className="flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            The Exchange Mechanism
          </h3>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="rd-card flex items-center gap-2">
              <CheckCircle className="rd-yes w-5 h-5" />
              <span className="rd-small">Each planet accesses other&apos;s power</span>
            </div>
            <div className="rd-card flex items-center gap-2">
              <CheckCircle className="rd-yes w-5 h-5" />
              <span className="rd-small">Energies amplify each other</span>
            </div>
            <div className="rd-card flex items-center gap-2">
              <CheckCircle className="rd-yes w-5 h-5" />
              <span className="rd-small">Combined effect exceeds individual</span>
            </div>
            <div className="rd-card flex items-center gap-2">
              <CheckCircle className="rd-yes w-5 h-5" />
              <span className="rd-small">Creates unique synergy</span>
            </div>
          </div>
        </div>

        <HighlightBox type="note">
          <p className="rd-small">
            <strong>Hinglish Reality:</strong> &quot;Parivarthan Yoga matlab do planets apni positions swap karte hain. Iska matlab unusual power aur unconventional success paths. Jo log normal tarike se success nahi pa sakte, Parivarthan wale log unique tarike se bade successful ho jate hain.&quot;
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 2: How to Check */}
      <section id="how-to-check">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Target className="w-5 h-5" />
          </span>
          How to Check If You Have Parivarthan
        </h2>


        <div className="rd-card mt-6">
          <h3>Example of Parivarthan Detection</h3>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Planet</th>
                  <th>In House</th>
                  <th>House Lord</th>
                  <th>Lord&apos;s House</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Sun</td>
                  <td>5th</td>
                  <td>Mars</td>
                  <td>1st (Leo)</td>
                </tr>
                <tr>
                  <td>Mars</td>
                  <td>1st</td>
                  <td>Sun</td>
                  <td>5th (Aries)</td>
                </tr>
              </tbody>
            </ReadingTable>
          </div>
          <p className="rd-small rd-yes mt-3">Sun in Mars&apos; house + Mars in Sun&apos;s house = Parivarthan Yoga!</p>
        </div>

        {/* Strength Factors */}
        <div className="rd-card rd-card--good mt-6">
          <h3>Parivarthan is Stronger When:</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="rd-card flex items-center gap-2">
              <CheckCircle className="rd-yes w-5 h-5" />
              <span className="rd-small">Both planets are strong</span>
            </div>
            <div className="rd-card flex items-center gap-2">
              <CheckCircle className="rd-yes w-5 h-5" />
              <span className="rd-small">Exchange involves benefics</span>
            </div>
            <div className="rd-card flex items-center gap-2">
              <CheckCircle className="rd-yes w-5 h-5" />
              <span className="rd-small">Houses exchanged are important</span>
            </div>
            <div className="rd-card flex items-center gap-2">
              <CheckCircle className="rd-yes w-5 h-5" />
              <span className="rd-small">Multiple Parivarthans present</span>
            </div>
          </div>
        </div>

        <RelatedToolCard
          title="Check Your Parivarthan Yoga"
          description="Discover if planets exchange positions and access your unusual success potential"
          href="/tools/yoga-calculator"
        />
      </section>

      <SectionDivider />

      {/* Section 3: The 21 Exchanges */}
      <section id="exchanges">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          Key Planetary Exchanges
        </h2>


        {/* Exchange Cards - Showing key ones */}
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <Crown className="w-4 h-4" /> Sun-Jupiter Exchange
            </h4>
            <p className="rd-small"><strong>Effect:</strong> Authority with wisdom; natural mentor</p>
            <p className="rd-small"><strong>Success:</strong> Through guidance, expansion, growth</p>
            <p className="rd-small">Challenge: Over-expansion, losing focus</p>
          </div>

          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <Zap className="w-4 h-4" /> Sun-Mars Exchange
            </h4>
            <p className="rd-small"><strong>Effect:</strong> Authority with courage; bold leadership</p>
            <p className="rd-small"><strong>Success:</strong> Through bold action, taking risks</p>
            <p className="rd-small">Challenge: Recklessness if not controlled</p>
          </div>

          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <Users className="w-4 h-4" /> Moon-Venus Exchange
            </h4>
            <p className="rd-small"><strong>Effect:</strong> Emotions with beauty; artistic sensitivity</p>
            <p className="rd-small"><strong>Success:</strong> Through creativity, aesthetics</p>
            <p className="rd-small">Challenge: Over-sensitivity, dependency</p>
          </div>

          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" /> Mars-Saturn Exchange
            </h4>
            <p className="rd-small"><strong>Effect:</strong> Action with discipline; unstoppable persistence</p>
            <p className="rd-small"><strong>Success:</strong> Through steady effort, building empire</p>
            <p className="rd-small">Challenge: Slow progress, frustration</p>
          </div>

          <div className="rd-card rd-card--good">
            <h4 className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Mercury-Jupiter Exchange
            </h4>
            <p className="rd-small"><strong>Effect:</strong> Communication with wisdom; intellectual expansion</p>
            <p className="rd-small"><strong>Success:</strong> Through teaching, publishing, advising</p>
            <p className="rd-small rd-yes">Challenge: Scattered focus, indecision</p>
          </div>

          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <Gem className="w-4 h-4" /> Venus-Saturn Exchange
            </h4>
            <p className="rd-small"><strong>Effect:</strong> Desire with restriction; mature relationships</p>
            <p className="rd-small"><strong>Success:</strong> Through long-term investments, delayed rewards</p>
            <p className="rd-small">Challenge: Delay in pleasures, loneliness</p>
          </div>
        </div>

        <HighlightBox type="important">
          <p>21 Possible Exchanges:</p>
          <p className="rd-small">
            Each of the 7 main planets can exchange with 6 others, creating 21 unique Parivarthan combinations.
            Your specific exchange determines your unique success pathway.
          </p>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Section 4: Success Patterns */}
      <section id="patterns">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <TrendingUp className="w-5 h-5" />
          </span>
          Parivarthan Success Patterns
        </h2>

        <p>
          People with Parivarthan often succeed through unconventional means. Your exchange creates unique opportunities that others don&apos;t have.
        </p>

        <div className="rd-card">
          <h3>How Parivarthan Natives Succeed</h3>
          <div className="space-y-3">
            <div className="rd-card flex items-center gap-3">
              <CheckCircle className="rd-yes w-5 h-5" />
              <span><strong>Unconventional methods</strong> - paths others don&apos;t see</span>
            </div>
            <div className="rd-card flex items-center gap-3">
              <CheckCircle className="rd-yes w-5 h-5" />
              <span><strong>Unexpected opportunities</strong> - luck through exchanges</span>
            </div>
            <div className="rd-card flex items-center gap-3">
              <CheckCircle className="rd-yes w-5 h-5" />
              <span><strong>Trades and exchanges</strong> - barter, swaps, deals</span>
            </div>
            <div className="rd-card flex items-center gap-3">
              <CheckCircle className="rd-yes w-5 h-5" />
              <span><strong>Networking and connections</strong> - who you know matters</span>
            </div>
            <div className="rd-card flex items-center gap-3">
              <CheckCircle className="rd-yes w-5 h-5" />
              <span><strong>Synchronistic events</strong> - right place, right time</span>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Maximizing */}
      <section id="maximizing">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Zap className="w-5 h-5" />
          </span>
          Maximizing Exchange Power
        </h2>


        <div className="space-y-4 mt-6">
          <div className="rd-card">
            <h3>Strategy #1: Know Your Exchange</h3>
            <p className="rd-small">Identify exactly which planets exchange and understand what unique opportunities they create. This reveals your unconventional success pathway.</p>
          </div>

          <div className="rd-card">
            <h3>Strategy #2: Work Both Planets Together</h3>
            <p className="rd-small">Don&apos;t separate the exchanging planets. Use both energies simultaneously. If Sun-Jupiter exchange: combine authority (Sun) with wisdom (Jupiter) in everything.</p>
          </div>

          <div className="rd-card">
            <h3>Strategy #3: Embrace Unconventional Paths</h3>
            <p className="rd-small">Stop trying to succeed conventionally. Your exchange creates unique doorways. Look for trades, exchanges, barters, and deals that others overlook.</p>
          </div>

          <div className="rd-card rd-card--good">
            <div className="flex items-start gap-4">
              <div className="rd-seal rd-seal--l">
                <Gem className="w-7 h-7" />
              </div>
              <div>
                <h3>Strategy #4: Strengthen Both Planets</h3>
                <p className="rd-small">Wear gemstones for both exchanging planets. Chant mantras for both. Strengthening both simultaneously amplifies the exchange power exponentially.</p>
                <p className="rd-small rd-yes">This creates synergy: 1+1=3</p>
              </div>
            </div>
          </div>

          <div className="rd-card">
            <h3>Strategy #5: Time Your Actions</h3>
            <p className="rd-small">During <Link href="/tools/mahadasha">Mahadasha</Link> of either exchanging planet, your yoga activates strongly. Use these periods for major moves.</p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          Embrace Your Uniqueness
        </h2>


        <p>
          <strong>Here&apos;s the truth about Parivarthan Yoga:</strong> It creates <strong>exceptional advantages through unusual means</strong>. Don&apos;t follow the conventional path—your success comes through exchange, networking, and synchronicity.
        </p>

        <HighlightBox type="tip">
          <p>People with Parivarthan Yoga excel at:</p>
          <ul className="space-y-1 mt-2">
            <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Trading and exchanges of all kinds</li>
            <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Networking and leveraging connections</li>
            <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Finding opportunities others miss</li>
            <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Unconventional problem-solving</li>
            <li className="flex items-center gap-2"><CheckCircle className="rd-yes w-4 h-4" /> Creating win-win situations</li>
          </ul>
        </HighlightBox>

        <RelatedToolCard
          title="Unlock Your Exchange Power"
          description="Discover your unique Parivarthan combination and success pathway"
          href="/tools/yoga-calculator"
        />

        {/* Related Tools */}
        <div className="mt-8">
          <h3>Related Tools</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <Link href="/tools/kundli" className="rd-card">
              <p>Kundli Generator</p>
              <p className="rd-small">See all planetary positions</p>
            </Link>
            <Link href="/tools/mahadasha" className="rd-card">
              <p>Mahadasha Calculator</p>
              <p className="rd-small">Know when exchange activates</p>
            </Link>
            <Link href="/tools/raj-yoga" className="rd-card">
              <p>Raj Yoga Calculator</p>
              <p className="rd-small">See all positive yogas</p>
            </Link>
            <Link href="/tools/nakshatra" className="rd-card">
              <p>Nakshatra Calculator</p>
              <p className="rd-small">Understand deeper influences</p>
            </Link>
          </div>
        </div>

        <p className="text-center mt-8">
          Your unconventional path is your greatest advantage. Embrace it.
        </p>
      </section>
    </div>
  );
}
