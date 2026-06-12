/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    GROQ_API_BASE_URL: process.env.GROQ_API_BASE_URL,
  },
}

module.exports = nextConfig
