// Single source for the public title, authors, affiliations, and the one paper
// link. Every section imports from here so the text cannot drift between them.

export type AffiliationId = 1 | 2 | 3;

export type LogoAsset = {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
};

export type Affiliation = {
  readonly id: AffiliationId;
  readonly name: string;
  readonly logo: LogoAsset;
};

export type Author = {
  readonly name: string;
  readonly affiliationIds: readonly AffiliationId[];
};

export type MediaAsset = {
  readonly src: string;
  readonly width: number;
  readonly height: number;
};

const TITLE_LEAD = 'RigSDF:';
const TITLE_REST = 'Real-Time Signed Distance Fields for Skinned Articulated Rigs';

// `full` is the exact required string; `lead`/`rest` drive the display split.
export const title = {
  full: `${TITLE_LEAD} ${TITLE_REST}`,
  lead: TITLE_LEAD,
  rest: TITLE_REST,
} as const;

// One short public line, reused by the page metadata.
export const description =
  'RigSDF learns a signed distance field straight from a skinned rig, so collision queries for animated characters run in real time without 3D scans or motion capture.';

export const affiliations = [
  {
    id: 1,
    name: 'Universitat Autònoma de Barcelona',
    logo: {
      src: '/logos/uab.svg',
      width: 940,
      height: 353,
      alt: 'Universitat Autònoma de Barcelona',
    },
  },
  {
    id: 2,
    name: 'Google',
    logo: { src: '/logos/google.svg', width: 270, height: 82, alt: 'Google' },
  },
  {
    id: 3,
    name: 'Universitat de Barcelona',
    logo: { src: '/logos/ub.png', width: 622, height: 168, alt: 'Universitat de Barcelona' },
  },
] as const satisfies readonly Affiliation[];

export const authors = [
  { name: 'Hunor Laczkó', affiliationIds: [1, 2] },
  { name: 'Meysam Madadi', affiliationIds: [3] },
  { name: 'Sergio Escalera', affiliationIds: [3] },
  { name: 'Hugo Bertiche Argila', affiliationIds: [2] },
  { name: 'Thabo Beeler', affiliationIds: [2] },
] as const satisfies readonly Author[];

// Public project locations. The arXiv link is the one value still waiting on
// the record; the GitHub repository and project-page URL point at the public
// release. Nothing else in the repository repeats them.
export const arxiv = {
  label: 'arXiv',
  url: 'https://arxiv.org/abs/XXXX.XXXXX',
} as const;

export const code = {
  label: 'Code coming soon',
  url: 'https://github.com/HunorLaczko/RigSDF',
} as const;

export const siteUrl = 'https://hunorlaczko.github.io';

// The Pages project path is added by the base path, so the canonical link,
// social image, and og:url resolve to https://hunorlaczko.github.io/RigSDF/.

