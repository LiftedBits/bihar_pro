import { Link } from "react-router-dom";
import { Kicker } from "../typography/Kicker";
import { Button } from "../primitives/Button";
import { Card } from "../primitives/Card";
import { Placeholder } from "../primitives/Placeholder";

export function HeroThreeColumn() {
  return (
    <section className="px-6 md:px-16 pt-10 pb-6 grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] gap-8 lg:gap-10">
      <TodayRail />
      <FeaturedStory />
      <DiasporaDispatch />
    </section>
  );
}

function TodayRail() {
  return (
    <aside className="space-y-6">
      <div>
        <Kicker color="ink">Today · आज</Kicker>
        <Card variant="parchment" className="mt-2 p-4">
          <div className="font-display font-medium text-xl">
            24 April · <span className="deva">वैशाख ११</span>
          </div>
          <p className="mt-2 italic text-sm text-ink-2 dark:text-parchment/80">
            "On this day in 1540, Sher Shah Suri laid the Grand Trunk Road through Sasaram."
          </p>
          <div className="mt-3 font-mono text-[11px] tracking-[0.12em] text-ink-3">
            SUNRISE 5:21 · SUNSET 18:38
          </div>
        </Card>
      </div>

      <div>
        <Kicker color="ink">Word of the week</Kicker>
        <Card className="mt-2 p-4">
          <div className="deva font-medium text-4xl text-ink dark:text-parchment">
            गमछा
          </div>
          <div className="font-mono text-[11px] mt-1 text-ink-3">
            gamchha · Bhojpuri
          </div>
          <p className="mt-2 italic text-sm">
            a cotton towel; also turban, shade, affection.
          </p>
          <div className="mt-3 font-mono text-[11px] text-ink-3 flex gap-3">
            <span className="hover:text-ink cursor-pointer">↗ pronunciation</span>
            <span className="hover:text-ink cursor-pointer">↗ usage</span>
          </div>
        </Card>
      </div>

      <div>
        <Kicker color="ink">Numbers · संख्या</Kicker>
        <ul className="mt-2 text-sm">
          {[
            ["Cultures archived", "12"],
            ["Districts mapped", "38"],
            ["Profiles", "5"],
            ["Diaspora countries", "41"],
          ].map(([label, n]) => (
            <li
              key={label}
              className="py-1.5 flex justify-between border-b border-dashed border-line-soft last:border-b-0"
            >
              <span>{label}</span>
              <span className="font-mono">{n}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

function FeaturedStory() {
  return (
    <article>
      <Kicker color="sindoor">Featured story</Kicker>
      <h2 className="font-display font-medium text-4xl md:text-5xl mt-2 leading-[1.05] tracking-tight">
        The wall that <span className="italic text-saffron">remembers</span> a wedding
      </h2>
      <div className="deva text-xl md:text-2xl mt-2 text-ink-2 dark:text-parchment/80">
        एक दीवार जो शादी याद रखती है
      </div>
      <div className="mt-3 font-mono text-[11px] tracking-[0.12em] text-ink-3">
        By Sita Jha · 12 min read · April 2026
      </div>
      <Placeholder
        label="hero · Madhubani artist & wall, Jitwarpur"
        className="mt-4 h-72 md:h-96"
        motif="lotus"
      />
      <div className="mt-5 columns-1 md:columns-2 gap-8 text-base leading-[1.7] text-ink-2 dark:text-parchment/80">
        <p className="drop-cap mb-4">
          In Jitwarpur, the walls of houses do not stay silent. A wedding is painted in. A god is painted in. A child's first name appears in red around the doorframe and the rains come and the painting is renewed. The wall does not forget; it is only retold.
        </p>
        <p className="mb-4">
          The painters here — almost all women — have been working in the same lineage for centuries. The kachni style is dense and hatched. The bharni style is dense with colour. Both come from a place where the painting was never made for sale.
        </p>
        <p>
          What the wall remembers is more than a wedding. It is the line of the brush, the price of the dye, the long Friday afternoon when a daughter learned from her grandmother what a fish is supposed to look like when it is also a prayer.
        </p>
      </div>
      <div className="mt-5 flex gap-3">
        <Link to="/cultures/madhubani">
          <Button variant="solid">Read the full story →</Button>
        </Link>
        <Button variant="outline" size="sm">Save</Button>
      </div>
    </article>
  );
}

function DiasporaDispatch() {
  return (
    <aside className="space-y-7">
      <div>
        <Kicker color="haldi">Diaspora dispatch</Kicker>
        <Placeholder label="" className="mt-2 h-36" motif="sun" />
        <h3 className="font-display font-medium text-xl mt-3">Chhath, from Queens</h3>
        <div className="font-mono text-[11px] text-ink-3 mt-1">
          Vikram P. · NY → Patna
        </div>
        <p className="mt-2 text-sm text-ink-2 dark:text-parchment/80 leading-relaxed">
          The Hudson is not the Ganga, but at four in the morning, in October, with the soop and the sugarcane and someone's grandmother singing a sohar, it remembers it is.
        </p>
        <div className="mt-2 font-mono text-[11px] text-ink-3 flex gap-3">
          <span className="hover:text-ink cursor-pointer">↗ Read</span>
          <span className="hover:text-ink cursor-pointer">↗ All dispatches</span>
        </div>
      </div>

      <div>
        <Kicker color="ink">Recipe</Kicker>
        <h3 className="font-display font-semibold text-base mt-2">
          Eleven Chhaths of thekua
        </h3>
        <div className="font-mono text-[11px] text-ink-3 mt-1">
          By Asha Devi · 8 min
        </div>
        <p className="mt-2 text-sm text-ink-2 dark:text-parchment/80 leading-relaxed">
          A recipe from a woman who has counted her mothers in thekua for sixty years. Wheat, jaggery, ghee, and a particular kind of patience.
        </p>
      </div>

      <Card className="border-[1.5px] border-dashed !border-sindoor bg-sindoor/[0.04] p-4">
        <Kicker color="sindoor">Contribute</Kicker>
        <p className="mt-1 italic text-sm">
          A photo from your village. A song you remember. A correction.
        </p>
        <div className="mt-3">
          <Button variant="accent" size="sm">Add a piece →</Button>
        </div>
      </Card>
    </aside>
  );
}
