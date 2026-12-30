// Single source for the six short demo clips and the full presentation. Titles
// follow the supplementary video list; clip captions say what happens on screen.
// Paths are public-root relative: components run them through withBasePath.

export type DemoVideo = {
  readonly id: string;
  readonly title: string;
  readonly caption: string;
  readonly webm: string;
  readonly mp4: string;
  readonly poster: string;
};

// Every poster is a 1280x720 still from its clip.
export const demoPosterSize = { width: 1280, height: 720 } as const;

function demoMedia(slug: string) {
  return {
    webm: `/media/demos/${slug}.webm`,
    mp4: `/media/demos/${slug}.mp4`,
    poster: `/media/demos/${slug}-poster.webp`,
  };
}

export const demoVideos = [
  {
    id: 'grasping',
    title: 'Grasping: Apple and Hammer',
    caption:
      'The right hand closes on an apple, then on a hammer. The field gives the distance to the object and the direction to correct, so the fingers stop at the surface instead of pushing through it.',
    ...demoMedia('01-grasping'),
  },
  {
    id: 'interlocked-fingers',
    title: 'Interlocked-finger self-penetration',
    caption:
      'Two hands start with their fingers inside each other and resolve the overlap by rotating joints until the parts separate. The solver queries the field part by part, so it knows which way each finger has to move.',
    ...demoMedia('02-interlocked-fingers'),
  },
  {
    id: 'cloth-draping',
    title: 'Cloth draping',
    caption:
      'An unpinned T-shirt falls onto a posed body with the field as the only collider, so every cloth vertex stops at the body surface instead of crossing a mesh.',
    ...demoMedia('03-cloth-draping'),
  },
  {
    id: 'pose-archetypes',
    title: 'Self-penetration across pose archetypes',
    caption:
      'Four kinds of pose where the body overlaps itself, resolved step by step until the surfaces separate.',
    ...demoMedia('04-pose-archetypes'),
  },
  {
    id: 'temporal-motion',
    title: 'Temporal motion sequence',
    caption:
      'A CMU motion reconstructed as one continuous sequence, with the field queried at every frame.',
    ...demoMedia('05-temporal-motion'),
  },
  {
    id: 'shape-sweep',
    title: 'Shape coefficient sweep',
    caption:
      'The first two shape coefficients sweep across their range, so the body changes build and proportions while the field follows.',
    ...demoMedia('06-shape-sweep'),
  },
] as const satisfies readonly DemoVideo[];

// Paths stay public-root relative; the player runs them through withBasePath.
export const presentationVideo = {
  ariaLabel: 'Video presentation of the RigSDF method and its downstream tasks.',
  webm: '/media/presentation/presentation.webm',
  mp4: '/media/presentation/presentation.mp4',
  poster: '/media/presentation/presentation-poster.webp',
  captions: '/media/presentation/captions.vtt',
} as const;
