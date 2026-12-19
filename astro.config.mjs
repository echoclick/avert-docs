// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.avert.click',
	integrations: [
		starlight({
			title: 'Avert',
			description: 'Find coins before they find you. Documentation for Avert — the social intelligence-driven crypto discovery platform.',
			logo: {
				src: './src/assets/logo-placeholder.svg',
				replacesTitle: false,
			},
			social: [
				{ icon: 'x.com', label: 'X/Twitter', href: 'https://x.com/aabortsov' },
				{ icon: 'github', label: 'Website', href: 'https://avert.click' },
			],
			customCss: ['./src/styles/custom.css'],
			head: [
				{
					tag: 'meta',
					attrs: { property: 'og:image', content: 'https://docs.avert.click/og-image.png' },
				},
				{
					tag: 'meta',
					attrs: { property: 'og:site_name', content: 'Avert Docs' },
				},
				{
					tag: 'meta',
					attrs: { name: 'twitter:card', content: 'summary_large_image' },
				},
			],
			defaultLocale: 'root',
			sidebar: [
				{
					label: 'Getting Started',
					items: [
						{ label: 'What is Avert?', slug: 'getting-started/what-is-avert' },
						{ label: 'Creating an Account', slug: 'getting-started/creating-an-account' },
						{ label: 'Quick Start Guide', slug: 'getting-started/quick-start' },
					],
				},
				{
					label: 'Core Features',
					items: [
						{ label: 'Dashboard & Feed', slug: 'features/dashboard-feed' },
						{ label: 'Hives', slug: 'features/hives' },
						{ label: 'Pills & Narratives', slug: 'features/pills-narratives' },
						{ label: 'Attention Tracking', slug: 'features/attention-tracking' },
						{ label: 'Trending & Discovery', slug: 'features/trending-discovery' },
					],
				},
				{
					label: 'Trading',
					items: [
						{ label: 'Wallet Management', slug: 'trading/wallet-management' },
						{ label: 'Swapping Tokens', slug: 'trading/swapping-tokens' },
						{ label: 'Autobot', slug: 'trading/autobot' },
						{ label: 'Portfolio Tracking', slug: 'trading/portfolio' },
					],
				},
				{
					label: 'Supported Chains',
					items: [
						{ label: 'Solana', slug: 'chains/solana' },
						{ label: 'Ethereum', slug: 'chains/ethereum' },
						{ label: 'Base', slug: 'chains/base' },
						{ label: 'Robinhood Chain', slug: 'chains/robinhood' },
					],
				},
				{
					label: 'Terminal',
					items: [
						{ label: 'Using the Terminal', slug: 'terminal/using-the-terminal' },
						{ label: 'Token Research', slug: 'terminal/token-research' },
					],
				},
				{
					label: 'Settings & Customization',
					items: [
						{ label: 'Appearance & Themes', slug: 'settings/appearance-themes' },
						{ label: 'Keywords & Alerts', slug: 'settings/keywords-alerts' },
						{ label: 'Account Settings', slug: 'settings/account-settings' },
					],
				},
				{
					label: 'Resources',
					items: [
						{ label: 'FAQ', slug: 'resources/faq' },
						{ label: 'Troubleshooting', slug: 'resources/troubleshooting' },
						{ label: 'Support', slug: 'resources/support' },
					],
				},
			],
		}),
	],
});
