import { readdirSync } from 'node:fs';

export type DesktopFolder = {
	id: string;
	index: string;
	href: string;
	label: string;
	variant: 'food' | 'games';
	rx: number;
	ry: number;
	previews?: string[];
};

export type GameItem = {
	id: string;
	index: string;
	title: string;
	subtitle: string;
	kind: string;
	year: string;
	href: string;
	embedSrc: string;
	cover: string;
};

const photoDir = new URL('../../public/photos/chef-lee', import.meta.url);

export const CHEF_LEE_PHOTOS = readdirSync(photoDir)
	.filter((file) => /\.(jpe?g|png|webp|avif)$/i.test(file))
	.sort()
	.map((file, index) => ({
		file,
		num: String(index + 1).padStart(2, '0'),
		src: `/photos/chef-lee/${encodeURIComponent(file)}`,
	}));

const pickPreviews = () => {
	if (CHEF_LEE_PHOTOS.length === 0) return [];
	const indices = [
		0,
		Math.floor(CHEF_LEE_PHOTOS.length * 0.38),
		Math.floor(CHEF_LEE_PHOTOS.length * 0.72),
	];
	const seen = new Set<string>();
	return indices
		.map((i) => CHEF_LEE_PHOTOS[Math.min(i, CHEF_LEE_PHOTOS.length - 1)]?.src)
		.filter((src): src is string => {
			if (!src || seen.has(src)) return false;
			seen.add(src);
			return true;
		});
};

export const GAMES_CATALOG: GameItem[] = [
	{
		id: 'journey-black',
		index: '01',
		title: 'Journey Black',
		subtitle: 'Interactive monochrome story',
		kind: 'Web App',
		year: '2026',
		href: '/games/journey-black',
		embedSrc: '/play/journey-black/index.html',
		cover: '/play/journey-black/cover.png',
	},
];

export const DESKTOP_FOLDERS: DesktopFolder[] = [
	{
		id: 'food',
		index: '01',
		href: '/food',
		label: 'Chef Lee',
		variant: 'food',
		rx: 0.34,
		ry: 0.38,
		previews: pickPreviews(),
	},
	{
		id: 'games',
		index: '02',
		href: '/games',
		label: 'Games',
		variant: 'games',
		rx: 0.62,
		ry: 0.48,
		previews: [GAMES_CATALOG[0].cover],
	},
];
