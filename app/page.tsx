const badges = [
  "Action",
  "Adventure",
  "Dark Fantasy",
  "Shōnen Spirit",
  "Romance"
];

const themes = [
  "Memory as battleground: recollection reshapes reality, and anything forgotten warps into monsters.",
  "Legacy versus self-determination: every character wrestles with ancestry while forging a self-made creed.",
  "Love as resistance: intimate bonds catalyze new abilities and dismantle demonic fatalism.",
  "Justice through duality: institutions meant to protect can also corrupt; loyalty demands constant scrutiny.",
  "Ascension costs: godhood tempts, yet the story insists on empathy anchoring evolution."
];

const factions = [
  {
    name: "Eclipse Vanguard",
    tone: "Dramatic",
    summary:
      "A clandestine tribunal patrolling the liminal hours where waking and dreaming overlap. They recruit savants capable of weaponizing emotion.",
    agenda:
      "Stabilize the Riftline between mortal cities and the Umbral Court. They fight to keep demon enthronement cyclical, never permanent.",
    emblem:
      "A broken eclipse encircling a silver flame — light reborn out of shadow."
  },
  {
    name: "Veil Wardens",
    tone: "Mysterious",
    summary:
      "Archivists-turned-field agents who bind forgotten folktales into sigil-tattoos. They shepherd refugees from collapsed dreamscapes.",
    agenda:
      "Smuggle contraband memories away from the demon aristocracy while decoding prophecies latent in lullabies.",
    emblem: "Triangular veil split by a vertical glimmer signifying hidden truth."
  },
  {
    name: "Celestial Tribunal",
    tone: "Grand",
    summary:
      "A sacramental senate of astral judges. They decree which demons are eligible for sanctioned reincarnation.",
    agenda:
      "Maintain cosmic jurisprudence. Their edicts once slew An Jal, now they fear the boy made sovereign of the abyss.",
    emblem: "Nine-pointed halo orbiting an obsidian scale."
  },
  {
    name: "Sentinel Division",
    tone: "Hybrid Tactical",
    summary:
      "Weapons engineers blending martial arts with mnemonic circuitry. Their barracks float above the Mare Chronos lagoon.",
    agenda:
      "Manufacture anti-demon weaponry tuned to individual trauma signatures; arm the mortal resistance before the next eclipse rises.",
    emblem: "Twin runeblades crossing before a digital aurora."
  }
];

const characters = [
  {
    name: "An Jal Roktense",
    role: "Protagonist — Reluctant Demon King",
    description:
      "Marked by the Sapphire Sigil, An Jal awakens ancestral power that enthrones him as the first demon king with a mortal heart. His blade, Halcyon Grieve, cuts through time-lagged memories."
  },
  {
    name: "Angela Roktense",
    role: "Duetagonist — Empathic Chronomancer",
    description:
      "An Jal’s younger sister chronicles futures in braids of light. She anchors An Jal’s humanity by sharing pain through lullaby-rune duets."
  },
  {
    name: "Wakuri Shogo",
    role: "Antagonist — Eclipse Vanguard Defector",
    description:
      "Once An Jal’s mentor, Wakuri defected to bargain with the Umbral Court. His Void Rhyme gauntlets unspool enemies’ convictions."
  },
  {
    name: "Demura Aye",
    role: "Strategist — Veil Wardens Liaison",
    description:
      "An unrivaled tactician whose inkbound tattoos rewrite battlefields mid-conflict. She orchestrates the Pillar pact that keeps cities alive."
  },
  {
    name: "Rei Akizaku",
    role: "Lux Overseer — Moral Compass",
    description:
      "Leader of the Sentinel Division’s radiance corps. Rei welds light into choir-sabers and narrates the moral ledger during every assault."
  },
  {
    name: "Esimoto Den",
    role: "Umbra Enforcer — Shadow Executor",
    description:
      "Silent hunter who thrives in emotionless spaces. He executes treasonous memories, yet secretly composes poetry about redemption."
  },
  {
    name: "Kimi Tekkan",
    role: "Aegis Order Archivist",
    description:
      "Scholar of cursed jurisprudence; she translates Celestial Tribunal edicts for mortal comprehension and safeguards forbidden lullabies."
  },
  {
    name: "Kinoshita Umeko",
    role: "Rune Bureau Head — Arsenal Architect",
    description:
      "Crafts resonance cannons that sing in harmonic frequencies. Her innovation births the Resonant Valkyrie armor for Angela."
  },
  {
    name: "Waning Moon",
    role: "Twin — Memory Seeker",
    description:
      "Elder twin who devours dying stars to harvest recollection shards. He spies for An Jal within the Celestial Tribunal."
  },
  {
    name: "Waxing Moon",
    role: "Twin — Dream Cartographer",
    description:
      "Younger twin mapping the subconscious topographies where demons incubate. He installs astral waypoints for the resistance."
  },
  {
    name: "Kazuma Katayama",
    role: "Iron Pillar — Vanguard Commando",
    description:
      "Stoic guardian commanding magnetized chains. Despite the masculine name, she’s a war-maiden who choreographs battlefield tempos."
  },
  {
    name: "Keshuu",
    role: "Oracle — Phoenix Constable",
    description:
      "An immortal orphan who resurrects once each equinox. She warns An Jal of a romance that can save or doom the world."
  },
  {
    name: "Ekoitaka Yoichi",
    role: "Specter Unit Scout",
    description:
      "Savvy infiltrator wielding whispercraft drones. He maps sentinel corruption, delivering intel via scent-coded letters."
  },
  {
    name: "Mirai Mahomi",
    role: "Aqua Warden — Healer of Tides",
    description:
      "Marine mystic who floods battlefields with restorative tides. She is Angela’s confidant and teaches her to bend hope like water."
  },
  {
    name: "Futaba Mitsi",
    role: "Zephyr Marshal — Aerial Bladesinger",
    description:
      "Swift duelist dancing between skyscrapers. She becomes An Jal’s sparring partner, challenging his restraint with reckless joy."
  },
  {
    name: "Mitsubishi Otasuki",
    role: "Romantic Lead — Veil Warden Archivist",
    description:
      "Brilliant empath whose laughter disarms nightmares. She witnesses An Jal’s darkest metamorphosis and stays when heroes flee."
  },
  {
    name: "Kanon Tyres",
    role: "Rune Investigator — Philosophical Skeptic",
    description:
      "Interrogates prophecy with cold logic, yet secretly paints murals of the future city he hopes An Jal will spare."
  },
  {
    name: "Reikiou Shiranji",
    role: "Astral Arbiter — Cosmic Adversary",
    description:
      "High judge of the Celestial Tribunal, armored in lawsigils. He pronounces An Jal’s lineage illegal and wages ideological war."
  }
];

