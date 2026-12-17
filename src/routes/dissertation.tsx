import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Satellite, Users, GraduationCap, FileText, MapPin, X, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/dissertation")({
  head: () => ({
    meta: [
      { title: "Accommodation Preference for Tourists in North Bengal — Ankita Bose" },
      { name: "description", content: "M.Sc. dissertation paper (PRS4201): a GIS and multi-criteria study of tourism attractiveness and accommodation preferences in the Darjeeling hills, JIS University Kolkata." },
      { property: "og:title", content: "Accommodation Preference for Tourists in North Bengal" },
      { property: "og:description", content: "M.Sc. Remote Sensing & GIS dissertation paper, JIS University Kolkata." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dissertation,
});

const authors = [
  "Aastha Bharati",
  "Ankita Bose",
  "Anjali Jaiswal",
  "Bandana Sasmal",
  "Barshali Manna",
  "Subhankar Pal",
  "Rohan Prasad",
];

// Images live in /public/dissertation/
const IMG = "/dissertation";

const Label = ({ children }: { children: React.ReactNode }) => (
  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">{children}</span>
);

const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-sm border border-border bg-background px-2 py-1 font-mono text-[11px] text-primary">{children}</span>
);

const Fig = ({ src, alt, caption }: { src: string; alt: string; caption: string }) => {
  const [open, setOpen] = useState(false);
  const url = `${IMG}/${src}`;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <figure className="mt-6">
      <button type="button" onClick={() => setOpen(true)} aria-label={`View full screen: ${alt}`} className="block w-full cursor-zoom-in">
        <img src={url} alt={alt} loading="lazy" className="w-full rounded-sm border border-border bg-white transition hover:border-primary" />
      </button>
      <figcaption className="mt-2 font-mono text-[11px] text-muted-foreground">{caption} · Click to enlarge</figcaption>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex cursor-zoom-out flex-col items-center justify-center bg-black/90 p-4"
        >
          <div className="absolute right-4 top-4 flex gap-2">
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-black/60 px-3 py-2 font-mono text-xs text-white hover:border-white"
            >
              <ExternalLink size={14} /> New tab
            </a>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-black/60 px-3 py-2 font-mono text-xs text-white hover:border-white"
            >
              <X size={14} /> Close
            </button>
          </div>
          <img src={url} alt={alt} className="max-h-[85vh] max-w-full rounded-sm bg-white object-contain" />
          <p className="mt-3 font-mono text-[11px] text-white/80">{caption}</p>
        </div>
      )}
    </figure>
  );
};

const Heading = ({ label, title }: { label: string; title: string }) => (
  <>
    <Label>{label}</Label>
    <h2 className="mt-2 text-2xl font-bold">{title}</h2>
  </>
);

const facts = [
  { v: "2,477.83 km²", l: "Hill area of the three sub-divisions (2011)" },
  { v: "26°27′–27°13′ N", l: "Latitude range of the district" },
  { v: "87°59′–88°53′ E", l: "Longitude range of the district" },
  { v: "2,134 m", l: "Altitude of Darjeeling town" },
];

const method = [
  { t: "Entropy Weights", d: "Objective criteria weights calculated from the spread of values across alternatives, so no weight is chosen by hand." },
  { t: "VIKOR Ranking", d: "Multi-criteria ranking that balances group utility against individual regret (V = 0.5). A lower Q value means a better rank." },
  { t: "GIS Analysis", d: "Proximity, viewshed, kernel density and route analysis in QGIS and ArcGIS ModelBuilder, with slope and relief as conditions." },
];

const tools = ["QGIS", "ArcGIS ModelBuilder", "Kernel Density", "AHP", "VIKOR", "Entropy", "ASTER DEM", "OpenStreetMap", "Python"];

const tableRows = [
  ["Annual visitors", "7–8 lakh", "1.8–2.2 lakh", "Under 1 lakh"],
  ["Distance from Siliguri", "~70 km", "~65 km", "~47 km"],
  ["Registered stays", "350+", "110+ homestays", "~60"],
  ["Online listings (Booking.com / Airbnb)", "200+", "90–100", "Under 40"],
  ["Attractions per 10 km²", "25–30", "~15", "Under 10"],
  ["Average review rating", "~4.2 / 5", "~4.4 / 5", "~4.0 / 5"],
  ["Built-up growth, 2001–2021", "+17%", "+9%", "Under 5%"],
  ["Daily waste", "45–50 t", "Under 20 t", "Under 20 t"],
];

