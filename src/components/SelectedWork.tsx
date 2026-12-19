import Shutter from './Shutter';

type Project = {
  title: string;
  meta: string;
  blurb: string;
  /** Keys into WORK_IMAGES, shown on the wall and in the viewer. */
  images: string[];
};

const PROJECTS: Project[] = [
  {
    title: 'ARK Monitor',
    meta: 'Clinical, 2026',
    blurb: 'The bedside monitor interface for the ARK neonatal incubator at Corvita Biomedical.',
    images: ['ark-monitor-1', 'ark-monitor-2'],
  },
  {
    title: 'HANNAH App',
    meta: 'AI / Mobile, 2026',
    blurb: 'A voice notes app for NICU nurses, with transcription that runs on the device.',
    images: ['hannah-1', 'hannah-2'],
  },
  {
    title: 'Corvita Dashboard',
    meta: 'Web, 2026',
    blurb: 'A dashboard that tracks nursing activity for clinical research studies.',
    images: ['corvita-dashboard-1'],
  },
  {
    title: 'Falkon Technologies',
    meta: 'Insurance, 2025/26',
    blurb:
      'React micro frontends for insurance clients, and a mobile app for an interior design studio.',
    images: ['falkon-1', 'falkon-2'],
  },
  {
    title: 'Wealthscope',
    meta: 'Fintech, 2022/24',
    blurb: 'Front-end development for a portfolio analytics platform.',
    images: ['wealthscope-1'],
  },
  {
    title: 'Microverse',
    meta: 'Code review, 2021/22',
    blurb: 'Code Reviewer for a remote software school, working in Ruby and Rails.',
    images: ['microverse-1'],
  },
  {
    title: 'Medical Interpretation',
    meta: 'Healthcare, 2021',
    blurb: 'English and Spanish interpreting for patients and staff in US hospitals.',
    images: ['medical-interpretation-1', 'medical-interpretation-2'],
  },
  {
    title: 'Northbound Studio',
    meta: 'Own studio',
    blurb:
      'Northbound Software Studio is her own. Its products include ZipQuarry for local prospecting and DueBook for repeat customers.',
    images: ['northbound-1', 'northbound-2'],
  },
];

const number = (index: number) => String(index + 1).padStart(2, '0');

export default function SelectedWork() {
  const first = PROJECTS[0];

  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="work__stage">
        <Shutter name="work" />
        <h2 className="sr-only" id="work-title">
          Selected Work
        </h2>
        <p className="work__head">（ 02 ） Selected Work</p>

        <div className="wall" aria-hidden="true">
          <div className="wall__ring" id="wall-ring" data-text="SELECTED WORK " />
        </div>
        <canvas className="scene" id="scene" aria-hidden="true" />

        <p className="work__now" aria-live="polite">
          <span className="work__now-line">
            {'（ '}
            <span id="work-no">{number(0)}</span>
            {' ） '}
            <span className="slot">
              <em id="work-name">{first.title}</em>
            </span>
          </span>
          <span className="work__now-meta" id="work-meta">
            {first.meta}
          </span>
          <span className="work__hint" id="work-hint">
            Drag to turn · scroll to step inside · pick a picture
          </span>
        </p>
        <button className="work__enter" id="work-enter" type="button">
          Step inside ↓
        </button>

        <ol className="work__index" id="work-index">
          {PROJECTS.map((project, index) => (
            <li
              data-images={project.images.join(', ')}
              data-blurb={project.blurb}
              key={project.title}
            >
              <button type="button">
                <span className="n">{number(index)}</span>
                <span className="t">{project.title}</span>
                <span className="m">{project.meta}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