const plotBeats = [
  {
    stage: "Inciting Ember",
    description:
      "During the Fall of Mare Chronos, An Jal dies shielding Angela. The Celestial Tribunal crowns his lingering soul as Demon King to prevent cosmic collapse, resurrecting him with abyssal sovereignty."
  },
  {
    stage: "Chapter Arc — Luminous Debt",
    description:
      "An Jal returns to the mortal world hunted by Eclipse Vanguard defectors led by Wakuri. He allies with Veil Wardens to liberate memory refugees, forging the Dawn Accord."
  },
  {
    stage: "Plot Twist — The Fractured Mirror",
    description:
      "Angela discovers the Tribunal forged history to erase a parallel timeline where she ruled mercilessly. Wakuri reveals An Jal’s demon throne is a failsafe built by Angela’s future self."
  },
  {
    stage: "Romance Bloom — Emberbound",
    description:
      "Mitsubishi Otasuki coaxes An Jal to choreograph a remembrance dance. Their kiss activates the Halcyon Grieve’s human resonance, letting An Jal spare mortals he absorbs."
  },
  {
    stage: "Climactic Convergence",
    description:
      "At the Vault of Silent Stars, An Jal defies Tribunal judgment. He splits his heart, offering the demonic half to Angela while retaining enough humanity to rewrite the demon coronation rite."
  },
  {
    stage: "Denouement — Memory Ascendant",
    description:
      "The world stabilizes as memories become communal constellations. An Jal self-exiles, leaving Mitsubishi with the Luminary Crown and a promise to return when the final eclipse wanes."
  }
];

const dialogues = [
  {
    speaker: "An Jal Roktense",
    line:
      "If the abyss wants a king, it will kneel to the boy who still remembers how to love you."
  },
  {
    speaker: "Mitsubishi Otasuki",
    line:
      "Your scars hum like chorus lines, An Jal. Let me sing harmony before the silence swallows you."
  },
  {
    speaker: "Wakuri Shogo",
    line:
      "Mercy is a luxury of the living. Wear the crown or watch the mortal coil unravel, my sovereign."
  },
  {
    speaker: "Angela Roktense",
    line:
      "Brother, we are not just a memory; we are the future arguing with fate itself."
  }
];

const monologues = [
  {
    title: "An Jal’s Abyssal Oath",
    content:
      "They named me king so they could blame me for the darkness. But I am the fracture in their prophecy. I will not inherit ruin; I will redeem the ones who taught me to dream when even gods forbade it."
  },
  {
    title: "Angela’s Lullaby to the Future",
    content:
      "Timeline, listen. My brother’s heart is a lighthouse. I braid your tomorrow with strands of stardust, knotting each hope with my own pulse. If destiny resists, I will re-thread eternity."
  },
  {
    title: "Rei Akizaku’s Judgment",
    content:
      "Law without compassion calcifies into tyranny. I will burn sacred statutes before I witness another innocent condemned by automated divinity."
  }
];

