// Single source for the two results tables. Values are copied from the
// paper tables and must not be edited here; only the wrappers around them.

export type Tone = 'best' | 'second';
export type SymbolKind = 'check' | 'cross';

export type Cell = {
  value: string;
  tone?: Tone;
  symbol?: SymbolKind;
};

export type Column = {
  id: string;
  label: string;
  unit?: string;
  direction?: 'lower' | 'higher';
  group?: string;
  align: 'start' | 'end';
};

export type Row = {
  id: string;
  label: string;
  highlight?: boolean;
  // The rule sits above the marked row, separating the baselines above it from
  // the rows it opens.
  dividerBefore?: boolean;
  cells: readonly Cell[];
};

export type ResultsTableData = {
  id: 'field-quality' | 'efficiency';
  title: string;
  /** The screen-reader caption: the table's title and its protocol, never the lead. */
  caption: string;
  lead: string;
  prototype: string;
  columns: readonly Column[];
  rows: readonly Row[];
};

// The section lead: what each table reports.
export const resultsIntro =
  'The first table compares the field with mesh-free and volumetric baselines on surface accuracy, distance-field error and contact metrics. The second reports setup time and query throughput for one pose and for batches of poses on one H100 GPU.';

export const resultsTables = [
  {
    id: 'field-quality',
    title: 'Accuracy near the body',
    caption: 'Accuracy near the body, 1,000 CMU test poses on 256³ Marching Cubes surfaces',
    lead: 'Across 1,000 CMU test poses, RigSDF reproduces the body surface at least as closely as VolumetricSMPL-28, with lower near-surface distance and gradient error and a higher share of resolved self-penetration.',
    prototype: 'On the 64-joint human body rig: 1,000 CMU test poses, 256³ Marching Cubes surfaces. Near-surface distances are measured at points within 50 mm of the body inside each model’s part boxes; gradient angle is scored on world probes in each model’s active box. VolumetricSMPL-28 is our 28-part reimplementation of VolumetricSMPL, trained on the same parts and poses as RigSDF.',
    columns: [
      { id: 'method', label: 'Method', align: 'start' },
      { id: 'params', label: 'Params', align: 'end' },
      { id: 'meshFree', label: 'Mesh-free', align: 'start' },
      { id: 'cd', label: 'CD', unit: 'mm', direction: 'lower', group: 'Surface', align: 'end' },
      {
        id: 'f1',
        label: 'F1@1mm',
        unit: '%',
        direction: 'higher',
        group: 'Surface',
        align: 'end',
      },
      {
        id: 'nearMae',
        label: 'Near-MAE',
        unit: 'mm',
        direction: 'lower',
        group: 'Distance field',
        align: 'end',
      },
      {
        id: 'nearP95',
        label: 'Near P95',
        unit: 'mm',
        direction: 'lower',
        group: 'Distance field',
        align: 'end',
      },
      {
        id: 'eikonal',
        label: 'Eikonal',
        direction: 'lower',
        group: 'Distance field',
        align: 'end',
      },
      {
        id: 'grad',
        label: 'Grad.',
        unit: 'angle (°)',
        direction: 'lower',
        group: 'Distance field',
        align: 'end',
      },
      {
        id: 'seamGap',
        label: 'Seam gap',
        unit: 'mm',
        direction: 'lower',
        group: 'Distance field',
        align: 'end',
      },
      {
        id: 'depen',
        label: 'Depen.',
        unit: '%',
        direction: 'higher',
        group: 'Contact',
        align: 'end',
      },
      {
        id: 'colF1',
        label: 'Col. F1',
        direction: 'higher',
        group: 'Contact',
        align: 'end',
      },
    ],
    // The baseline name carries a non-breaking hyphen (U+2011): at 768 the label
    // column is 112-117 px wide, and a normal hyphen would break after
    // "VolumetricSMPL-" and orphan "28" on its own line.
    rows: [
      {
        id: 'mono-64',
        label: 'Monolithic MLP (W=64)',
        cells: [
          { value: '0.07M' },
          { value: '', symbol: 'check' },
          { value: '7.252' },
          { value: '19.3' },
          { value: '7.973' },
          { value: '28.39' },
          { value: '0.497' },
          { value: '20.76' },
          { value: 'n/a' },
          { value: '52.9' },
          { value: '0.754' },
        ],
      },
      {
        id: 'mono-381',
        label: 'Monolithic MLP (W=381)',
        cells: [
          { value: '0.90M' },
          { value: '', symbol: 'check' },
          { value: '5.065' },
          { value: '22.4' },
          { value: '5.367' },
          { value: '17.25' },
          { value: '0.435' },
          { value: '16.37', tone: 'second' },
          { value: 'n/a' },
          { value: '56.2' },
          { value: '0.775' },
        ],
      },
      {
        id: 'volsmpl-28',
        label: 'VolumetricSMPL\u201128',
        cells: [
          { value: '3.96M' },
          { value: '', symbol: 'cross' },
          { value: '0.549', tone: 'second' },
          { value: '88.8', tone: 'second' },
          { value: '1.952', tone: 'second' },
          { value: '5.71', tone: 'second' },
          { value: '0.415', tone: 'second' },
          { value: '40.07' },
          { value: '4.44', tone: 'second' },
          { value: '73.7', tone: 'second' },
          { value: '0.940', tone: 'second' },
        ],
      },
      {
        id: 'rigsdf',
        label: 'RigSDF (Ours)',
        dividerBefore: true,
        highlight: true,
        cells: [
          { value: '1.58M' },
          { value: '', symbol: 'check' },
          { value: '0.508', tone: 'best' },
          { value: '90.7', tone: 'best' },
          { value: '0.517', tone: 'best' },
          { value: '1.44', tone: 'best' },
          { value: '0.116', tone: 'best' },
          { value: '6.35', tone: 'best' },
          { value: '0.78', tone: 'best' },
          { value: '95.0', tone: 'best' },
          { value: '0.943', tone: 'best' },
        ],
      },
    ],
  },
  {
    id: 'efficiency',
    title: 'Cost per pose and per query',
    caption: 'Cost per pose and per query, medians of distance-only queries on one H100 GPU',
    lead: 'Preparing a pose takes 0.901 ms, the fastest setup in the table. That is 4.4× faster than VolumetricSMPL-28, whose setup takes 3.981 ms. Setup plus 10K queries takes 1.60 ms on the native 63,496-face rig and 1.77 ms when the mesh is subdivided to 1,015,936 faces, the value in the last column; both come from the same measurements across progressively finer copies of the mesh. The small rise comes from resampling the half of the query points that sit close to the body surface, around the finer mesh.',
    prototype: 'On the 64-joint human body rig: medians of distance-only queries on one H100 GPU, with bfloat16 neural queries for per-pose setup. The 1M columns are static throughput after setup; the dynamic column adds 100K uniform queries per pose across 10 poses, and the last adds 10K queries on a 1.02M-face mesh. VolumetricSMPL-28 runs on RigSDF’s folding and evaluation kernels.',
    columns: [
      { id: 'method', label: 'Method', align: 'start' },
      { id: 'prep', label: 'Prep', unit: 'ms', direction: 'lower', align: 'end' },
      { id: 'uniform1m', label: '1M Uniform', unit: 'Mpts/s', direction: 'higher', align: 'end' },
      { id: 'shell1m', label: '1M Shell', unit: 'Mpts/s', direction: 'higher', align: 'end' },
      {
        id: 'dyn100k',
        label: 'Dyn. 100K Unif.',
        unit: 'poses/s',
        direction: 'higher',
        align: 'end',
      },
      { id: 'mesh10m', label: '1.02M-F, 10K', unit: 'ms', direction: 'lower', align: 'end' },
    ],
    rows: [
      {
        id: 'warp-rebuild',
        label: 'Warp-BVH (rebuild)',
        cells: [
          { value: '2.119' },
          { value: '47.4' },
          { value: '22.2' },
          { value: '188' },
          { value: '18.66' },
        ],
      },
      {
        id: 'warp-refit',
        label: 'Warp-BVH (refit)',
        cells: [
          { value: '1.199', tone: 'second' },
          { value: '27.7' },
          { value: '12.4' },
          { value: '160' },
          { value: 'n/a' },
        ],
      },
      {
        id: 'volsmpl-28',
        label: 'VolumetricSMPL\u201128',
        cells: [
          { value: '3.981' },
          { value: '167.7', tone: 'second' },
          { value: '39.4', tone: 'second' },
          { value: '193', tone: 'second' },
          { value: '4.69', tone: 'second' },
        ],
      },
      {
        id: 'rigsdf',
        label: 'RigSDF (Ours)',
        dividerBefore: true,
        highlight: true,
        cells: [
          { value: '0.901', tone: 'best' },
          { value: '205.3', tone: 'best' },
          { value: '44.3', tone: 'best' },
          { value: '514', tone: 'best' },
          { value: '1.77', tone: 'best' },
        ],
      },
    ],
  },
] as const satisfies readonly ResultsTableData[];
