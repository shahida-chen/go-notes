// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://shahida-chen.github.io',
	base: '/go-notes',
	integrations: [
		starlight({
			title: '奶茶 GO 不理',
			description: 'Jian 的 Go 學習筆記，奶茶陪讀版。',
			defaultLocale: 'zh-tw',
			locales: {
				root: { label: '繁體中文', lang: 'zh-TW' },
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/shahida-chen/go-notes' },
			],
			sidebar: [
				{
					label: '章節',
					items: [
						{ label: '第 1 章 輸出與格式化', slug: 'chapters/01-output' },
						{ label: '第 2 章 變數與型別', slug: 'chapters/02-variables-types' },
						{ label: '第 3 章 條件與迴圈', slug: 'chapters/03-control-flow' },
						{ label: '第 4 章 陣列與切片', slug: 'chapters/04-arrays-slices' },
						{ label: '第 5 章 struct 與資料表', slug: 'chapters/05-structs-tables' },
					],
				},
			],
		}),
	],
});
