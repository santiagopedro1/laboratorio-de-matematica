// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

import starlightSidebarSwipe from 'starlight-sidebar-swipe';

import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// https://astro.build/config
export default defineConfig({
	site: 'https://laboratorio-de-matematica.vercel.app',
	integrations: [
		starlight({
			title: 'Laboratório de Matemática',
			disable404Route: true,
			// social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/withastro/starlight' }],
			locales: {
				root: {
					label: 'Português (BR)',
					lang: 'pt-BR'
				}
			},
			expressiveCode: {
				useStarlightDarkModeSwitch: false
			},
			sidebar: [
				{
					label: 'Início',
					items: [{ label: 'Introdução', slug: 'index' }]
				},
				{
					label: 'Dados',
					items: [{ autogenerate: { directory: 'dados' } }]
				}
			],
			markdown: {
				headingLinks: false
			},
			plugins: [starlightSidebarSwipe()],
			customCss: ['./src/styles/global.css']
		})
	],

	markdown: {
		remarkPlugins: [remarkMath],
		rehypePlugins: [rehypeKatex]
	},

	vite: {
		plugins: [tailwindcss()]
	}
});
