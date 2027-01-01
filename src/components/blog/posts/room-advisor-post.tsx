import React from 'react';
import { Link } from '@/i18n/navigation';
import { ReadingTable } from '@/components/heritage/ReadingTable';
import {
  Home,
  Compass,
  Bed,
  Briefcase,
  Sofa,
  Palette,
  Droplets,
  Flame,
  Wind,
  Circle,
  Mountain,
  CheckCircle,
  XCircle,
  Tv,
  Music,
  Lightbulb,
  Sun,
  Moon,
  Star,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Clock,
  Sparkles
} from 'lucide-react';
import {
  InfoCard,
  HighlightBox,
  FeatureList,
  SectionDivider,
  StatsCard
} from '../blog-content';

interface RoomAdvisorPostProps {
  locale: string;
}

export default function RoomAdvisorPost({ locale }: RoomAdvisorPostProps) {
  const elements = [
    {
      name: 'Earth',
      direction: 'Southwest',
      color: 'Brown, Beige',
      represents: 'Grounding, stability, weight',
      furniture: 'Heavy pieces',
      use: 'Grounding, protection',
      icon: Mountain
    },
    {
      name: 'Water',
      direction: 'North/Northeast',
      color: 'Blue, Black',
      represents: 'Flow, emotion, clarity',
      furniture: 'North side',
      use: 'Career, communication',
      icon: Droplets
    },
    {
      name: 'Fire',
      direction: 'South/Southeast',
      color: 'Red, Orange',
      represents: 'Energy, transformation, action',
      furniture: 'South/Southeast',
      use: 'Energy, motivation, action',
      icon: Flame
    },
    {
      name: 'Air',
      direction: 'East/Northwest',
      color: 'White, Light colors',
      represents: 'Movement, freshness, clarity',
      furniture: 'East/Northwest windows',
      use: 'Ventilation, clarity',
      icon: Wind
    },
    {
      name: 'Space',
      direction: 'Center',
      color: 'Open',
      represents: 'Balance, emptiness',
      furniture: 'Keep center open',
      use: 'Energy circulation',
      icon: Circle
    }
  ];

  const directions = [
    { direction: 'North', element: 'Water', color: 'Blue', use: 'Career, opportunity' },
    { direction: 'Northeast', element: 'Water', color: 'Light Blue', use: 'Spirituality, health' },
    { direction: 'East', element: 'Air', color: 'White', use: 'New beginnings' },
    { direction: 'Southeast', element: 'Fire', color: 'Red', use: 'Energy, confidence' },
    { direction: 'South', element: 'Fire', color: 'Red', use: 'Fame, strength' },
    { direction: 'Southwest', element: 'Earth', color: 'Brown', use: 'Stability, grounding' },
    { direction: 'West', element: 'Air', color: 'White', use: 'Creativity, rest' },
    { direction: 'Northwest', element: 'Air', color: 'White', use: 'Helpful people, travel' }
  ];

  const roomColors = [
    { room: 'Master Bedroom', primary: 'Soft Blue, Cream, Lavender', secondary: 'Soft Green', avoid: 'Red, Bright colors' },
    { room: 'Guest Bedroom', primary: 'Warm Cream, Light Yellow', secondary: 'Soft Green', avoid: 'Dark colors' },
    { room: 'Home Office', primary: 'Light Yellow, White', secondary: 'Light Blue (focus)', avoid: 'Red (unless motivating)' },
    { room: 'Living Room', primary: 'Warm Cream, Light Orange', secondary: 'Gold, Soft Red', avoid: 'Cold/Dark tones' },
    { room: 'Kitchen', primary: 'White, Light Yellow', secondary: 'Soft Orange, Green', avoid: 'Blue, Black (water opposes fire)' },
    { room: 'Bathroom', primary: 'Light Blue, White', secondary: 'Soft Green', avoid: 'Dark colors' }
  ];

  return (
    <article>
      {/* Introduction */}
      <div className="rd-card mb-12">
        <p>
          <strong>&quot;Why does my room feel draining? How can I optimize my space?&quot;</strong>
        </p>
        <p>
          According to Vastu Shastra, <strong>your room&apos;s layout, furniture placement, and color scheme directly influence the energy flow, affecting your health, sleep, productivity, and well-being.</strong>
        </p>
        <p>
          Your <Link href="/tools/room-advisor">Room&apos;s Energy</Link> depends on:
        </p>
        <div className="grid md:grid-cols-5 gap-3">
          {[
            { icon: Compass, text: 'Direction (which way it faces)' },
            { icon: Sofa, text: 'Furniture placement' },
            { icon: Palette, text: 'Color scheme' },
            { icon: Sparkles, text: 'Clutter vs organization' },
            { icon: Sun, text: 'Natural light & air' }
          ].map((item, idx) => (
            <div key={idx} className="rd-card text-center">
              <item.icon className="w-5 h-5 mx-auto mb-1" />
              <p className="rd-small">{item.text}</p>
            </div>
          ))}
        </div>
      </div>


      {/* Stats Card */}
      <StatsCard
        stats={[
          { label: 'Directions', value: '8 + centre' },
          { label: 'Input', value: 'Room + direction' },
          { label: 'Based On', value: 'Vastu' },
          { label: 'Cost', value: 'FREE' },
        ]}
      />

      <HighlightBox type="tip">
        <p>Think About It:</p>
        <ul className="space-y-2">
          <li>• Some rooms feel instantly peaceful and energizing</li>
          <li>• Others feel heavy, draining, or chaotic</li>
          <li>• Some bedrooms give deep sleep</li>
          <li>• Others leave you restless</li>
        </ul>
        <p className="mt-3">This isn&apos;t psychology. It&apos;s Vastu science.</p>
      </HighlightBox>

      <SectionDivider />

      {/* Section 1: What is Vastu for Rooms */}
      <section id="what-is-vastu">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Home className="w-5 h-5" />
          </span>
          What is Vastu for Rooms?
        </h2>

        <p>
          <strong>Vastu Shastra</strong> (Science of Architecture) is an ancient Indian system of spatial design that harmonizes your living space with natural energy flows.
        </p>


        <InfoCard title="Core Principles">
          <p>Vastu works with:</p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rd-card">
              <p> The 5 Elements</p>
              <p className="rd-small">Earth, Water, Fire, Air, Space</p>
            </div>
            <div className="rd-card">
              <p> The 8 Directions</p>
              <p className="rd-small">North, South, East, West + diagonals</p>
            </div>
            <div className="rd-card">
              <p> Energy Flow</p>
              <p className="rd-small">Natural life force (prana) movement</p>
            </div>
            <div className="rd-card">
              <p> Balance</p>
              <p className="rd-small">Masculine & Feminine energy</p>
            </div>
          </div>
          <p className="mt-4">When these align, space thrives. When misaligned, space struggles.</p>
        </InfoCard>

        <InfoCard title="How It Works">
          <p>Your room has:</p>
          <FeatureList
            items={[
              'Energy entry points (windows, doors)',
              'Energy flow patterns (natural pathways)',
              'Energy dead zones (where flow stagnates)',
              'Energy amplification zones (where it concentrates)'
            ]}
            variant="check"
          />
          <p className="mt-4">Vastu positioning uses these for optimal results.</p>
        </InfoCard>

        <div className="rd-card my-8">
          <h4>Hinglish Reality</h4>
          <p>
            &quot;Room ka Vastu matlab aapke furniture aur décor ki placement se room ka energy affect hota hai. Agar sahi tarike se arrange karte ho toh room mein peace aati hai, sleep acha hota hai, productivity badhti hai.&quot;
          </p>
          <p className="rd-small mt-2">
            (Translation: Room Vastu is how your furniture and décor placement affects room energy. If arranged correctly, peace comes, sleep improves, productivity increases.)
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* Section 2: The 5 Elements & Directions */}
      <section id="elements-directions">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Compass className="w-5 h-5" />
          </span>
          The 5 Elements & Directions
        </h2>

        <h3>The 5 Elements in Vastu</h3>


        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 my-8">
          {elements.map((element) => {
            const IconComponent = element.icon;

            return (
              <div key={element.name} className="rd-card">
                <div className="flex items-center gap-3 mb-3">
                  <div className="rd-seal">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <h4>{element.name}</h4>
                    <p className="rd-small">{element.direction}</p>
                  </div>
                </div>
                <div className="rd-small space-y-1">
                  <p><strong>Color:</strong> {element.color}</p>
                  <p><strong>Represents:</strong> {element.represents}</p>
                  <p><strong>Use:</strong> {element.use}</p>
                </div>
              </div>
            );
          })}
        </div>

        <h3>The 8 Directions</h3>

        <div>
          <ReadingTable>
            <thead>
              <tr>
                <th>Direction</th>
                <th>Element</th>
                <th>Color</th>
                <th>Use</th>
              </tr>
            </thead>
            <tbody>
              {directions.map((dir, idx) => (
                <tr key={dir.direction}>
                  <td>{dir.direction}</td>
                  <td>{dir.element}</td>
                  <td>{dir.color}</td>
                  <td>{dir.use}</td>
                </tr>
              ))}
            </tbody>
          </ReadingTable>
        </div>
      </section>

      <SectionDivider />

      {/* Section 3: Bedroom Vastu */}
      <section id="bedroom-vastu">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Bed className="w-5 h-5" />
          </span>
          Bedroom Vastu Guide
        </h2>

        <p>
          Your bedroom is your personal sanctuary. Vastu here is critical for restful sleep and rejuvenation.
        </p>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="rd-card rd-card--good">
            <h4> BEST: Southwest</h4>
            <ul className="space-y-1">
              <li>• Grounded, stable, protective</li>
              <li>• Promotes deep sleep</li>
              <li>• Energy containment</li>
            </ul>
          </div>
          <div className="rd-card">
            <h4> GOOD: West Side</h4>
            <ul className="space-y-1">
              <li>• Calm, restful</li>
              <li>• Deep sleep support</li>
            </ul>
          </div>
          <div className="rd-card rd-card--warn">
            <h4> AVOID: Northeast</h4>
            <ul className="space-y-1">
              <li>• Too much energy</li>
              <li>• Difficult sleep</li>
            </ul>
          </div>
        </div>

        <InfoCard title="Bed Placement">
          <h4>CORRECT Placement:</h4>
          <FeatureList
            items={[
              'Head pointing South or West',
              'Bed against wall (not floating)',
              'Foot pointing North or East',
              'Equal space on both sides',
              'Not directly facing door'
            ]}
            variant="check"
          />
          <div className="mt-4 grid md:grid-cols-2 gap-4">
            <div className="rd-card rd-card--good">
              <p className="rd-small rd-yes"><strong>Why South/West:</strong> South = stability, grounding. West = rest, calm.</p>
            </div>
            <div className="rd-card rd-card--warn">
              <p className="rd-small rd-no"><strong>Why NOT North:</strong> Creates energy imbalance, disturbs sleep.</p>
            </div>
          </div>
        </InfoCard>

        {/* Bedroom Furniture Table */}
        <div className="my-8">
          <h4>Furniture Placement</h4>
          <div>
            <ReadingTable>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Position</th>
                  <th>Why</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { item: 'Bed', position: 'South/West', why: 'Grounding, stability' },
                  { item: 'Wardrobe', position: 'West/Southwest', why: 'Storage, grounding' },
                  { item: 'Desk', position: 'Northeast', why: 'Mental clarity' },
                  { item: 'Mirror', position: 'West/Northwest', why: 'Expansion of light' },
                  { item: 'Lights', position: 'Southwest (dim)', why: 'Calm energy' }
                ].map((row, idx) => (
                  <tr key={row.item}>
                    <td>{row.item}</td>
                    <td>{row.position}</td>
                    <td>{row.why}</td>
                  </tr>
                ))}
              </tbody>
            </ReadingTable>
          </div>
        </div>

        {/* Do's and Don'ts */}
        <div className="grid md:grid-cols-2 gap-6 my-8">
          <div className="rd-card rd-card--good">
            <h4 className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Bedroom DO&apos;s
            </h4>
            <ul className="space-y-2">
              <li> Keep room clean and organized</li>
              <li> Use soft, warm lighting</li>
              <li> Open windows daily (air flow)</li>
              <li> Use calming colors</li>
              <li> Keep plants (fresh air)</li>
              <li> Remove clutter</li>
            </ul>
          </div>
          <div className="rd-card rd-card--warn">
            <h4 className="flex items-center gap-2">
              <XCircle className="w-5 h-5" />
              Bedroom DON&apos;Ts
            </h4>
            <ul className="space-y-2">
              <li> Mirror facing bed (reflects energy)</li>
              <li> TV in bedroom (stimulation)</li>
              <li> Work materials visible (no rest)</li>
              <li> Red walls (stimulation)</li>
              <li> Clutter under bed (stagnant energy)</li>
              <li> Beam over bed (oppressive)</li>
            </ul>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 4: Office Vastu */}
      <section id="office-vastu">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Briefcase className="w-5 h-5" />
          </span>
          Work Room/Office Vastu
        </h2>

        <p>
          For productivity and success in work, your office Vastu is essential.
        </p>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="rd-card rd-card--good">
            <h4> BEST: Northeast</h4>
            <ul className="space-y-1">
              <li>• Mental clarity</li>
              <li>• Concentration boost</li>
              <li>• Intellectual success</li>
            </ul>
          </div>
          <div className="rd-card">
            <h4> GOOD: East Side</h4>
            <ul className="space-y-1">
              <li>• New ideas</li>
              <li>• Fresh energy</li>
              <li>• Positive beginnings</li>
            </ul>
          </div>
          <div className="rd-card rd-card--warn">
            <h4> AVOID: Southwest</h4>
            <ul className="space-y-1">
              <li>• Lethargy</li>
              <li>• Procrastination</li>
            </ul>
          </div>
        </div>

        <InfoCard title="Desk Placement">
          <h4>CORRECT Placement:</h4>
          <FeatureList
            items={[
              'Desk facing North or East',
              'Back to wall (not window)',
              'Facing door but not directly in front',
              'Clear view of room',
              'Above eye level = power'
            ]}
            variant="check"
          />
          <div className="mt-4 grid md:grid-cols-2 gap-4">
            <div className="rd-card rd-card--good">
              <p className="rd-small rd-yes"><strong>Why North/East:</strong> North = career opportunity. East = new ideas.</p>
            </div>
            <div className="rd-card rd-card--warn">
              <p className="rd-small rd-no"><strong>Why NOT South:</strong> Creates stress and conflict.</p>
            </div>
          </div>
        </InfoCard>

        {/* Office Optimization */}
        <div className="grid md:grid-cols-3 gap-4 my-8">
          <div className="rd-card">
            <h4> For Productivity</h4>
            <ul className="space-y-1">
              <li> Northeast desk with clear view</li>
              <li> Keep desk organized</li>
              <li> Plants for fresh energy</li>
              <li> Natural light from East/North</li>
              <li> Remove distractions</li>
            </ul>
          </div>
          <div className="rd-card">
            <h4> For Money</h4>
            <ul className="space-y-1">
              <li> Cash register North side</li>
              <li> Safe in Southwest</li>
              <li> Green plant (North/Southeast)</li>
              <li> Water element (North side)</li>
            </ul>
          </div>
          <div className="rd-card">
            <h4> For Clients</h4>
            <ul className="space-y-1">
              <li> Welcome area Southeast</li>
              <li> Red accent (energy)</li>
              <li> Welcoming seating arrangement</li>
              <li> Good lighting</li>
            </ul>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 5: Living Room Vastu */}
      <section id="living-room">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Sofa className="w-5 h-5" />
          </span>
          Living Room Vastu
        </h2>

        <p>
          For harmony, entertainment, and family bonding.
        </p>


        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="rd-card rd-card--good">
            <h4> BEST: Southeast/South</h4>
            <ul className="space-y-1">
              <li>• Entertainment energy</li>
              <li>• Social warmth</li>
              <li>• Gathering space</li>
            </ul>
          </div>
          <div className="rd-card">
            <h4> GOOD: East</h4>
            <ul className="space-y-1">
              <li>• Positive, welcoming</li>
            </ul>
          </div>
          <div className="rd-card rd-card--warn">
            <h4> AVOID: Southwest</h4>
            <ul className="space-y-1">
              <li>• Too grounding for social space</li>
            </ul>
          </div>
        </div>

        <InfoCard title="Sofa Placement">
          <h4>CORRECT Placement:</h4>
          <FeatureList
            items={[
              'Sofa facing Northeast (auspicious view)',
              'Seating in corners (stability)',
              'Not blocking main entrance',
              'TV Southeast or South'
            ]}
            variant="check"
          />
          <p className="rd-small mt-3"><strong>Why Northeast view:</strong> Prosperity direction, positive energy</p>
        </InfoCard>

        {/* Entertainment Setup */}
        <div className="grid md:grid-cols-2 gap-6 my-8">
          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <Tv className="w-5 h-5" />
              TV Placement
            </h4>
            <ul className="space-y-2">
              <li> Southeast corner</li>
              <li> Not directly facing sofa (sit angle)</li>
              <li> Air flow around TV</li>
            </ul>
          </div>
          <div className="rd-card">
            <h4 className="flex items-center gap-2">
              <Music className="w-5 h-5" />
              Music System
            </h4>
            <ul className="space-y-2">
              <li> Southeast (energy)</li>
              <li> High quality speakers</li>
              <li> Soothing music enhances</li>
            </ul>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Section 6: Color Schemes */}
      <section id="colors">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Palette className="w-5 h-5" />
          </span>
          Color Schemes by Room
        </h2>


        <div className="my-8">
          <ReadingTable>
            <thead>
              <tr>
                <th>Room</th>
                <th>Primary Colors</th>
                <th>Secondary</th>
                <th>Avoid</th>
              </tr>
            </thead>
            <tbody>
              {roomColors.map((room, idx) => (
                <tr key={room.room}>
                  <td>{room.room}</td>
                  <td>{room.primary}</td>
                  <td>{room.secondary}</td>
                  <td>{room.avoid}</td>
                </tr>
              ))}
            </tbody>
          </ReadingTable>
        </div>

        <HighlightBox type="important">
          <p>Color Selection Tips:</p>
          <ul className="space-y-1">
            <li>• <strong>Bedrooms:</strong> Calming colors promote sleep (avoid stimulating red)</li>
            <li>• <strong>Offices:</strong> Light colors enhance clarity and focus</li>
            <li>• <strong>Living rooms:</strong> Warm colors create welcoming energy</li>
            <li>• <strong>Kitchens:</strong> Avoid water colors (blue/black) as they oppose fire element</li>
          </ul>
        </HighlightBox>
      </section>

      <SectionDivider />

      {/* Conclusion */}
      <section id="conclusion">
        <h2 className="flex items-center gap-3">
          <span className="rd-seal">
            <Star className="w-5 h-5" />
          </span>
          Conclusion: Sacred Space
        </h2>

        <div className="rd-card">
          <p>
            Your room is your personal sanctuary.
          </p>

          <p>When optimized through Vastu:</p>
          <FeatureList
            items={[
              'Sleep deepens',
              'Energy increases',
              'Focus sharpens',
              'Peace settles',
              'Well-being blooms'
            ]}
            variant="check"
          />

          <p>
            Vastu isn&apos;t superstition. It&apos;s spatial science.
          </p>

          <div className="rd-card">
            <p>You can:</p>
            <ol className="space-y-2">
              <li><strong>1.</strong> Learn the principles (this guide)</li>
              <li><strong>2.</strong> Assess your room (current layout)</li>
              <li><strong>3.</strong> Make simple changes (positioning, colors)</li>
              <li><strong>4.</strong> Experience transformation (within weeks)</li>
            </ol>
          </div>

          {/* Timeline */}
          <div className="rd-card mt-6">
            <h4 className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Results Timeline
            </h4>
            <div className="rd-small grid grid-cols-4 gap-2 text-center">
              <div className="rd-card">
                <p>Week 1-2</p>
                <p>Subtle shifts</p>
              </div>
              <div className="rd-card">
                <p>Week 3-4</p>
                <p>Noticeable calm</p>
              </div>
              <div className="rd-card">
                <p>Month 2-3</p>
                <p>Major improvements</p>
              </div>
              <div className="rd-card">
                <p>Month 3+</p>
                <p>Sustained benefits</p>
              </div>
            </div>
          </div>

          <p className="mt-6 text-center">
            Start today. Transform your space.
          </p>
        </div>
      </section>

      {/* CTA */}
      <div className="rd-card rd-card--dark mt-12 text-center">
        <h3> Get Your Room Vastu Analysis</h3>
        <p>Discover optimal layout for your specific room</p>
        <Link
          href="/tools/room-advisor"
          className="rd-btn">
          Get Room Advisor Analysis →
        </Link>
      </div>

      {/* Related Tools */}
      <div className="rd-card mt-12">
        <h3>Related Tools</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/tools/house-number" className="rd-card">
            <h4>House Number</h4>
            <p className="rd-small">Home energy analysis</p>
          </Link>
          <Link href="/tools/lucky-color" className="rd-card">
            <h4>Lucky Color</h4>
            <p className="rd-small">Color optimization</p>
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
        <p className="rd-eye">Free Vastu Tool</p>
        <h3>Check Your Room Direction, Colours &amp; Remedies</h3>
        <p className="rd-small max-w-xl mx-auto">Get instant room-by-room placement tips, paint palettes &amp; practical non-structural remedies across 9 rooms and 9 directions.</p>
        <Link href="/tools/room-advisor" className="rd-btn">
          Open Room Vastu Advisor →
        </Link>
      </div>
    </article>
  );
}
