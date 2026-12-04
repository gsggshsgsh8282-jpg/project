// GitHub Pages serves project sites from /<repository-name>.
// Leave NEXT_PUBLIC_BASE_PATH empty locally; the deploy workflow sets it from the repository name automatically.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() ?? ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
