//@ts-check

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { composePlugins, withNx } = require('@nx/next');

/**
 * @type {import('@nx/next/plugins/with-nx').WithNxOptions}
 **/
const nextConfig = {
  // Use this to set Nx-specific options
  // See: https://nx.dev/recipes/next/next-config-setup
  nx: {},
  experimental: {
    optimizePackageImports: ['antd', '@ant-design/icons'],
  },
  reactStrictMode: false,
  output: 'standalone',
  outputStyle: 'compressed',
  /** Dev-only: same path as `GATEWAY_DEV_PROXY_BASE` in libs/shared gatewayBaseUrl.ts */
  async rewrites() {
    if (process.env.NODE_ENV !== 'development') {
      return [];
    }
    return [
      {
        source: '/gateway/:path*',
        destination: 'http://localhost:4000/:path*',
      },
    ];
  },
};

const plugins = [
  // Add more Next.js plugins to this list if needed.
  withNx,
];

module.exports = composePlugins(...plugins)(nextConfig);
