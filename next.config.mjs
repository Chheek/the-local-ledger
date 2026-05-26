/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allows the static site to handle unknown dynamic routes at runtime
  // (useful for dev/preview when generateStaticParams can't reach the API)
  // In production on Vercel this has no effect since all routes are pre-built.
}

export default nextConfig
