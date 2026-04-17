import type { NextConfig } from 'next'
import { withContentlayer } from 'next-contentlayer'

const nextConfig: NextConfig = {
	/* config options here */
	reactStrictMode: true,
	// Turbopack config vazia para silenciar warning de compatibilidade com contentlayer
	turbopack: {
		root: __dirname
	}
}

export default withContentlayer(nextConfig)
