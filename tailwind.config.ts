import type { Config } from 'tailwindcss'

export default {
	darkMode: ['class'],
	content: [
		'./src/pages/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/components/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/templates/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/app/**/*.{js,ts,jsx,tsx,mdx}'
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1200px'
			}
		},
		extend: {
			colors: {
				white: '#ffffff',
				blue: {
					100: '#7ea4d7',
					200: '#2c85fc',
					300: '#2266c1',
					400: '#0d284c'
				},
				cyan: {
					100: '#2debfc',
					200: '#187d86',
					300: '#0e474c'
				},
				gray: {
					100: '#e9eaec',
					200: '#d3d5d9',
					300: '#93979e',
					400: '#20242c',
					500: '#16181d',
					600: '#14161a',
					700: '#101216',
					800: '#0b0c0f'
				}
			},
			borderRadius: {
				lg: '0.5rem',
				md: 'calc(0.5rem - 2px)',
				sm: 'calc(0.5rem - 4px)'
			},
			fontFamily: {
				sans: ['PT Sans Caption', 'sans-serif'],
				inter: ['Inter', 'sans-serif']
			},
			fontSize: {
				// Title sizes
				'heading-hg': ['48px', { lineHeight: '57.6px', fontWeight: '700' }],
				'heading-xl': ['32px', { lineHeight: '38.4px', fontWeight: '700' }],
				'heading-lg': ['28px', { lineHeight: '33.6px', fontWeight: '700' }],
				'heading-md': ['24px', { lineHeight: '28.8px', fontWeight: '700' }],
				'heading-sm': ['20px', { lineHeight: '24px', fontWeight: '700' }],
				'heading-xs': ['16px', { lineHeight: '19.2px', fontWeight: '700' }],
				// Body text sizes - Inter
				'body-md': ['16px', { lineHeight: '24px', fontWeight: '400' }],
				'body-sm': ['14px', { lineHeight: '21px', fontWeight: '400' }],
				'body-xs': ['12px', { lineHeight: '18px', fontWeight: '400' }],

				// Body tag
				'body-tag': [
					'12px',
					{ lineHeight: '14.4px', fontWeight: '500', letterSpacing: '0.6px' }
				],

				// Action - Inter
				'action-md': ['16px', { lineHeight: '24px', fontWeight: '500' }],
				'action-sm': ['14px', { lineHeight: '21px', fontWeight: '500' }]

				// Button sizes
				// 'button-md': ['16px', { lineHeight: '19.2px', fontWeight: '500' }],
				// 'button-sm': ['14px', { lineHeight: '16.8px', fontWeight: '500' }]
			}
		}
	},
	plugins: [require('tailwindcss-animate')]
} satisfies Config
