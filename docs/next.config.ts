// free signals: https://194-242-56-10.sslip.io/m/gh
import { createMDX } from 'fumadocs-mdx/next'

const withMDX = createMDX()

/** @type {import('next').NextConfig} */
export default withMDX({
  output: 'export',
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  // Stops `next dev` from generating an AGENTS.md file in this package.
  agentRules: false,
  experimental: {
    agentUpgrade: 'security',
  },
})
