export type BasePathEnv = {
  [key: string]: string | undefined;
  NEXT_PUBLIC_BASE_PATH?: string;
  GITHUB_ACTIONS?: string;
  GITHUB_REPOSITORY?: string;
};

export function normalizeBasePath(value: string | undefined | null): string {
  const trimmed = (value ?? '').trim();

  if (trimmed === '' || trimmed === '/') {
    return '';
  }

  const cleaned = trimmed.replace(/^\/+/, '').replace(/\/+$/, '');

  return cleaned === '' ? '' : `/${cleaned}`;
}

export function githubActionsBasePath(env: BasePathEnv): string {
  if (env.GITHUB_ACTIONS !== 'true') {
    return '';
  }

  const repository = (env.GITHUB_REPOSITORY ?? '').trim();

  if (repository === '') {
    return '';
  }

  const repoName = repository.split('/').filter(Boolean).pop() ?? '';

  if (repoName === '' || repoName.toLowerCase().endsWith('.github.io')) {
    return '';
  }

  return normalizeBasePath(repoName);
}

export function resolveBasePath(env: BasePathEnv): string {
  const explicit = normalizeBasePath(env.NEXT_PUBLIC_BASE_PATH);

  return explicit === '' ? githubActionsBasePath(env) : explicit;
}

// next.config.ts imports this module and injects the resolved NEXT_PUBLIC_BASE_PATH
// into the export, so keep it free of server-only imports and other env reads.
export const BASE_PATH: string = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);

const EXTERNAL_PREFIXES = ['#', '//'];
const HAS_SCHEME = /^[a-z][a-z0-9+.-]*:/i;

export function withBasePath(path: string, basePath: string = BASE_PATH): string {
  if (path === '') {
    return basePath ? `${basePath}/` : '/';
  }

  if (EXTERNAL_PREFIXES.some((prefix) => path.startsWith(prefix))) {
    return path;
  }

  if (HAS_SCHEME.test(path)) {
    return path;
  }

  if (basePath === '' || path === basePath || path.startsWith(`${basePath}/`)) {
    return path;
  }

  return `${basePath}${path.startsWith('/') ? path : `/${path}`}`;
}