const philosophies = [
  "Power must be relational; isolated strength rots into tyranny, but shared burdens birth revolutions.",
  "Truth is iterative. Every narrative retold refines justice, even when memory itself is weaponized.",
  "Love is strategic. Romance does not derail war—it refuels resilience and redefines victory conditions.",
  "Sacrifice should be cyclical. No hero should bear eternal pain; duty passes through community like breath."
];

const parallels = [
  "An Jal’s ascension mirrors the Tribunal’s fall — both gain power to save worlds, yet only one centers compassion.",
  "Wakuri’s betrayal parallels Angela’s resolved loyalty, illustrating how grief can splinter or refine destiny.",
  "Mitsubishi’s steadfast romance counters the demonic coronation, proving tenderness wields equal force as rage."
];

const impacts = [
  {
    type: "Personal",
    description:
      "An Jal learns to integrate trauma without erasing himself. Angela embraces leadership untainted by guilt. Mitsubishi crafts a haven for survivors, rediscovering her own joy."
  },
  {
    type: "Global",
    description:
      "The Riftline stabilizes, transforming war zones into memorial gardens. Cosmic law reforms, mandating empathy adjudicators within the Celestial Tribunal."
  }
];

const developmentNotes = [
  {
    heading: "Pacing & Structure",
    points: [
      "Arc progression follows a heartbeat rhythm: surge (action), linger (introspection), surge (revelation).",
      "Cliffhangers resolve with emotional payoffs before escalating stakes, preventing fatigue.",
      "Each major battle interlocks with a romance beat, ensuring momentum across genres."
    ]
  },
  {
    heading: "Consistency & Depth",
    points: [
      "Mnemonic magic obeys three laws: cost in memories, anchor in relationships, backlash via emotional bleed.",
      "World geography traces constellations; every region named after star myths harvested from forgotten lullabies.",
      "Character growth is tracked through transformed motifs—e.g., An Jal’s crown evolves from iron thorns to luminous vines."
    ]
  }
];

const femaleCastHighlights = [
  {
    name: "Angela Roktense",
    highlight:
      "Co-leads battles using chronomantic choirwork; her emotional intelligence dismantles Tribunal dogma."
  },
  {
    name: "Mitsubishi Otasuki",
    highlight:
      "Embodies resilient romance, leveraging empathy as tactical advantage on the battlefield."
  },
  {
    name: "Kazuma Katayama",
    highlight:
      "Commands frontline defense with magnetic choreography, redefining strength with grace."
  },
  {
    name: "Mirai Mahomi",
    highlight:
      "Heals cities by weaving tidal hymns, proving compassion can be an offensive strategy."
  },
  {
    name: "Futaba Mitsi",
    highlight:
      "Injects levity and daring into aerial combat, preventing despair from rooting in the squad."
  }
];

