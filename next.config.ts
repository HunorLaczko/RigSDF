import type { NextConfig } from 'next';

import { resolveBasePath } from './src/lib/basePath';

const basePath = resolveBasePath(process.env);

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
