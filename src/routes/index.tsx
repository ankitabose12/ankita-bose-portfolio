import { createFileRoute, Link } from "@tanstack/react-router";
import { Layers, Satellite, Code2, Workflow, ShieldCheck, Map, Crosshair, Network, Image as ImageIcon, Download, ArrowRight, Mail, MapPin, Linkedin } from "lucide-react";
import profileAsset from "@/assets/ankita-profile.jpg.asset.json";
// import { ResourceAllocation } from '@tanstack/react-router';
// import { Route as  Resource_allocationRouteImport} from '../routes/resource_allocation'
import { Route as Resource_allocationRouteImport } from '../routes/resource_allocation';

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ankita Bose — GIS Analyst & Remote Sensing Specialist" },
      { name: "description", content: "Portfolio of Ankita Bose: GIS analysis, remote sensing, spatial modeling and Web GIS from Kolkata." },
      { property: "og:title", content: "Ankita Bose — GIS Analyst & Remote Sensing Specialist" },
      { property: "og:description", content: "Spatial analysis, remote sensing and Web GIS portfolio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = ["About", "Skills", "Projects", "Dissertation", "Contact"];

const Label = ({ children }: { children: React.ReactNode }) => (
  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">{children}</span>
);

const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-sm border border-border bg-background px-2 py-1 font-mono text-[11px] text-primary">{children}</span>
);

const stats = [
  { icon: Map, v: "500+ km²", d: "Digitized & geometrically validated" },
  { icon: Crosshair, v: "99.4%", d: "Positional QA/QC accuracy index" },
  { icon: Network, v: "15+", d: "Advanced cartographic deliverables" },
  { icon: ImageIcon, v: "Multi-Sensor", d: "Optical, SAR (Radar) & thermal TIR" },
];

const skills = [
  { icon: Layers, t: "Desktop GIS Suites", d: "Enterprise spatial data management, precision digitization, cartographic styling and georeferencing.", c: ["ArcGIS Pro", "ArcMap 10.8", "QGIS 3.x", "AutoCAD", "Google Earth Pro"] },
  { icon: Satellite, t: "Remote Sensing", d: "Multispectral reflectance, thermal calibration, radar SAR polarimetry, atmospheric correction and time-series extraction.", c: ["ERDAS Imagine", "ENVI 5.6", "ESA SNAP", "Google Earth Engine"] },
  { icon: Code2, t: "Spatial Code & Web", d: "Automated geoprocessing, spatial joins, coordinate conversions and interactive vector cloud mapping.", c: ["Python (GeoPandas)", "ArcPy", "Leaflet.js", "Rasterio", "QGIS2Web"] },
  { icon: Workflow, t: "Core Methodologies", d: "Quantitative modeling, topological cleaning, multi-criteria evaluations (AHP/FR) and spatial geostatistics.", c: ["Hydrology (DEM)", "LST & UHI Analysis", "Supervised ML", "Network Analysis"] },
];

const projects = [
  { t: "Resource Allocation", to: "/resource_allocation", d: "Suitability modeling with AHP to site public facilities across Kolkata wards." },
  { t: "Spatial Analysis", to: "/spatial_analysis", d: "Land surface temperature & urban heat island mapping from Landsat 8/9 TIRS." },
  { t: "Network Analysis", to: "/network_analysis", d: "Service-area and closest-facility routing for emergency response coverage." },
  { t: "Hazard & Environment", to: "/hazard_environment", d: "Flood susceptibility using DEM hydrology and Sentinel-1 SAR inundation extraction." },
  { t: "Web GIS", to: "/web_gis", d: "Interactive Leaflet dashboards publishing vector layers and time-series results." },
  { t: "Temporal Mapping", to: "/temporal_mapping", d: "Multi-temporal change detection and time-series mapping of land use, vegetation and urban growth from satellite archives." },
];
function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-sm border border-primary text-primary"><Satellite size={18} /></span>
            <span className="leading-tight">
              <span className="block font-serif font-bold">ANKITA BOSE</span>
              <span className="block font-mono text-[10px] text-primary">GIS ANALYST · RS SPECIALIST</span>
            </span>
          </a>
          <nav className="hidden gap-6 text-sm text-muted-foreground md:flex">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-primary">{n}</a>)}
          </nav>
          <a href="#contact" className="rounded-sm bg-primary px-4 py-2 font-mono text-xs text-primary-foreground">Get in Touch</a>
        </div>
      </header>

      <section className="bg-grid">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted-foreground">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary" /> AVAILABLE FOR GIS ANALYST & WEB GIS ROLES
            </span>
            <div className="mt-6 flex gap-6 font-mono text-[11px] text-muted-foreground"><span>[DATUM: WGS84 / UTM ZONE 45N]</span><span>RS SENSING PROTOCOL</span></div>
            <h1 className="mt-3 text-6xl font-bold tracking-tight md:text-7xl">ANKITA <span className="text-primary">BOSE</span></h1>
            <p className="mt-3 font-serif text-xl text-primary">GIS Analyst | Remote Sensing & Geospatial Specialist</p>
            <p className="mt-5 max-w-xl text-muted-foreground">Transforming complex satellite imagery, elevation models and spatial datasets into actionable intelligence. Specializing in spatial modeling, hydrological risk assessment and interactive Web GIS architecture.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow">Explore Spatial Portfolio <Map size={16} /></a>

