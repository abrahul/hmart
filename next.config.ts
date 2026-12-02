import type {NextConfig} from 'next'

const nextConfig: NextConfig = {
  agentRules: false,
  turbopack: {root: process.cwd()},
  images: {
    remotePatterns: [
      {protocol: 'https', hostname: 'cdn.sanity.io'},
      {protocol: 'https', hostname: 'images.unsplash.com'},
    ],
    formats: ['image/avif', 'image/webp'],
  },
}

export default nextConfig