// Derived from the placeholder above, so the identifier can never drift from it.
export const arxivId = arxiv.url.replace(/^.*\/abs\//, '');

const CITATION_KEY = 'laczko2026rigsdf';
const CITATION_YEAR = '2026';
const CITATION_ARCHIVE_PREFIX = 'arXiv';

// One field per line, a single space either side of `=`, and the whole author
// list on one line: the copied entry then carries no padding or wrapped indent,
// and the section wraps the long lines visually instead.
function bibtexField(name: string, value: string): string {
  return `  ${name} = {${value}},`;
}

const bibtexAuthors = authors.map((author) => author.name).join(' and ');

// `primaryClass` is deliberately absent: it is a classification the author must
// copy from the real arXiv record, not one this site should guess.
const bibtex = [
  `@misc{${CITATION_KEY},`,
  bibtexField('title', title.full),
  bibtexField('author', bibtexAuthors),
  bibtexField('year', CITATION_YEAR),
  bibtexField('eprint', arxivId),
  bibtexField('archivePrefix', CITATION_ARCHIVE_PREFIX),
  bibtexField('url', arxiv.url),
  '}',
].join('\n');

// Generated from the values above: no event or classification field.
export const citation = {
  key: CITATION_KEY,
  year: CITATION_YEAR,
  eprint: arxivId,
  archivePrefix: CITATION_ARCHIVE_PREFIX,
  url: arxiv.url,
  bibtex,
} as const;

export const citationIntro = 'If you use RigSDF, please cite the paper.';

export type HighlightSegment = { readonly text: string; readonly emphasis?: boolean };

export const abstract = {
  paragraphs: [
    'Articulated characters change pose continuously as they interact with each other and their surroundings. Keeping those interactions plausible needs fast collision and contact queries that say how far away the body surface is and which side of it a point lies on. Mesh queries have to re-skin the body and rebuild a bounding volume hierarchy every frame, while learned body fields need motion-capture training data or a posed mesh at runtime.',
    'RigSDF learns a real-time signed distance field directly from a skinned rig. Training poses are sampled within per-joint angle intervals and labelled by the posed rig mesh, so no 3D scans or motion capture are involved. At inference the field is queried from shape and pose alone, with no mesh to build. RigSDF improves near-surface distance and gradient accuracy over VolumetricSMPL-28, runs faster on batched distance queries, and drives grasping, self-penetration resolution, and cloth draping.',
  ],
} as const;

export type ArchitectureBlock = { readonly label: string; readonly body: string };

export type Architecture = {
  readonly title: string;
  readonly lead: string;
  readonly blocks: readonly ArchitectureBlock[];
  readonly media: MediaAsset & { readonly alt: string };
};

// The prepared diagram keeps its original filename so docs/media-provenance.md and the media manifest stay authoritative.
export const architecture = {
  title: 'Architecture',
  lead: 'RigSDF reads shape and pose straight from the rig, prepares the field once per pose, and evaluates collision queries from it without building a mesh.',
  blocks: [
    {
      label: 'Once per pose',
      body: "Shape and pose become a compact code per part, and that code predicts the part’s box and the modulation folded into its network weights. This happens once for a pose, before any of its queries.",
    },
    {
      label: 'Per query point',
      body: 'For a point inside a box, only the parts whose boxes contain it are evaluated, and their distances blend smoothly across the seams. For a point outside every box, the nearest-box distance is used directly and the networks are not evaluated.',
    },
    {
      label: 'Where the labels come from',
      body: 'Training poses are sampled inside per-joint angle intervals, and the posed rig mesh supplies the distance at each sampled point. No 3D scans and no motion capture sequences are needed.',
    },
  ],
  media: {
    src: '/media/figures/highlight-rig-only.webp',
    width: 2000,
    height: 678,
    alt: 'Shape and pose become per-part codes that predict oriented boxes and folded part networks; a box gate picks the active parts for each query, their distances blend by softmin, and points outside every box take the nearest-box distance.',
  },
} as const satisfies Architecture;

export type HighlightMetric = { readonly value: string; readonly label: string };

export type Highlight = {
  readonly id: string;
  readonly title: string;
  readonly body: readonly HighlightSegment[];
  readonly metrics: readonly HighlightMetric[];
  readonly media: MediaAsset & { readonly alt: string };
};

export const highlights = [
  {
    id: 'contact-fields',
    title: 'Fields built for contact',
    body: [
      {
        text: 'Near the body surface the field is smooth and its gradient points away from the body, so a contact solver can read the depth of a point and the direction that pushes it out. On each model’s active-box world probes, RigSDF cuts near-surface distance error by ',
      },
      { text: '3.8×', emphasis: true },
      { text: ' and gradient angle error by ' },
      { text: '6.3×', emphasis: true },
      { text: ' against VolumetricSMPL-28.' },
    ],
    metrics: [],
    media: {
      src: '/media/figures/highlight-contact-fields.webp',
      width: 1693,
      height: 2000,
      alt: 'Ground truth, VolumetricSMPL-28 and RigSDF shown for the whole body, a hand close-up and a two-dimensional hand slice, shaded by surface error and signed distance.',
    },
  },
  {
    id: 'downstream',
    title: 'More rigs and downstream tasks',
    body: [
      {
        text: 'The same approach also learns a biped and a quadruped, each from its own rig alone. On the human rig, the field drives the downstream tasks of grasping, self-penetration resolution and cloth draping.',
      },
    ],
    metrics: [],
    media: {
      src: '/media/figures/highlight-downstream.webp',
      width: 1080,
      height: 1296,
      alt: 'A line-up of three labelled rigs along the top, each shown as coloured parts inside oriented boxes beside its learned surface: the human HR-Body-64 with 28 parts, the glTF biped CesiumMan with 15 parts and the quadruped Fox with 20 parts. In the middle, a hand closing on an apple with contact directions, beside interlocked fingers before and after the self-penetration is resolved. Below, a T-shirt draping over the body in three states, release, mid-drop and settled, with its contact regions.',
    },
  },
  {
    id: 'fast-queries',
    title: 'Fast collision queries',
    body: [
      {
        text: 'Setup runs once per pose, and the queries that follow reuse it. Part boxes move with the body into the pose, so a point is evaluated against the parts whose boxes contain it. With 32 poses in a batch and 10K uniform queries per pose, RigSDF reaches 9,261 poses/s; with 100K uniform queries per pose at the same batch size it reaches 1,666 poses/s, against 738 for VolumetricSMPL-28 and 339 for Warp-BVH.',
      },
    ],
    metrics: [
      { value: '0.901 ms', label: 'per-pose setup' },
      { value: '4.4×', label: 'faster per-pose setup than VolumetricSMPL-28' },
      { value: '44.3 Mpts/s', label: 'over 1M near-surface shell queries on one H100' },
      {
        value: '1,012 → 9,261',
        label: 'batched poses/s, from 1 to 32 poses at 10K queries each',
      },
      {
        value: '6.6×',
        label: 'batched throughput over VolumetricSMPL-28 at 32 poses',
      },
    ],
    media: {
      src: '/media/figures/highlight-fast-queries.webp',
      width: 1954,
      height: 823,
      alt: 'A posed body inside oriented part boxes, with neighbouring poses ghosted behind it, and a log-scale chart of poses per second against the number of simultaneous poses, where RigSDF rises above VolumetricSMPL-28 and Warp-BVH.',
    },
  },
] as const satisfies readonly Highlight[];

export function affiliationName(id: AffiliationId): string {
  const match = affiliations.find((affiliation) => affiliation.id === id);

  return match ? match.name : '';
}

export function authorMarkers(author: Author): string {
  return author.affiliationIds.join(',');
}

// Screen-reader phrase that replaces the numeric superscripts.
export function authorAffiliationPhrase(author: Author): string {
  const names = author.affiliationIds.map((id) => affiliationName(id));

  if (names.length === 0) {
    return '';
  }

  if (names.length === 1) {
    return names[0];
  }

  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}
