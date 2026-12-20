/** @type {import('next').NextConfig} */
const nextConfig = {
  /* both stop "next dev" from creating AGENTS.md */
  agentRules: false,
  experimental: { agentUpgrade: false },
};

module.exports = nextConfig;
