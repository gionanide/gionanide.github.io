/* Page components: Home / About / Projects / Publications / Now / Contact */
const { useState: uS, useEffect: uE } = React;

const LINKS = {
  email: 'gionanidis.csp@gmail.com',
  github: 'https://github.com/gionanide',
  scholar: 'https://scholar.google.com/citations?user=DkfKPlMAAAAJ&hl=en&oi=ao',
  linkedin: 'https://gr.linkedin.com/in/manos-gionanidis-292bb2200',
  fda: 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K241696',
  unica: 'https://www.unica-project.eu/',
  dicenet: 'https://ieeexplore.ieee.org/document/10182328',
  qcgap: 'https://doi.org/10.1109/ACCESS.2026.3756184',
  labels: 'https://doi.org/10.3390/diagnostics16233934',
};
window.LINKS = LINKS;

/* ---------- HOME ---------- */
function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Capabilities />
      <NewsList />
    </>
  );
}

function SelectedWork() {
  const items = [
    { id: 'graphrag', tag: '01 — NLP / Graph', title: 'GraphRAG for Greek tax law', year: '2025—', img: 'figures/graphrag.png' },
    { id: 'risk',     tag: '02 — Medical Imaging', title: 'Endpoint-aware risk triage for segmentation', year: 'In review', img: 'figures/risk-triage.jpg' },
    { id: 'ortho',    tag: '03 — Clinical / FDA', title: 'X-ray segmentation for pre-op templating', year: '2023—', img: 'figures/xray-segmentation.png' },
  ];
  return (
    <section className="shell">
      <div className="section-head">
        <div className="label">Selected Work</div>
        <h2>Recent <em>research</em><br/>and shipped systems.</h2>
      </div>
      <div className="work-grid">
        {items.map((it, i) => (
          <a key={it.id} href="#projects" className="work-card" style={{ '--i': i }}>
            <div className="work-thumb">
              <img src={it.img} alt="" className="work-img" />
              <div className="work-thumb-overlay">
                <span className="work-tag">{it.tag}</span>
                <span className="work-arrow">↗</span>
              </div>
            </div>
            <div className="work-meta">
              <h3>{it.title}</h3>
              <span className="work-year">{it.year}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Capabilities() {
  const caps = [
    { k: 'Testing & validation', v: 'I test whether the measurements from medical imaging AI can be trusted, from the FDA filing to monitoring after release.' },
    { k: 'Medical imaging', v: 'Segmentation, classification, and clinical-grade ML — built to survive contact with real patient data and regulators.' },
    { k: 'RAG & agentic AI', v: 'Retrieval-augmented and graph-based reasoning systems for legal, regulated, and document-heavy domains.' },
    { k: 'Recommendation', v: 'Personalized prediction and ranking systems — coverage-aware, calibrated, and grounded in published research.' },
  ];
  return (
    <section className="shell">
      <div className="section-head">
        <div className="label">What I Do</div>
        <h2>Cross the gap from <em>paper</em><br/>to product.</h2>
      </div>
      <div className="caps-grid">
        {caps.map((c, i) => (
          <div className="cap" key={c.k}>
            <span className="cap-num">{String(i + 1).padStart(2, '0')}</span>
            <h4>{c.k}</h4>
            <p>{c.v}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function NewsList() {
  const news = [
    ['Nov 2026', 'Label-change paper on right ventricular ejection fraction published in Diagnostics.', '#publications'],
    ['Nov 2026', 'Quality-control transfer gap paper on cardiac MRI measurements published in IEEE Access.', '#publications'],
    ['Oct 2026', 'Silent failures paper published in the STACOM proceedings, MICCAI 2026.', '#publications'],
    ['2025',     'Started PhD at the University of Ioannina, working on the EU-funded UNiCA cancer imaging consortium.'],
    ['2025',     'Joined Dialectica as a Data Scientist — document intelligence and speech-based interview systems at scale.'],
    ['2024',     'FDA 510(k) clearance granted for the Ortho AI templating product (K241696).'],
    ['2023',     'DICE-Net published in IEEE Access.'],
    ['2022',     'SecDev paper accepted: text augmentation for vulnerability-to-technique mapping.'],
  ];
  return (
    <section className="shell">
      <div className="section-head">
        <div className="label">News</div>
        <h2>Recent <em>milestones</em>.</h2>
      </div>
      <ul className="notes">
        {news.map(([d, t, href], i) => (
          <li key={i}>
            <a href={href || '#about'}>
              <span className="notes-d">{d}</span>
              <span className="notes-t">{t}</span>
              <span className="notes-arr">→</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- ABOUT ---------- */
function AboutPage() {
  return (
    <section className="shell about-wrap">
      <div className="about-head">
        <div className="eyebrow">About — 2026</div>
        <h1 className="about-title">
          A researcher who'd<br/>
          rather <em>ship</em> than<br/>
          publish in silence.
        </h1>
      </div>

      <div className="about-grid">
        <aside className="about-side">
          <div className="about-portrait">
            <GenThumb seed="emmanouil-2026" kind="rings" />
            <div className="about-portrait-cap">— Thessaloniki, Greece</div>
          </div>
          <div className="about-facts">
            <div className="fact"><span>Based</span><span>Thessaloniki, GR</span></div>
            <div className="fact"><span>PhD</span><span>Univ. of Ioannina</span></div>
            <div className="fact"><span>Role</span><span>ML Researcher & Engineer</span></div>
          </div>
        </aside>

        <div className="about-body">
          <p className="lead">
            I'm a machine-learning researcher and engineer. Most of my work
            sits somewhere between a paper and a product.
          </p>
          <p>
            Lately that's meant medical imaging, retrieval-augmented and agentic
            systems, and recommendation. I've worked on an FDA 510(k)-cleared
            imaging product (<a href={LINKS.fda} target="_blank" rel="noopener">K241696</a>),
            on graph-grounded RAG for legal text, and on coverage-aware
            recommendation that ended up as a peer-reviewed paper. My PhD at the
            University of Ioannina is part of the EU-funded
            <a href={LINKS.unica} target="_blank" rel="noopener"> UNiCA</a>
            consortium on cancer treatment imaging.
          </p>
          <p>
            What I find interesting: uncertainty, region-aware risk, graph-grounded
            retrieval, and the unglamorous engineering of getting a model to behave
            once it leaves the notebook. I'm drawn to problems where the easy
            metric is misleading — where being right on average isn't the same as
            being useful, and where the gap between "works on the test set" and
            "works in front of a clinician, a lawyer, or an end user" is the
            actual research question.
          </p>

          <div className="about-cv">
            <div className="cv-row">
              <span className="cv-y">2025 — now</span>
              <span className="cv-w"><strong>PhD Candidate</strong> · Univ. of Ioannina</span>
              <span className="cv-d">UNiCA: deep learning for cancer treatment imaging.</span>
            </div>
            <div className="cv-row">
              <span className="cv-y">2025 — now</span>
              <span className="cv-w"><strong>Data Scientist</strong> · Dialectica</span>
              <span className="cv-d">Document intelligence + speech-based interview systems at scale.</span>
            </div>
            <div className="cv-row">
              <span className="cv-y">2025 — 2026</span>
              <span className="cv-w"><strong>Co-founder</strong> · Grad2Sigma</span>
              <span className="cv-d">3D reconstruction software for knee surgery templating.</span>
            </div>
            <div className="cv-row">
              <span className="cv-y">2023 — now</span>
              <span className="cv-w"><strong>Lead AI Researcher & Engineer</strong> · Ortho AI</span>
              <span className="cv-d">FDA-cleared X-ray segmentation; post-market monitoring.</span>
            </div>
            <div className="cv-row">
              <span className="cv-y">2022</span>
              <span className="cv-w"><strong>SecDev paper</strong> · IEEE</span>
              <span className="cv-d">Vulnerability descriptions → MITRE ATT&CK techniques.</span>
            </div>
            <div className="cv-row">
              <span className="cv-y">2021</span>
              <span className="cv-w"><strong>MLSP paper</strong> · IEEE</span>
              <span className="cv-d">Coverage-based opinion recommendation.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- PROJECTS ---------- */
function ProjectsPage() {
  const [filter, setFilter] = uS('all');
  const projects = [
    { id: 'graphrag', t: 'GraphRAG for Greek tax law', y: '2025—', c: 'nlp', img: 'figures/graphrag.png',
      d: 'A retrieval-augmented advisor system grounded in graph representations of Greek tax legislation. Aims to handle the cross-references and definitional inconsistencies that vector retrieval alone struggles with in legal domains.',
      meta: 'upSignal',
      tags: ['NLP', 'RAG', 'Graph'] },
    { id: 'unica', t: 'UNiCA: deep learning for cancer treatment imaging', y: '2025—', c: 'medical', img: 'figures/unica.png',
      d: 'PhD work as part of the Unified Network for International Cancer Advancement, an EU consortium developing imaging methodologies to support cancer treatment decisions across collaborating institutions.',
      meta: 'EU4H · Univ. of Ioannina',
      tags: ['Medical Imaging', 'PhD', 'EU'] },
    { id: 'risk', t: 'Endpoint-aware risk triage for medical image segmentation', y: 'In review', c: 'medical', img: 'figures/risk-triage.jpg',
      d: 'A lightweight region-aware scoring layer that reweights segmentation predictions by clinical risk. Evaluated on histopathology and polyp segmentation datasets. The goal is to surface the regions where a missed prediction matters most, rather than treating every pixel equally.',
      meta: 'Currently under revision',
      tags: ['Segmentation', 'Risk', 'Histopathology'] },
    { id: 'grad2sigma', t: '3D reconstruction for total knee arthroplasty templating', y: '2025—2026', c: 'medical', img: 'figures/grad2sigma.jpg',
      d: 'Co-founded venture developing 3D reconstruction software for pre-operative knee surgery planning. Combines deep-learning bone segmentation with reconstruction algorithms for per-patient implant templating.',
      meta: 'Grad2Sigma',
      tags: ['3D', 'Surgery', 'Co-founded'] },
    { id: 'ortho', t: 'FDA-cleared X-ray segmentation for pre-op templating', y: '2023—', c: 'medical', img: 'figures/xray-segmentation.png',
      d: 'Lead the R&D of the segmentation models powering an automated radiological image-processing product for hip, spine, and knee templating. Cleared by the FDA under 510(k) K241696. Built the bootstrap-based statistical validation pipeline for regulatory reporting and the post-market monitoring stack for data drift and retraining triggers.',
      meta: 'Ortho AI',
      tags: ['FDA', 'X-ray', 'Production'] },
    { id: 'power', t: 'Power analysis for FDA-aligned model monitoring', y: '2024', c: 'medical', img: 'figures/power-analysis.png',
      d: 'Companion deliverable to the Ortho AI templating product, supporting its FDA-aligned monitoring requirements.',
      meta: 'Ortho AI · Regulatory',
      tags: ['Statistics', 'Regulatory'] },
    { id: 'dicenet', t: 'DICE-Net: Convolution-Transformer for Alzheimer detection in EEG', y: '2023', c: 'medical', img: 'figures/dicenet.png',
      d: "A hybrid convolution-transformer architecture for Alzheimer's disease detection from EEG signals. Combines local feature extraction with longer-range attention over the temporal axis. Co-authored with the University of Ioannina medical informatics group.",
      meta: 'IEEE Access',
      tags: ['EEG', 'Transformer', 'Published'],
      link: LINKS.dicenet },
    { id: 'secdev', t: 'Mapping vulnerability descriptions to adversary techniques', y: '2022', c: 'nlp', img: 'figures/secdev.png',
      d: 'NLP-based tool that ingests vulnerability descriptions and predicts which MITRE ATT&CK adversary techniques they enable. Adopted by HivePro to help companies prioritize cybersecurity planning. Investigated the role of text augmentation in low-data regimes for this task.',
      meta: 'IEEE SecDev · 2022',
      tags: ['NLP', 'Security', 'Published'] },
  ];
  const filters = [
    { k: 'all', l: 'All' },
    { k: 'medical', l: 'Medical Imaging' },
    { k: 'nlp', l: 'NLP / Other' },
  ];
  const visible = filter === 'all' ? projects : projects.filter(p => p.c === filter);

  return (
    <section className="shell projects-wrap">
      <div className="about-head">
        <div className="eyebrow">Projects — Index</div>
        <h1 className="about-title">
          Working <em>archive</em>
        </h1>
      </div>

      <div className="proj-filterbar">
        <div className="proj-filters">
          {filters.map(f => (
            <button key={f.k}
              className={'proj-filter ' + (filter === f.k ? 'on' : '')}
              onClick={() => setFilter(f.k)}>
              {f.l}
              <span className="proj-filter-n">
                {f.k === 'all' ? projects.length : projects.filter(p => p.c === f.k).length}
              </span>
            </button>
          ))}
        </div>
        <div className="proj-count">{visible.length} / {projects.length}</div>
      </div>

      <div className="proj-list">
        {visible.map((p, i) => {
          const Outer = p.link ? 'a' : 'article';
          const outerProps = p.link ? { href: p.link, target: '_blank', rel: 'noopener' } : {};
          return (
            <Outer className="proj-row" key={p.id} style={{ '--i': i }} {...outerProps}>
              <div className="proj-row-thumb">
                <img src={p.img} alt="" className="proj-row-img" />
              </div>
              <div className="proj-row-body">
                <div className="proj-row-top">
                  <span className="proj-row-c">{p.meta}</span>
                  <span className="proj-row-y">{p.y}</span>
                </div>
                <h3 className="proj-row-t">{p.t}</h3>
                <p className="proj-row-d">{p.d}</p>
                <div className="proj-row-tags">
                  {p.tags.map(t => <span className="tag" key={t}>{t}</span>)}
                </div>
              </div>
              <div className="proj-row-cta">
                <span className="proj-row-id">{String(i + 1).padStart(3, '0')}</span>
                <span className="proj-row-arrow">→</span>
              </div>
            </Outer>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- PUBLICATIONS ---------- */
function PubsPage() {
  const pubs = [
    { y: 2026, v: 'Diagnostics',
      a: 'E. Gionanidis, A. T. Tzallas, N. Giannakeas, A. Miltiadous',
      t: 'When Reference Labels Change: A Framework for Assessing Deep Learning Measurement of Right Ventricular Ejection Fraction',
      tags: ['Cardiac MRI', 'Labels'],
      link: LINKS.labels },
    { y: 2026, v: 'IEEE Access',
      a: 'E. Gionanidis, A. Miltiadous, M. G. Tsipouras, N. Giannakeas, L. G. Astrakas, A. T. Tzallas',
      t: 'The Quality-Control Transfer Gap in Segmentation-Derived Cardiac Measurements: Exact Error Propagation and Selective Review Across Two Cohorts',
      tags: ['Cardiac MRI', 'Quality control'],
      link: LINKS.qcgap },
    { y: 2026, v: 'STACOM · MICCAI',
      a: 'E. Gionanidis, P. Vrachnos, A. Miltiadous, A. T. Tzallas',
      t: 'Silent Failures of Right-Ventricular Ejection Fraction at High Segmentation Overlap: Evidence from Multi-Vendor Cardiac MRI',
      tags: ['Cardiac MRI', 'Silent failures'] },
    { y: 2025, v: 'Journal of Personalized Medicine',
      a: 'K. Stefanou, C. Bellos, G. Stergios, K. Markoglou, K. D. Tzimourta, E. Gionanidis, A. T. Tzallas, M. G. Tsipouras, N. Giannakeas, A. Miltiadous',
      t: "A Novel CNN-Based Framework for Alzheimer's Disease Detection using EEG Spectrogram Representations",
      tags: ['EEG', 'CNN'] },
    { y: 2025, v: 'CESD · Belgrade',
      a: 'A. Miltiadous, E. Gionanidis, A. T. Tzallas',
      t: 'Unsupervised Framework for Customer Segmentation in the Pharmaceutical Sector',
      tags: ['Unsupervised', 'Pharma'] },
    { y: 2023, v: 'IEEE Access',
      a: 'A. Miltiadous, E. Gionanidis, K. D. Tzimourta, T. Afrantou, N. Giannakeas, A. T. Tzallas',
      t: 'DICE-net: A Novel Convolution-Transformer Architecture for Alzheimer Detection in EEG Signals',
      tags: ['EEG', 'Transformer'],
      link: LINKS.dicenet },
    { y: 2022, v: 'IEEE SecDev · Atlanta',
      a: 'E. Gionanidis, P. Karvelis, G. Georgoulas, K. Stamos, P. Garg',
      t: 'Evaluating Text Augmentation for Boosting the Automatic Mapping of Vulnerability Information to Adversary Techniques',
      tags: ['NLP', 'Security'] },
    { y: 2021, v: 'IEEE MLSP · Gold Coast',
      a: 'E. Gionanidis, C. Kotropoulos, M. Ntemi',
      t: 'Opinion Recommendation using Coverage for Adaptive Prediction',
      tags: ['Recommender'] },
    { y: 2019, v: 'IEEE MLSP · Pittsburgh',
      a: 'M. Ntemi, C. Kotropoulos, E. Gionanidis',
      t: 'A Weighted Ordered Probit Collaborative Kalman Filter for Hotel Rating Prediction',
      tags: ['Bayesian'] },
  ];
  return (
    <section className="shell pubs-wrap">
      <div className="about-head">
        <div className="eyebrow">Publications — 2019 → 2026</div>
        <h1 className="about-title">
          Peer-reviewed <em>work</em><br/>
          across imaging, signal,<br/>
          and security.
        </h1>
      </div>

      <div className="pubs-table">
        <div className="pubs-head">
          <span>Year</span><span>Venue</span><span>Title</span><span>Tags</span><span></span>
        </div>
        {pubs.map((p, i) => {
          const Outer = p.link ? 'a' : 'div';
          const outerProps = p.link ? { href: p.link, target: '_blank', rel: 'noopener' } : {};
          return (
            <Outer className="pubs-row" key={i} {...outerProps}>
              <span className="pubs-y">{p.y}</span>
              <span className="pubs-v">{p.v}</span>
              <span className="pubs-t">
                <strong>{p.t}</strong>
                <em>{p.a}</em>
              </span>
              <span className="pubs-tags">
                {p.tags.map(t => <span className="tag" key={t}>{t}</span>)}
              </span>
              <span className="pubs-arr">{p.link ? '↗' : ''}</span>
            </Outer>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- NOW ---------- */
function NowPage() {
  const [active, setActive] = uS(0);
  const items = [
    { w: 'This month', t: 'Writing', d: 'My next paper, on how to tell when a measurement from medical imaging AI is wrong.', k: 'writing' },
    { w: 'This year', t: 'PhD work', d: 'Three papers published in 2026 on the reliability of cardiac MRI measurements, as part of my PhD at the University of Ioannina.', k: 'research' },
    { w: 'Always', t: 'Open to', d: 'Conversations with researchers, engineers, clinicians, founders. I read most cold emails.', k: 'open' },
  ];

  return (
    <section className="shell now-wrap">
      <div className="about-head">
        <div className="eyebrow">/ Now — Updated December 2026</div>
        <h1 className="about-title">
          What I'm <em>doing</em><br/>
          right now.
        </h1>
      </div>

      <div className="now-grid">
        <div className="now-rail">
          {items.map((it, i) => (
            <button key={i}
              className={'now-rail-i ' + (active === i ? 'on' : '')}
              onClick={() => setActive(i)}>
              <span className="now-rail-dot" />
              <span className="now-rail-w">{it.w}</span>
              <span className="now-rail-t">{it.t}</span>
            </button>
          ))}
        </div>
        <div className="now-stage now-stage-plain" key={active}>
          <div className="now-stage-fg">
            <span className="now-stage-w">{items[active].w}</span>
            <h2 className="now-stage-t">{items[active].t}</h2>
            <p className="now-stage-d">{items[active].d}</p>
            <div className="now-stage-meta">
              <span>December 2026</span>
              <span>·</span>
              <span>Thessaloniki, GR</span>
            </div>
          </div>
        </div>
      </div>

      <div className="now-feed">
        <div className="now-feed-head">
          <span className="eyebrow">Recent log</span>
        </div>
        <ul className="now-feed-list">
          {[
            ['Nov 2026', 'Label-change paper on right ventricular ejection fraction published in Diagnostics.'],
            ['Nov 2026', 'Quality-control transfer gap paper on cardiac MRI measurements published in IEEE Access.'],
            ['Oct 2026', 'Silent failures paper published in the STACOM proceedings, MICCAI 2026.'],
            ['2025',     'Started PhD at University of Ioannina · joined the EU-funded UNiCA consortium.'],
            ['2025',     'Joined Dialectica · document intelligence and speech-based interview systems at scale.'],
            ['2024',     'FDA 510(k) clearance granted for the Ortho AI templating product (K241696).'],
            ['2023',     'DICE-Net published in IEEE Access.'],
          ].map(([d, t]) => (
            <li key={d + t}>
              <span className="now-feed-d">{d}</span>
              <span className="now-feed-t">{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- CONTACT ---------- */
function ContactPage() {
  const [copied, setCopied] = uS(false);
  const email = LINKS.email;

  const copy = () => {
    navigator.clipboard?.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="shell contact-wrap">
      <div className="about-head">
        <div className="eyebrow">Contact — Open</div>
        <h1 className="about-title">
          The best way<br/>
          to <em>get in touch.</em>
        </h1>
      </div>

      <div className="contact-card">
        <div className="contact-card-canvas"><NoiseField /></div>
        <div className="contact-card-fg">
          <div className="contact-eml">
            <span className="contact-eml-l">Email me at</span>
            <button className="contact-eml-v" onClick={copy}>
              {email}
              <span className="contact-eml-copy">{copied ? '✓ copied' : 'click to copy'}</span>
            </button>
          </div>
          <div className="contact-row">
            <span>Reply time</span>
            <span>Usually within 48 hours</span>
          </div>
          <div className="contact-row">
            <span>Best for</span>
            <span>Medical imaging · RAG & agentic systems · Recommendation · Research collaborations</span>
          </div>
          <div className="contact-row">
            <span>Affiliations</span>
            <span>Ortho AI · University of Ioannina</span>
          </div>
          <div className="contact-row">
            <span>Elsewhere</span>
            <span className="contact-links">
              <a href={LINKS.github} target="_blank" rel="noopener">GitHub ↗</a>
              <a href={LINKS.scholar} target="_blank" rel="noopener">Scholar ↗</a>
              <a href={LINKS.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

window.HomePage = HomePage;
window.AboutPage = AboutPage;
window.ProjectsPage = ProjectsPage;
window.PubsPage = PubsPage;
window.NowPage = NowPage;
window.ContactPage = ContactPage;