<a
  href="/Ankita_Bose_resume.pdf"
  download="Ankita_Bose_resume.pdf"
  className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3 text-sm hover:border-primary"
>
  <Download size={16} /> Download CV
</a>
              <a href="#contact" className="inline-flex items-center gap-2 px-3 text-sm hover:text-primary">Contact <ArrowRight size={16} /></a>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-6">
              {[["Spatial Resolution", "10m / 30m", "Sentinel-2 · Landsat 9"], ["Primary Projection", "EPSG:4326", "UTM projected metrics"], ["Spatial Index", "H3 / Quad", "Hexagonal tessellation"]].map(([a, b, c]) => (
                <div key={a}><Label>{a}</Label><div className="mt-1 font-serif text-2xl font-bold">{b}</div><div className="font-mono text-[11px] text-muted-foreground">{c}</div></div>
              ))}
            </div>
          </div>
          <div className="rounded-sm border border-border bg-card p-4 shadow-glow">
            <div className="overflow-hidden rounded-sm border border-border">
             <img
  src="/ankita-profile.jpg"
  alt="Portrait of Ankita Bose"
  width={1672}
  height={941}
  className="aspect-[1672/941] w-full object-cover object-center"
/>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-20">
        <Label>About</Label>
        <h2 className="mt-2 text-4xl font-bold">Bridging Geography, Data Science & Remote Sensing</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">Applying geospatial statistics, topological rigor and machine learning to resolve complex environmental spatial queries, infrastructural deficits and hazard risks.</p>
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-6">
            {[
              { tag: "Postgraduate", y: "2023 — 2025", t: "M.Sc. in Remote Sensing & GIS", s: "IIS University, Kolkata, West Bengal", d: "Specialized research covering raster geoprocessing workflows, satellite radiometry, multispectral indices (NDVI, NDWI, NDBI), hydrological basin discretization and automated feature extraction via Python pipelines." },
              { tag: "Undergraduate", y: "2019 — 2022", t: "B.Sc. in Geography (Honours)", s: "Prasanta Chandra Mahalanobis Mahavidyalaya, WBSU", d: "Foundational grounding in geomorphology, climatology, thematic cartography, theodolite/plane table field surveying, spatial sampling and statistical geographic analysis." },
            ].map((e) => (
              <div key={e.t} className="rounded-sm border border-border bg-card p-6">
                <div className="flex justify-between"><Chip>{e.tag}</Chip><span className="font-mono text-xs text-muted-foreground">{e.y}</span></div>
                <h3 className="mt-4 text-2xl font-bold">{e.t}</h3>
                <p className="mt-1 text-sm text-primary">{e.s}</p>
                <p className="mt-3 text-sm text-muted-foreground">{e.d}</p>
              </div>
            ))}
            <div className="flex gap-4 rounded-sm border border-border bg-surface-alt p-6">
              <ShieldCheck className="shrink-0 text-primary" />
              <div><h3 className="text-xl font-bold">Spatial Integrity & Strict Topology</h3><p className="mt-1 text-sm text-muted-foreground">Every polygon, polyline and coordinate vertex follows stringent topological rules: zero self-intersections, no overlapping polygons and seamless DTM hydrological conditioning.</p></div>
            </div>
          </div>
          <div className="space-y-4">
            {stats.map((s) => (
              <div key={s.v} className="flex items-center gap-4 rounded-sm border border-border bg-card p-6">
                <span className="grid h-12 w-12 place-items-center rounded-sm border border-border text-primary"><s.icon size={20} /></span>
                <div><div className="font-serif text-3xl font-bold text-primary">{s.v}</div><div className="text-xs text-muted-foreground">{s.d}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="border-y border-border bg-surface-alt">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Label>Technical stack</Label>
          <h2 className="mt-2 text-4xl font-bold">Geospatial Systems & Analytical Tooling</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">Full-spectrum proficiency across industry-standard GIS applications, digital photogrammetric suites, spatial database architecture and web delivery frameworks.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {skills.map((s) => (
              <div key={s.t} className="flex flex-col rounded-sm border border-border bg-card p-6 transition hover:border-primary">
                <span className="grid h-11 w-11 place-items-center rounded-sm border border-border text-primary"><s.icon size={20} /></span>
                <h3 className="mt-5 text-xl font-bold">{s.t}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{s.d}</p>
                <div className="mt-5 flex flex-wrap gap-2">{s.c.map((c) => <Chip key={c}>{c}</Chip>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

<section id="projects" className="mx-auto max-w-6xl px-6 py-20">
        <Label>Case studies</Label>
        <h2 className="mt-2 text-4xl font-bold">Applied Spatial Projects</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <div key={p.t} className="flex flex-col rounded-sm border border-border bg-card p-6 transition hover:border-primary">
              <span className="font-mono text-xs text-muted-foreground">PRJ-0{i + 1}</span>
              <div className="mt-3">
                <Link
                  to={p.to as "/resource_allocation"}
                  className="inline-flex items-center gap-2 rounded-sm border border-primary/50 bg-primary/10 px-4 py-2 text-lg font-bold text-primary transition hover:bg-primary hover:text-primary-foreground"
                >
                  <span>{p.t}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="dissertation" className="border-t border-border bg-surface-alt">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Label>Dissertation</Label>
          <h2 className="mt-2 text-4xl font-bold">M.Sc. Dissertation Paper</h2>
          <div className="mt-10 rounded-sm border border-border bg-card p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Chip>M.Sc. Remote Sensing &amp; GIS · Paper PRS4201</Chip>
              <span className="font-mono text-xs text-muted-foreground">JIS University, Kolkata · 4th Semester</span>
            </div>
            <h3 className="mt-5 font-serif text-2xl font-bold md:text-3xl">Accommodation Preference for Tourists in North Bengal</h3>
            <p className="mt-4 max-w-3xl text-sm text-muted-foreground">A geospatial study of tourist accommodation preferences across North Bengal, combining field surveys, spatial sampling and GIS-based analysis to map how visitors choose where to stay and what drives those choices.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Field Survey", "Spatial Sampling", "Tourist Mapping", "GIS Analysis", "North Bengal"].map((k) => <Chip key={k}>{k}</Chip>)}
            </div>
            <Link to="/dissertation" className="mt-8 inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-medium text-primary-foreground">
              Read the Paper <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-border bg-grid">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <Label>Contact</Label>
          <h2 className="mt-2 text-4xl font-bold">Let's map something together</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
<a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=ankitabose716@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 text-primary-foreground"
>
  <Mail size={16} /> ankitabose716@gmail.com
</a>
            <a href="https://www.linkedin.com/in/ankita-bose-9b2830292/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3"><Linkedin size={16} /> LinkedIn</a>
            <span className="inline-flex items-center gap-2 px-5 py-3 text-muted-foreground"><MapPin size={16} /> Kolkata, West Bengal</span>
          </div>
          <p className="mt-12 font-mono text-[11px] text-muted-foreground">© 2026 ANKITA BOSE · EPSG:4326</p>
        </div>
      </section>
    </div>
  );
}
