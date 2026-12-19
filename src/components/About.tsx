import type { CSSProperties } from 'react';
import portrait from '../assets/portrait.webp';
import catBlue from '../assets/objects/cat-blue.webp';
import disco from '../assets/objects/disco.webp';
import heartChrome from '../assets/objects/heart-chrome.webp';
import star from '../assets/objects/star.webp';

const FACTS = [
  { label: 'Based in', value: 'Toronto, Canada' },
  { label: 'Does', value: 'Front end and full stack' },
  { label: 'Now', value: 'Corvita Biomedical' },
  { label: 'Speaks', value: 'English, Spanish, German, French, Russian' },
];

// Each thing shows its note in the line below when picked.
const THINGS = [
  {
    name: 'a curious cat',
    note: 'is for the side projects: a black hole ray tracer, a Go trainer, a few essays.',
    src: catBlue,
    alt: 'Blue cat silhouette',
  },
  {
    name: 'a chrome heart',
    note: 'is for the clinical work, software for the people who look after newborns.',
    src: heartChrome,
    alt: 'Chrome heart',
  },
  {
    name: 'a chrome star',
    note: 'is for Go, which she plays in Pair Go tournaments.',
    src: star,
    alt: 'Chrome star',
  },
  {
    name: 'a disco ball',
    note: 'is for music, the other thing she makes.',
    src: disco,
    alt: 'Disco ball',
  },
];

// Callouts pinned to the portrait. x and y are fractions of the portrait box.
const MARKS = [
  { x: '.46', y: '.06', label: '(A) Focus', text: 'clinical software for the NICU' },
  { x: '.27', y: '.135', label: '(B) In hand', text: 'an ECG sensor module' },
  { x: '.2', y: '.36', label: '(C) Before code', text: 'medical interpreter' },
  { x: '.3', y: '.55', label: '(D) Stack', text: 'React, TypeScript, React Native' },
  { x: '.66', y: '.73', label: '(E) Rules', text: 'device standards and regulations' },
];

// Where the frame sits over the portrait: around the head and the raised hand.
const PORTRAIT_FRAME = {
  '--fx': '11%',
  '--fy': '2%',
  '--fw': '63%',
  '--fh': '21%',
} as CSSProperties;

// The point the zoom into Selected Work passes through: the board in her hand (x, y, radius).
const PORTRAIT_LENS = '.265,.12,.035';

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <p className="about__head">（ 01 ） About</p>

      <div className="about__text">
        <h2 className="sr-only" id="about-title">
          About
        </h2>
        <p className="about__say" data-sweep="">
          {'Melanie builds software for clinical teams. '}
          <em>Right now that means the screens and tools nurses use in the NICU</em>, at Corvita
          Biomedical in Toronto. Before this she built fintech and insurance products, and before
          any code she was a medical interpreter in English and Spanish.
        </p>

        <dl className="about__facts">
          {FACTS.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="things">
          {THINGS.map((thing) => (
            <button
              className="thing"
              type="button"
              data-name={thing.name}
              data-note={thing.note}
              key={thing.name}
            >
              <canvas aria-hidden="true" />
              <img src={thing.src} alt={thing.alt} />
            </button>
          ))}
        </div>
        <p className="things__say" aria-live="polite">
          {'（ '}
          <span className="slot">
            <em id="thing-name">pick a thing</em>
          </span>
          {' ） '}
          <span id="thing-note">each one comes with a sentence.</span>
        </p>
      </div>

      <figure
        className="portrait"
        id="portrait"
        style={PORTRAIT_FRAME}
        data-lens={PORTRAIT_LENS}
        tabIndex={0}
      >
        <canvas
          role="img"
          aria-label="Portrait of Melanie holding up a small circuit board, drawn in moving characters"
        />
        <img src={portrait} alt="" width="720" height="939" />
        <span className="portrait__frame" aria-hidden="true">
          <b>[MEL]</b>
        </span>
        <figcaption>
          <span id="portrait-status">ASCII 0% complete</span>
          <span>Melanie, at her desk</span>
        </figcaption>
      </figure>

      <ul className="marks" aria-label="Notes on the portrait">
        {MARKS.map((mark) => (
          <li className="mark" data-x={mark.x} data-y={mark.y} key={mark.label}>
            <span className="mark__txt">
              <b>{mark.label}</b>
              <span className="mark__say">{mark.text}</span>
            </span>
            <i className="mark__line" />
            <i className="mark__dot" />
          </li>
        ))}
      </ul>
    </section>
  );
}
