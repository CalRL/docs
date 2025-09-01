// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: "Cal's Docs",
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/CalRL' }],
			sidebar: [
				{
					slug: "getting-started",
					label: "Getting Started"
				},
				{
					label: 'Hubbly',                    // top-level group
					items: [
						{ label: 'Getting Started', slug: "hubbly/getting-started" },

						{
							label: 'v3',
							items: [
								// other v3 sections…
								{ slug: 'hubbly/v3/actions', label: 'Actions' },
								{ slug: 'hubbly/v3/commands', label: 'Commands' },
								{ slug: 'hubbly/v3/config', label: 'Config' },
								{ slug: 'hubbly/v3/items', label: 'Items file' },
								{ slug: 'hubbly/v3/languages', label: 'Languages' },

								{ label: 'Managing legacy files', autogenerate: { directory: 'hubbly/v3/managing-legacy-files' } },

								{ slug: 'hubbly/v3/menus', label: 'Menus' },
								{ slug: 'hubbly/v3/permissions', label: 'Permissions' },
							],
						},
					],
				},
			],
		}),
	],
});