const sources = [
  "West Bengal Tourism Department and district tourism records, including the Darjeeling District Statistical Handbook.",
  "Land use and land cover from Bhuvan and NRSC; terrain from ASTER DEM; roads from OpenStreetMap.",
  "Booking.com, Airbnb, TripAdvisor and Google Reviews listings and ratings, collected with Python.",
  "Field surveys: 32 registered homestays and 112 tourists across 15 properties in Lamahatta, Bara Mangwa and Pedong.",
];

const towns = [
  { n: "Darjeeling", v: "7–8 lakh visitors a year", w: "100%", c: "bg-red-600", d: "25–30 attractions per 10 km², clustered in the centre and west. Built-up area grew 17% from 2001 to 2021. Highest volume and infrastructure, lowest sustainability." },
  { n: "Kalimpong", v: "1.8–2.2 lakh visitors a year", w: "27%", c: "bg-lime-600", d: "About 15 attractions per 10 km², better spread out. Highest review rating and the most homestays. A balanced performer with cultural and eco-tourism potential." },
  { n: "Kurseong", v: "Under 1 lakh visitors a year", w: "12%", c: "bg-green-800", d: "Fewer than 10 attractions per 10 km² and less than 5% land change. Quiet and least disturbed, suited to heritage, bird watching and forest walks." },
];

const prefs = [
  { v: "~70%", d: "of domestic tourists prefer mid-range rooms at ₹1,000–₹3,000 a night. International visitors lean to heritage and tea-estate stays at ₹5,000 and above." },
  { v: "80%", d: "of highly rated accommodations lie within 500 m of an attraction, a transit hub or a town centre." },
  { v: "0.29 / 0.24", d: "AHP weights for “view” and “connectivity”, the two most valued features, often ahead of luxury or price." },
  { v: "62 → 290+", d: "registered homestays from 2018 to 2023. Of 112 surveyed guests, 76% chose a village stay for peace and authenticity." },
  { v: "90–95%", d: "peak-season occupancy in Darjeeling town, pushing demand into Kalimpong, Kurseong, Lava and Rishop." },
  { v: "2–4 km", d: "outside town is where car travellers book to avoid congestion. Shared-transport users stay near taxi stands." },
];

const planning = [
  "Divert some demand from Darjeeling town to Kalimpong and Kurseong, where attractiveness is high but pressure is low.",
  "Site new lodging near attractions and transport, and away from ecologically sensitive or steep zones.",
  "Back community homestays, which spread income more widely than large hotel chains do.",
  "Build post-COVID expectations into standards: private bathrooms, ventilation and individual cottages.",
];

const conclusion = [
  "Tourism is one of the main economic sectors of the Darjeeling hills. It brings income and jobs to remote areas, but it is growing without enough regulation. Mass tourism concentrated in a few towns has led to heavy construction, tree loss, congestion, waste and strain on water and sanitation.",
  "The GIS-based, semi-quantitative approach shows this imbalance clearly. Darjeeling is the flagship destination, with the most visitors, attractions and stays, but it ranks lowest on sustainability. Kalimpong balances attractiveness with spread-out sites and strong community homestays. Kurseong is the least disturbed and suits low-impact heritage and eco-tourism.",
  "Tourists choose accommodation near attractions and transport, and they value views and connectivity highly. Planners can use these patterns to site new lodging where demand and access already exist, to direct visitors to less crowded towns, and to keep development out of fragile areas. The method can be repeated for other districts.",
];

