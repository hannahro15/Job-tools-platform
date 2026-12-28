import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Stop `next dev` creating AGENTS.md; instructions for AI tools live in CLAUDE.md
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
