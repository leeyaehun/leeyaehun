export type DesktopFolder = {
	id: string;
	index: string;
	href: string;
	label: string;
	variant: 'games' | 'messages';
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
		id: 'games',
		index: '01',
		href: '/games',
		label: 'Games',
		variant: 'games',
		rx: 0.36,
		ry: 0.42,
		previews: [GAMES_CATALOG[0].cover],
	},
	{
		id: 'messages',
		index: '02',
		href: '/messages',
		label: 'Messages',
		variant: 'messages',
		rx: 0.64,
		ry: 0.46,
	},
];