const references = [
  "Al-shorman, A., Atroshi, A. B., & Salameh, M. (2018). GIS-based suitability analysis for tourism development: A case study of Jordan. International Journal of Tourism Research, 20(6), 679–693.",
  "Chen, C., & Hwang, S. (2020). Applications of GIS in tourism planning: A review of methods and challenges. Journal of Spatial Planning and Design, 14(3), 215–230.",
  "Chi, S., Liu, C., & Chang, Y. (2020). Spatial proximity and tourist satisfaction: Evidence from cultural heritage sites. Tourism Management, 81, 104–116.",
  "Das, S., & Dutta, P. (2020). Tourism potential in North Bengal: An overview. Journal of Tourism and Cultural Heritage, 11(2), 35–48.",
  "García-Hernández, M., De la Calle-Vaquero, M., & Yubero, C. (2019). GIS and tourism: Tools for sustainable planning. Sustainable Tourism Development Journal, 12(2), 134–150.",
  "Hall, C. M., & Gössling, S. (2019). Sustainable tourism and global environmental change. Routledge Handbook of Tourism and Sustainability.",
  "Ibrahim, Y., Jamaluddin, R., & Idris, F. (2019). Ecotourism ranking using semi-quantitative GIS-based model: A Malaysian case study. Eco-Tourism Journal, 9(1), 20–38.",
  "Kim, S., Kim, S., & Han, H. (2017). Tourism attractiveness dimensions: A comparison between Asian and European tourists. Journal of Travel Research, 56(2), 230–245.",
  "Kumar, R., Pandey, V., & Singh, N. (2020). GIS-based analysis of tourism potential in Indian Himalayan regions. Mountain Research and Development, 40(4), 382–392.",
  "Mukherjee, S., & Ghosh, R. (2021). Challenges and prospects of tourism development in North Bengal. Indian Tourism Review, 8(1), 45–58.",
  "Rahman, A., Alam, S., & Sarker, S. (2021). Multi-criteria analysis in tourism site selection: GIS-based approach. Tourism Development Studies, 15(3), 88–101.",
  "Saarinen, J., Rogerson, C. M., & Hall, C. M. (2020). Accommodation and tourism sustainability: Trends and challenges. Tourism Geographies, 22(3), 431–448.",
  "WTTC. (2022). Economic impact of travel and tourism: India. World Travel and Tourism Council. https://www.wttc.org",
];