export default function Page() {
  return (
    <div>
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <h1 className="hero-title">Not Just a Memory</h1>
              <p className="hero-subtitle">
                An original action-adventure dark fantasy where An Jal Roktense rises
                as the first compassionate Demon King, rewriting the laws of gods,
                demons, and love itself.
              </p>
              <div className="hero-badges">
                {badges.map((badge) => (
                  <span className="badge" key={badge}>
                    {badge}
                  </span>
                ))}
              </div>
            </div>
            <div className="hero-card">
              <h2>Premise Snapshot</h2>
              <p>
                A fractured world drowns in cursed memories. When the Celestial
                Tribunal resurrects a teenage hero as Demon King to avert planetary
                collapse, he refuses to abandon his humanity. With his sister,
                allies, and a love destined to defy fate, An Jal challenges cosmic
                law and crafts a new covenant between light and shadow.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container section-content">
          <h2 className="section-heading">Worldbuilding & Premise</h2>
          <div className="two-column">
            <article className="card">
              <h3>The Realm of Reverent Dusk</h3>
              <p>
                Cities float atop memorial lagoons where forgotten stories crystallize
                into monsters called Eidolons. The Riftline, a shimmering horizon,
                divides mortal reality from the Umbral Court—an ever-shifting kingdom
                of demons born from abandoned dreams. Time fractures nightly, and
                memory tithes are collected as tax.
              </p>
              <ul>
                <li>Mare Chronos: A tidal metropolis where An Jal was crowned.</li>
                <li>Vault of Silent Stars: Tribunal stronghold storing erased futures.</li>
                <li>Echo Garden: Sanctuary forged by Mitsubishi for trauma survivors.</li>
              </ul>
            </article>
            <article className="card">
              <h3>Cosmic Cosmology</h3>
              <p>
                The cosmos obeys the Choir of Nine Echoes, each echo representing a
                moral law. When one echo fades, demons surge. The Demon King anchors
                the ninth echo—the Echo of Remembrance—yet An Jal refuses to weaponize
                oblivion, choosing synthesis instead of eradication.
              </p>
              <ul>
                <li>
                  Mnemonic Catalysts: Weapons forged from sacrificed memories, powered
                  by resolve.
                </li>
                <li>
                  Lullaby Sigils: Songs that stabilize time, sung primarily by Angela
                  and Mirai.
                </li>
                <li>
                  Tribunal Decrees: Living documents that rewrite the past when signed.
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container section-content">
          <h2 className="section-heading">Themes & Philosophy</h2>
          <div className="two-column">
            <article className="card">
              <h3>Guiding Tenets</h3>
              <ul>
                {themes.map((theme) => (
                  <li key={theme}>{theme}</li>
                ))}
              </ul>
            </article>
            <article className="card">
              <h3>Philosophical Backbone</h3>
              <ul>
                {philosophies.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
          <article className="card">
            <h3>Emotional Parallels</h3>
            <ul>
              {parallels.map((parallel) => (
                <li key={parallel}>{parallel}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container section-content">
          <h2 className="section-heading">Organizations & Power Structures</h2>
          <div className="grid">
            {factions.map((faction) => (
              <article className="card" key={faction.name}>
                <h3>{faction.name}</h3>
                <p>{faction.summary}</p>
                <ul>
                  <li>
                    <strong>Tone:</strong> {faction.tone}
                  </li>
                  <li>
                    <strong>Agenda:</strong> {faction.agenda}
                  </li>
                  <li>
                    <strong>Symbolism:</strong> {faction.emblem}
                  </li>
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container section-content">
          <h2 className="section-heading">Character Codex</h2>
          <div className="grid">
            {characters.map((character) => (
              <article className="character-card" key={character.name}>
                <div className="character-role">{character.role}</div>
                <h4>{character.name}</h4>
                <p className="character-desc">{character.description}</p>
              </article>
            ))}
          </div>
          <article className="card">
            <h3>Female Cast Focus</h3>
            <div className="list-pair">
              {femaleCastHighlights.map((item) => (
                <div key={item.name}>
                  <h4>{item.name}</h4>
                  <p>{item.highlight}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container section-content">
          <h2 className="section-heading">Plot Architecture</h2>
          <article className="card">
            <div className="timeline">
              {plotBeats.map((beat) => (
                <div className="timeline-item" key={beat.stage}>
                  <div className="timeline-year">{beat.stage}</div>
                  <p className="timeline-text">{beat.description}</p>
                </div>
              ))}
            </div>
          </article>
          <article className="card">
            <h3>Development Notes</h3>
            <div className="list-pair">
              {developmentNotes.map((note) => (
                <div key={note.heading}>
                  <h4>{note.heading}</h4>
                  <ul>
                    {note.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container section-content">
          <h2 className="section-heading">Voices & Inner Worlds</h2>
          <div className="two-column">
            <article className="card">
              <h3>Dialogues</h3>
              <div className="dialogue-grid">
                {dialogues.map((entry) => (
                  <div className="dialogue-card" key={entry.speaker}>
                    <div className="dialogue-speaker">{entry.speaker}</div>
                    <p className="dialogue-line">{entry.line}</p>
                  </div>
                ))}
              </div>
            </article>
            <article className="card">
              <h3>Inner Monologues</h3>
              <div className="dialogue-grid">
                {monologues.map((mono) => (
                  <div className="dialogue-card" key={mono.title}>
                    <div className="dialogue-speaker">{mono.title}</div>
                    <p className="dialogue-line">{mono.content}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
          <article className="quote-block">
            Even a demon king can cradle a lullaby. The abyss is not absence—it is
            potential waiting for someone brave enough to turn memory into mercy.
            <cite>— Narrative Epigraph, Volume 1</cite>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container section-content">
          <h2 className="section-heading">Impact & Legacy</h2>
          <div className="two-column">
            {impacts.map((impact) => (
              <article className="card" key={impact.type}>
                <h3>{impact.type} Impact</h3>
                <p>{impact.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container closing-section">
          <h3>Closing Stanza</h3>
          <p>
            The saga concludes with An Jal relinquishing absolute dominion to
            cultivate shared guardianship. Romance does not fade—it matures into a
            covenant guiding future generations. “Not Just a Memory” stands as a
            manifesto on how remembrance, love, and relentless courage can sculpt a
            world worth surviving.
          </p>
        </div>
      </section>
    </div>
  );
}