function Dissertation() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-sm border border-primary text-primary"><Satellite size={18} /></span>
            <span className="leading-tight">
              <span className="block font-serif font-bold">ANKITA BOSE</span>
              <span className="block font-mono text-[10px] text-primary">GIS ANALYST · RS SPECIALIST</span>
            </span>
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2 font-mono text-xs hover:border-primary">
            <ArrowLeft size={14} /> Back to Portfolio
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-6 py-16">
        <Label>Dissertation Paper · PRS4201</Label>
        <h1 className="mt-3 font-serif text-4xl font-bold leading-tight md:text-5xl">
          Accommodation Preference for Tourists in <span className="text-primary">North Bengal</span>
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Practical lab notebook submitted for the Master of Science in Remote Sensing &amp; GIS,
          2nd Year (4th Semester), Department of Earth Sciences and Remote Sensing.
        </p>

        <div className="mt-8 grid gap-4 rounded-sm border border-border bg-card p-6 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <GraduationCap className="mt-0.5 shrink-0 text-primary" size={18} />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Institution</div>
              <div className="mt-1 text-sm font-medium">JIS University, Kolkata – 700109, West Bengal</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <FileText className="mt-0.5 shrink-0 text-primary" size={18} />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Paper</div>
              <div className="mt-1 text-sm font-medium">PRS4201 · M.Sc. Remote Sensing &amp; GIS, 4th Semester</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 shrink-0 text-primary" size={18} />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Study Area</div>
              <div className="mt-1 text-sm font-medium">Darjeeling, Kalimpong &amp; Kurseong hills, North Bengal</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Users className="mt-0.5 shrink-0 text-primary" size={18} />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Authors</div>
              <div className="mt-1 text-sm font-medium">{authors.length} researchers</div>
            </div>
          </div>
        </div>

        <section className="mt-12">
          <Heading label="Research Team" title="Authors" />
          <div className="mt-5 flex flex-wrap gap-2">
            {authors.map((a) => (
              <span key={a} className={`rounded-sm border px-3 py-2 text-sm ${a === "Ankita Bose" ? "border-primary bg-card font-bold text-primary" : "border-border bg-card"}`}>
                {a}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <Heading label="Overview" title="About the Study" />
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Tourism is a main income source for the Darjeeling hills, alongside tea and timber. But it is
              concentrated in Darjeeling town, it is seasonal, and it puts heavy pressure on a fragile mountain
              environment. Most visitors arrive from April to June and in October, when the town’s services
              and roads are stretched.
            </p>
            <p>
              This study asks two linked questions. Which places are most attractive to visit? And where do
              tourists prefer to stay, so that new lodging can be planned instead of piling up in the same
              few spots? It answers them with GIS and multi-criteria decision analysis.
            </p>
          </div>
        </section>

        <section className="mt-12">
          <Heading label="Location" title="Study Area" />
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            The study covers the hill sub-divisions of Darjeeling district, in the northernmost part of West Bengal:
            Darjeeling Sadar, Kurseong and Kalimpong. Darjeeling, the “Queen of the Hills”, is known for its tea
            gardens, Himalayan views, the Darjeeling Himalayan Railway (a UNESCO World Heritage Site) and trekking
            routes to Sandakphu and Phalut.
          </p>
          <div className="mt-6 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.l} className="bg-card p-4">
                <div className="font-serif text-xl font-bold">{f.v}</div>
                <div className="mt-1 text-xs text-muted-foreground">{f.l}</div>
              </div>
            ))}
          </div>
          <Fig src="studyarea.jpg" alt="Location maps showing West Bengal within India and the Darjeeling hills study area with block boundaries" caption="Location of the study area and its block boundaries." />
        </section>

        <section className="mt-12">
          <Heading label="Approach" title="Methodology Highlights" />
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            A mixed-methods design: surveys and interviews combined with secondary data, analysed in GIS.
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {method.map((m) => (
              <div key={m.t} className="rounded-sm border border-border bg-card p-5">
                <h3 className="font-bold">{m.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{m.d}</p>
              </div>
            ))}
          </div>
          <Fig src="method.jpg" alt="Flow diagram: tourist spot analysis feeding a multi-criteria model for tourist accommodation, with criteria and conditions" caption="Methodological overview: tourist spot analysis feeds a multi-criteria model for accommodation." />
          <div className="mt-5 flex flex-wrap gap-2">{tools.map((t) => <Chip key={t}>{t}</Chip>)}</div>
        </section>

        <section className="mt-12">
          <Heading label="Data" title="Indicators and Sources" />
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Figures are as reported in the notebook, from sources dated 2019 to 2023.
          </p>
          <div className="mt-5 overflow-x-auto rounded-sm border border-border bg-card">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-border font-mono text-[11px] uppercase tracking-widest text-primary">
                  {["Indicator", "Darjeeling", "Kalimpong", "Kurseong"].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {tableRows.map((r) => (
                  <tr key={r[0]} className="border-b border-border last:border-0">
                    {r.map((c, i) => <td key={i} className={`px-4 py-3 ${i === 0 ? "font-medium" : "text-muted-foreground"}`}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            {sources.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </section>

        <section className="mt-12">
          <Heading label="Findings" title="Three Towns, Three Profiles" />
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Darjeeling leads on volume and infrastructure but ranks lowest on sustainability and congestion.
            Kalimpong is the balanced performer. Kurseong is quiet and least disturbed.
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {towns.map((t) => (
              <div key={t.n} className="rounded-sm border border-border bg-card p-5">
                <h3 className="font-bold">{t.n}</h3>
                <div className="mt-1 font-mono text-[11px] text-muted-foreground">{t.v}</div>
                <div className="mt-2 h-2 bg-border"><div className={`h-full ${t.c}`} style={{ width: t.w }} /></div>
                <p className="mt-3 text-sm text-muted-foreground">{t.d}</p>
              </div>
            ))}
          </div>
          <Fig src="hotspot.jpg" alt="Map of tourism attractiveness hotspots across Darjeeling, Kalimpong and Kurseong, from very low (red) to very high (dark green)" caption="Tourism attractiveness hotspots. Darjeeling’s dense cluster scores very low to low, while Kalimpong’s spread-out sites score high to very high." />
        </section>

        <section className="mt-12">
          <Heading label="Findings" title="How Tourists Choose Where to Stay" />
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {prefs.map((p) => (
              <div key={p.v}>
                <div className="font-serif text-3xl font-bold text-primary">{p.v}</div>
                <p className="mt-1 text-sm text-muted-foreground">{p.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            Accommodation preference maps, classed from very low to very high. Red pins are tourist spots.
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            <Fig src="darjeeling.jpg" alt="Accommodation preference map of Darjeeling" caption="Darjeeling" />
            <Fig src="kalimpong.jpg" alt="Accommodation preference map of Kalimpong" caption="Kalimpong" />
            <Fig src="kurseong.jpg" alt="Accommodation preference map of Kurseong" caption="Kurseong" />
          </div>
        </section>

        <section className="mt-12">
          <Heading label="Accessibility" title="Travel-Time Coverage of Tourist Spots" />
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            These maps mark the areas a tourist can cover from the tourist spots within 15, 30 and 60 minutes of
            travel. They show how far each town’s attractions reach, and where lodging would be within easy
            reach of them.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 font-mono text-[11px] text-muted-foreground">
            {[
              { c: "#e0b8ff", l: "Within 15 min" },
              { c: "#b8ffe0", l: "Within 30 min" },
              { c: "#ffe4b5", l: "Within 60 min" },
            ].map((k) => (
              <span key={k.l} className="inline-flex items-center gap-2">
                <span className="h-3 w-5 border border-border" style={{ background: k.c }} />
                {k.l}
              </span>
            ))}
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            <Fig src="travel-darjeeling.jpg" alt="Travel-time coverage map of Darjeeling: areas reachable from tourist spots within 15, 30 and 60 minutes" caption="Darjeeling" />
            <Fig src="travel-kalimpong.jpg" alt="Travel-time coverage map of Kalimpong: areas reachable from tourist spots within 15, 30 and 60 minutes" caption="Kalimpong" />
            <Fig src="travel-kurseong.jpg" alt="Travel-time coverage map of Kurseong: areas reachable from tourist spots within 15, 30 and 60 minutes" caption="Kurseong" />
          </div>
        </section>

        <section className="mt-12">
          <Heading label="Web Map" title="Connectivity and Tourist Amenities" />
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            These web maps put tourist spots and hotels together with the services around them: food, hospitals,
            nursing homes, medical shops, ATMs, bus depots and railway stations. The road and rail network
            (national highways, state highway SH12 and the railway) shows how each town connects to Siliguri
            and New Jalpaiguri.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <Fig src="connectivity-darjeeling.jpg" alt="Web map of Darjeeling showing tourist spots, hotels, food, hospitals, ATMs, bus depots, railway stations and the road network" caption="Darjeeling" />
            <Fig src="connectivity-kalimpong.jpg" alt="Web map of Kalimpong showing tourist spots, hotels, food, hospitals, ATMs, bus depots, railway stations and the road network" caption="Kalimpong" />
            <Fig src="connectivity-kurseong.jpg" alt="Web map of Kurseong showing tourist spots, hotels, food, hospitals, ATMs, bus depots, railway stations and the road network" caption="Kurseong" />
          </div>
        </section>

        <section className="mt-12">
          <Heading label="Implications" title="What It Means for Planning" />
          <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            {planning.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </section>

        <section className="mt-12">
          <Heading label="Summary" title="Conclusion" />
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
            {conclusion.map((c) => <p key={c}>{c}</p>)}
          </div>
        </section>

        <section className="mt-12">
          <Heading label="Sources" title="References" />
          <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm text-muted-foreground">
            {references.map((r) => <li key={r}>{r}</li>)}
          </ol>
        </section>

        <section className="mt-12 rounded-sm border border-border bg-surface-alt p-6">
          <Label>Keywords</Label>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Tourism Geography", "Accommodation Preference", "North Bengal", "VIKOR", "Entropy Weights", "Spatial Analysis", "GIS"].map((k) => <Chip key={k}>{k}</Chip>)}
          </div>
        </section>

        <p className="mt-12 border-t border-border pt-6 font-mono text-[11px] text-muted-foreground">
          DEPARTMENT OF EARTH SCIENCES AND REMOTE SENSING · JIS UNIVERSITY · KOLKATA – 700109
        </p>
      </article>
    </div>
  );
}
