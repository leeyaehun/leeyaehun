export const defaultLanguage = 'en';
export const languages = ['en', 'ko'] as const;

export type Language = (typeof languages)[number];

export const translations = {
	en: {
		nav: {
			home: 'Home',
			about: 'About',
			services: 'Services',
			data: 'Data',
			projects: 'Projects',
			food: 'Chef Lee',
			music: 'Music',
			notes: 'Notes',
			languageLabel: 'Select language',
		},
		home: {
			hero: {
				eyebrow: 'Personal editorial hub',
				title: 'Yaehun Lee',
				positioning:
					'I document how I learn data, build useful web projects, cook Korean food in Dublin, and turn music sketches into a clearer creative practice.',
				primaryCta: 'Explore the hub',
				secondaryCta: 'See current focus',
				statusLabel: 'Current signal',
				statusTitle: 'Learning in public, but with structure.',
				statusBody:
					'This site is becoming the working archive for my data practice, project decisions, recipe experiments, Logic Pro sketches, and personal notes.',
				statusData: 'Data',
				statusDataValue: 'SQL joins, Python analysis',
				statusBuild: 'Build',
				statusBuildValue: 'Astro, static sites, case studies',
				statusFood: 'Food',
				statusFoodValue: 'Korean recipes in Dublin',
				statusMusic: 'Music',
				statusMusicValue: 'Logic Pro sketches',
			},
			focus: {
				eyebrow: 'Now',
				title: "What I'm focused on now",
				description:
					'The homepage is organized around the work that is active, not only finished. These are the threads I want visitors to understand first.',
				items: [
					{
						label: 'Learning',
						title: 'Building data fluency',
						description:
							'Practicing SQL and Python with small examples, clean notes, and repeatable analysis habits.',
					},
					{
						label: 'Building',
						title: 'Turning study into artifacts',
						description:
							'Using this site as the first product: clear routes, better content systems, and useful project writeups.',
					},
					{
						label: 'Cooking',
						title: 'Korean food in Dublin',
						description:
							'Testing recipes around local groceries, ingredient swaps, and dishes worth repeating.',
					},
					{
						label: 'Creating',
						title: 'Music sketches with feeling',
						description:
							'Collecting Logic Pro loops, mood notes, and unfinished ideas before they become full tracks.',
					},
				],
			},
			categories: {
				eyebrow: 'Sections',
				title: 'Choose a route by purpose',
				description:
					'Each category has its own content pattern so the site feels like a personal hub, not a set of identical link cards.',
				cta: 'Enter section',
				items: [
					{
						id: 'data',
						label: 'Analytical lab',
						title: 'Data',
						description:
							'Roadmaps, practice notes, small metrics, and evidence of skill development.',
						meta: 'SQL / Python / analysis',
					},
					{
						id: 'projects',
						label: 'Portfolio track',
						title: 'Projects',
						description:
							'Case-study style project cards with status, problem, tools, and learning outcomes.',
						meta: 'Astro / web / experiments',
					},
					{
						id: 'food',
						label: 'Kitchen journal',
						title: 'Chef Lee',
						description:
							'Warm food stories, Korean recipe experiments, local substitutions, and photo-led notes.',
						meta: 'Korean food in Dublin',
					},
					{
						id: 'music',
						label: 'Creative studio',
						title: 'Music',
						description:
							'Logic Pro sketches, emotional tags, process notes, and sound ideas in progress.',
						meta: 'Mood / melody / texture',
					},
					{
						id: 'notes',
						label: 'Writing archive',
						title: 'Notes',
						description:
							'Short summaries, topics, dates, and journal-style writing across the whole practice.',
						meta: 'Learning / making / reflection',
					},
				],
			},
			featured: {
				eyebrow: 'Featured work',
				title: 'Work that explains the direction',
				description:
					'These are framed as project summaries, not just links. Each one shows the problem, current status, and why it matters.',
				cta: 'View case study',
				items: [
					{
						status: 'In progress',
						title: 'Personal Hub Redesign',
						description:
							'Rebuilding the site architecture so data, projects, food, music, and notes each have a distinct experience.',
						problem: 'Problem: the old site looked different but still behaved like a basic link list.',
						tools: 'Tools: Astro, Tailwind, lightweight i18n',
						href: '/projects',
					},
					{
						status: 'Learning track',
						title: 'SQL Practice Archive',
						description:
							'A growing record of query patterns, joins, grouping, and small exercises that make progress visible.',
						problem: 'Problem: practice disappears unless it is documented in reusable examples.',
						tools: 'Tools: SQL, Python, notes',
						href: '/data',
					},
					{
						status: 'Experiment log',
						title: 'Korean Food in Dublin',
						description:
							'A cooking record for Korean dishes shaped by local ingredients, substitutions, and repeatable recipes.',
						problem: 'Problem: good cooking decisions are easy to forget after the meal is gone.',
						tools: 'Tools: recipe notes, photos, ingredient tests',
						href: '/food',
					},
				],
			},
			notes: {
				eyebrow: 'Latest writing',
				title: 'Notes with context',
				description:
					'Short entries that explain what I am learning, making, noticing, and changing.',
				items: [
					{
						date: 'May 2026',
						topic: 'Site',
						title: 'Why this site is becoming a hub',
						description:
							'I want one place where learning, building, cooking, and music can connect without feeling like separate lives.',
						href: '/notes',
					},
					{
						date: 'May 2026',
						topic: 'Data',
						title: 'My SQL practice needs a visible shape',
						description:
							'A note on turning query exercises into a roadmap, examples, and mini explanations.',
						href: '/data',
					},
					{
						date: 'May 2026',
						topic: 'Food',
						title: 'Cooking Korean food with Dublin ingredients',
						description:
							'How substitution notes can become part recipe, part journal, and part practical guide.',
						href: '/food',
					},
				],
			},
			currently: {
				eyebrow: 'Personal log',
				title: 'Currently learning, building, cooking, creating',
				items: [
					{ label: 'Learning', value: 'SQL joins, Python data cleaning, better analysis notes' },
					{ label: 'Building', value: 'A faster personal hub with clearer category systems' },
					{ label: 'Cooking', value: 'Kimchi fried rice variations and Dublin grocery substitutions' },
					{ label: 'Creating', value: 'Logic Pro sketches with piano, soft drums, and late-night textures' },
				],
			},
			contact: {
				eyebrow: 'Contact',
				title: 'Start with the context.',
				description:
					'For project questions, data learning, Korean food ideas, or creative collaboration, send a clear note about what you want to explore.',
				linkedin: 'LinkedIn',
				github: 'GitHub',
				email: 'Email',
			},
		},
		pages: {
			data: {
				eyebrow: 'Analytical lab',
				title: 'Data',
				description:
					'A learning space for SQL, Python, practice notes, and small analytical artifacts that show how I am building data fluency.',
				roadmapEyebrow: 'Roadmap',
				roadmapTitle: 'Learning roadmap',
				roadmapDescription:
					'The goal is not to collect random tutorials. The goal is to build a visible sequence from foundations to useful analysis.',
				roadmap: [
					{
						step: '01',
						title: 'SQL foundations',
						description: 'Select, filter, sort, join, group, and explain queries in plain language.',
					},
					{
						step: '02',
						title: 'Python for analysis',
						description: 'Clean small datasets, inspect columns, summarize patterns, and document decisions.',
					},
					{
						step: '03',
						title: 'Mini dashboards',
						description: 'Turn practice data into compact metric cards, tables, and short takeaways.',
					},
					{
						step: '04',
						title: 'Project writeups',
						description: 'Publish what changed, what the data showed, and what I would improve next.',
					},
				],
				metricsTitle: 'Current practice board',
				metrics: [
					{ label: 'Primary focus', value: 'SQL joins' },
					{ label: 'Next skill', value: 'Pandas cleanup' },
					{ label: 'Output style', value: 'Short notes' },
					{ label: 'Project target', value: 'Mini dashboard' },
				],
				practiceTitle: 'Practice notes',
				practice: [
					{
						title: 'Join patterns',
						description:
							'Examples for inner joins, left joins, and how to explain why rows appear or disappear.',
						tag: 'SQL',
					},
					{
						title: 'Cleaning checklist',
						description:
							'A repeatable Python checklist for missing values, column names, duplicated rows, and type conversion.',
						tag: 'Python',
					},
					{
						title: 'Insight habit',
						description:
							'Every exercise should end with one sentence: what changed, what surprised me, and what to inspect next.',
						tag: 'Analysis',
					},
				],
				ctaTitle: 'Next data artifact',
				ctaDescription:
					'Add one small project that starts with a question, shows the query or notebook, and ends with a short takeaway.',
				cta: 'See related projects',
			},
			projects: {
				eyebrow: 'Portfolio track',
				title: 'Projects',
				description:
					'Small builds and learning projects presented like real case studies: problem, status, tools, decisions, and what I learned.',
				caseStudyLabel: 'Case studies',
				caseStudyTitle: 'Project portfolio',
				labels: {
					problem: 'Problem',
					approach: 'Approach',
					tools: 'Tools',
					learned: 'Learned',
				},
				projects: [
					{
						status: 'In progress',
						title: 'Personal Website Hub',
						problem: 'The old homepage grouped everything as similar cards, so visitors could not understand the purpose of each category.',
						solution:
							'Rebuilt the information architecture around distinct sections, stronger summaries, and editable EN/KO content.',
						tools: 'Astro, Tailwind CSS, localStorage, lightweight i18n',
						learned:
							'Design work is product work when it changes navigation, content hierarchy, and what users understand first.',
						primaryCta: 'View site',
						secondaryCta: 'GitHub',
					},
					{
						status: 'Learning track',
						title: 'SQL Practice Archive',
						problem: 'SQL practice can become scattered unless each exercise is saved with a clear pattern and explanation.',
						solution:
							'Create repeatable note templates for query goal, tables used, SQL concept, mistake, and takeaway.',
						tools: 'SQL, Python, Markdown',
						learned:
							'The best practice notes explain the reasoning, not just the final query.',
						primaryCta: 'Open data',
						secondaryCta: 'Add later',
					},
					{
						status: 'Planned',
						title: 'Food Experiment Index',
						problem:
							'Recipe tests and substitutions are easy to forget when they stay only in photos or memory.',
						solution:
							'Build a dish index with ingredients, substitutions, notes, and repeatability scores.',
						tools: 'Astro content, photos, recipe notes',
						learned:
							'Food writing becomes more useful when it records constraints and decisions.',
						primaryCta: 'Open Chef Lee',
						secondaryCta: 'Gallery',
					},
				],
				processTitle: 'Project card structure',
				process: [
					'Problem solved',
					'Current status',
					'Tools used',
					'What I learned',
					'Demo, GitHub, or case study link',
				],
			},
			food: {
				eyebrow: 'Kitchen journal',
				title: 'Chef Lee',
				description:
					'Korean food experiments in Dublin, told through recipes in progress, ingredient substitutions, photos, and short cooking notes.',
				orderEyebrow: 'Small custom orders',
				orderTitle: 'Want a Chef Lee plate?',
				orderDescription:
					'If something here looks good, email the dish or photo you are interested in, the date, and how many portions you want. I will reply with what is possible.',
				orderCta: 'Order by email',
				contactLabel: 'Contact',
				contactNote: 'Phone number can be added here when you send the exact number you want public.',
				experimentsTitle: 'Recipe experiments',
				experiments: [
					{
						title: 'Kimchi fried rice variations',
						description:
							'Testing heat, rice texture, egg timing, and what to use when the kimchi is not sour enough.',
						meta: 'Comfort food / repeatable',
					},
					{
						title: 'Dublin grocery substitutions',
						description:
							'Notes on what works when Korean ingredients are unavailable, expensive, or slightly different.',
						meta: 'Ingredients / practical',
					},
					{
						title: 'Sauce-first cooking',
						description:
							'Building dishes around gochujang, soy, sesame, garlic, and small adjustments in sweetness.',
						meta: 'Flavor / testing',
					},
				],
				journalTitle: 'Food journal',
				journal: [
					{
						date: 'May 2026',
						title: 'The Dublin version matters',
						description:
							'A recipe is more useful when it admits where it is cooked, what shops are nearby, and what substitutions are realistic.',
					},
					{
						date: 'May 2026',
						title: 'Keep the plate warm, keep the note honest',
						description:
							'The best food notes capture the small choice that made the dish better or worse.',
					},
				],
				galleryEyebrow: 'Gallery',
				galleryTitle: 'Food I made',
				galleryDescription:
					'Photos first, stories next. Each dish can become a recipe note when the method is ready.',
				plateLabel: 'Plate',
				plateDescription: 'Explanation coming soon.',
			},
			music: {
				eyebrow: 'Creative studio',
				title: 'Music',
				description:
					'Logic Pro sketches, emotional sound notes, and unfinished musical ideas collected before they disappear.',
				sketchesEyebrow: 'Sketchbook',
				sketchesTitle: 'Logic Pro sketches',
				sketches: [
					{
						title: 'Late-night piano loop',
						mood: 'soft / reflective / minimal',
						description:
							'A small chord idea with quiet drums, built around the feeling before the structure.',
					},
					{
						title: 'Warm texture study',
						mood: 'ambient / patient / grainy',
						description:
							'Layering pads and imperfect sounds to make a loop feel more human.',
					},
					{
						title: 'Melody before lyrics',
						mood: 'hopeful / direct / unfinished',
						description:
							'Testing whether the melody can carry the emotion before the words arrive.',
					},
				],
				processTitle: 'Creative process notes',
				process: [
					'Start with the feeling, not the plugin.',
					'Keep rough bounces before editing too much.',
					'Write down the reference, tempo, mood, and one honest sentence.',
					'Finish small sections instead of endlessly opening new projects.',
				],
				archiveTitle: 'Track idea format',
				archiveDescription:
					'Each future music entry should include mood tags, tools, a short process note, and what the sketch is trying to make someone feel.',
			},
			notes: {
				eyebrow: 'Writing archive',
				title: 'Notes',
				description:
					'A clean archive for short summaries, dated entries, learning reflections, and personal writing across the site.',
				featuredEyebrow: 'Featured notes',
				featuredTitle: 'Start here',
				featured: [
					{
						date: 'May 2026',
						tag: 'Site',
						title: 'Why I am building this personal hub',
						description:
							'The site works best when every category has a reason to exist and a different way of reading.',
					},
					{
						date: 'May 2026',
						tag: 'Learning',
						title: 'Practice needs structure',
						description:
							'SQL, Python, and project work become easier to revisit when the notes explain the decision process.',
					},
				],
				topicsTitle: 'Topics',
				topics: ['Data learning', 'Project decisions', 'Korean food', 'Music process', 'Personal reflection'],
				archiveTitle: 'Recent entries',
				archive: [
					{
						date: 'May 2026',
						title: 'A better homepage should answer better questions',
						summary:
							'Who am I, what am I learning, what am I building, and where should someone go next?',
					},
					{
						date: 'May 2026',
						title: 'From card grid to content system',
						summary:
							'A category page needs its own content pattern before the visuals can feel meaningful.',
					},
					{
						date: 'May 2026',
						title: 'What makes a useful placeholder',
						summary:
							'Placeholder content should show the intended shape so future editing is easier.',
					},
				],
			},
		},
	},
	ko: {
		nav: {
			home: '홈',
			about: '소개',
			services: '서비스',
			data: '데이터',
			projects: '프로젝트',
			food: '셰프 리',
			music: '음악',
			notes: '노트',
			languageLabel: '언어 선택',
		},
		home: {
			hero: {
				eyebrow: '개인 에디토리얼 허브',
				title: '이예훈',
				positioning:
					'데이터를 배우고, 실용적인 웹 프로젝트를 만들고, 더블린에서 한국 음식을 요리하고, 음악 스케치를 창작 습관으로 정리하는 과정을 기록합니다.',
				primaryCta: '허브 둘러보기',
				secondaryCta: '현재 집중 보기',
				statusLabel: '현재 신호',
				statusTitle: '구조를 갖춘 공개 학습 기록.',
				statusBody:
					'이 사이트는 데이터 연습, 프로젝트 결정, 레시피 실험, Logic Pro 스케치, 개인 노트를 모으는 작업 아카이브가 되고 있습니다.',
				statusData: '데이터',
				statusDataValue: 'SQL 조인, Python 분석',
				statusBuild: '빌드',
				statusBuildValue: 'Astro, 정적 사이트, 케이스 스터디',
				statusFood: '음식',
				statusFoodValue: '더블린의 한국 레시피',
				statusMusic: '음악',
				statusMusicValue: 'Logic Pro 스케치',
			},
			focus: {
				eyebrow: '지금',
				title: '현재 집중하고 있는 것',
				description:
					'홈페이지는 완성된 결과물뿐 아니라 현재 움직이고 있는 작업을 중심으로 구성됩니다. 방문자가 먼저 이해해야 할 흐름입니다.',
				items: [
					{
						label: '학습',
						title: '데이터 감각 만들기',
						description:
							'작은 예제, 명확한 노트, 반복 가능한 분석 습관으로 SQL과 Python을 연습합니다.',
					},
					{
						label: '빌드',
						title: '공부를 결과물로 바꾸기',
						description:
							'이 사이트 자체를 첫 제품처럼 다루며, 명확한 라우트와 콘텐츠 시스템을 만듭니다.',
					},
					{
						label: '요리',
						title: '더블린에서 한국 음식 만들기',
						description:
							'현지 식재료, 대체 재료, 다시 만들고 싶은 요리를 중심으로 레시피를 실험합니다.',
					},
					{
						label: '창작',
						title: '감정이 있는 음악 스케치',
						description:
							'완성곡이 되기 전의 Logic Pro 루프, 무드 노트, 미완성 아이디어를 모읍니다.',
					},
				],
			},
			categories: {
				eyebrow: '섹션',
				title: '목적에 따라 길을 선택하기',
				description:
					'각 카테고리는 고유한 콘텐츠 패턴을 갖습니다. 그래서 단순한 링크 카드가 아니라 개인 허브처럼 느껴집니다.',
				cta: '섹션 들어가기',
				items: [
					{
						id: 'data',
						label: '분석 실험실',
						title: '데이터',
						description:
							'로드맵, 연습 노트, 작은 지표, 그리고 데이터 역량이 쌓이는 증거를 담습니다.',
						meta: 'SQL / Python / 분석',
					},
					{
						id: 'projects',
						label: '포트폴리오 트랙',
						title: '프로젝트',
						description:
							'상태, 문제, 도구, 배운 점이 보이는 케이스 스터디형 프로젝트 카드.',
						meta: 'Astro / 웹 / 실험',
					},
					{
						id: 'food',
						label: '주방 저널',
						title: '셰프 리',
						description:
							'한국 음식 이야기, 레시피 실험, 현지 재료 대체, 사진 중심의 요리 노트.',
						meta: '더블린의 한국 음식',
					},
					{
						id: 'music',
						label: '창작 스튜디오',
						title: '음악',
						description:
							'Logic Pro 스케치, 감정 태그, 과정 노트, 진행 중인 사운드 아이디어.',
						meta: '무드 / 멜로디 / 질감',
					},
					{
						id: 'notes',
						label: '글 아카이브',
						title: '노트',
						description:
							'짧은 요약, 주제, 날짜, 그리고 전체 작업을 연결하는 저널형 글.',
						meta: '학습 / 제작 / 회고',
					},
				],
			},
			featured: {
				eyebrow: '주요 작업',
				title: '방향을 설명하는 작업',
				description:
					'단순 링크가 아니라 프로젝트 요약으로 보여줍니다. 문제, 현재 상태, 왜 중요한지가 드러납니다.',
				cta: '케이스 스터디 보기',
				items: [
					{
						status: '진행 중',
						title: '개인 허브 리디자인',
						description:
							'데이터, 프로젝트, 음식, 음악, 노트가 각각 다른 경험을 갖도록 사이트 구조를 다시 만드는 작업.',
						problem: '문제: 이전 사이트는 겉모습만 달라졌고 여전히 기본 링크 목록처럼 작동했습니다.',
						tools: '도구: Astro, Tailwind, 가벼운 i18n',
						href: '/projects',
					},
					{
						status: '학습 트랙',
						title: 'SQL 연습 아카이브',
						description:
							'쿼리 패턴, 조인, 그룹화, 작은 문제 풀이를 쌓아 진행 상황을 보이게 만드는 기록.',
						problem: '문제: 연습은 재사용 가능한 예제로 기록하지 않으면 쉽게 사라집니다.',
						tools: '도구: SQL, Python, 노트',
						href: '/data',
					},
					{
						status: '실험 로그',
						title: '더블린의 한국 음식',
						description:
							'현지 재료, 대체 재료, 반복 가능한 레시피를 중심으로 쌓는 요리 기록.',
						problem: '문제: 좋은 요리 결정은 식사가 끝나면 쉽게 잊힙니다.',
						tools: '도구: 레시피 노트, 사진, 재료 테스트',
						href: '/food',
					},
				],
			},
			notes: {
				eyebrow: '최근 글',
				title: '맥락이 있는 노트',
				description:
					'배우고, 만들고, 발견하고, 바꾸는 일을 설명하는 짧은 글입니다.',
				items: [
					{
						date: '2026년 5월',
						topic: '사이트',
						title: '이 사이트를 허브로 만드는 이유',
						description:
							'학습, 제작, 요리, 음악이 서로 분리된 삶처럼 느껴지지 않도록 한곳에서 연결하고 싶습니다.',
						href: '/notes',
					},
					{
						date: '2026년 5월',
						topic: '데이터',
						title: 'SQL 연습에는 보이는 형태가 필요합니다',
						description:
							'쿼리 연습을 로드맵, 예제, 짧은 설명으로 바꾸는 과정에 대한 노트.',
						href: '/data',
					},
					{
						date: '2026년 5월',
						topic: '음식',
						title: '더블린 재료로 한국 음식 만들기',
						description:
							'대체 재료 노트가 레시피이자 저널이자 실용 가이드가 될 수 있는 방식.',
						href: '/food',
					},
				],
			},
			currently: {
				eyebrow: '개인 로그',
				title: '현재 배우고, 만들고, 요리하고, 창작하는 것',
				items: [
					{ label: '학습', value: 'SQL 조인, Python 데이터 정리, 더 나은 분석 노트' },
					{ label: '빌드', value: '더 명확한 카테고리 시스템을 가진 빠른 개인 허브' },
					{ label: '요리', value: '김치볶음밥 변형과 더블린 장보기 대체 재료' },
					{ label: '창작', value: '피아노, 부드러운 드럼, 밤의 질감을 가진 Logic Pro 스케치' },
				],
			},
			contact: {
				eyebrow: '연락',
				title: '맥락부터 보내주세요.',
				description:
					'프로젝트, 데이터 학습, 한국 음식 아이디어, 창작 협업이 있다면 무엇을 함께 탐색하고 싶은지 명확히 적어 보내주세요.',
				linkedin: 'LinkedIn',
				github: 'GitHub',
				email: '이메일',
			},
		},
		pages: {
			data: {
				eyebrow: '분석 실험실',
				title: '데이터',
				description:
					'SQL, Python, 연습 노트, 작은 분석 결과물을 통해 데이터 감각을 쌓아가는 학습 공간입니다.',
				roadmapEyebrow: '로드맵',
				roadmapTitle: '학습 로드맵',
				roadmapDescription:
					'무작위 튜토리얼을 모으는 것이 목표가 아닙니다. 기초부터 유용한 분석까지 보이는 순서를 만드는 것이 목표입니다.',
				roadmap: [
					{
						step: '01',
						title: 'SQL 기초',
						description: '선택, 필터링, 정렬, 조인, 그룹화, 쿼리 설명을 평범한 말로 연습합니다.',
					},
					{
						step: '02',
						title: '분석을 위한 Python',
						description: '작은 데이터셋을 정리하고, 컬럼을 살피고, 패턴을 요약하고, 결정을 기록합니다.',
					},
					{
						step: '03',
						title: '미니 대시보드',
						description: '연습 데이터를 작은 지표 카드, 표, 짧은 인사이트로 바꿉니다.',
					},
					{
						step: '04',
						title: '프로젝트 글쓰기',
						description: '무엇이 바뀌었는지, 데이터가 무엇을 보여줬는지, 다음에 무엇을 개선할지 씁니다.',
					},
				],
				metricsTitle: '현재 연습 보드',
				metrics: [
					{ label: '주요 집중', value: 'SQL 조인' },
					{ label: '다음 기술', value: 'Pandas 정리' },
					{ label: '출력 방식', value: '짧은 노트' },
					{ label: '프로젝트 목표', value: '미니 대시보드' },
				],
				practiceTitle: '연습 노트',
				practice: [
					{
						title: '조인 패턴',
						description:
							'inner join, left join, 그리고 행이 나타나거나 사라지는 이유를 설명하는 예제.',
						tag: 'SQL',
					},
					{
						title: '정리 체크리스트',
						description:
							'결측치, 컬럼 이름, 중복 행, 타입 변환을 확인하는 반복 가능한 Python 체크리스트.',
						tag: 'Python',
					},
					{
						title: '인사이트 습관',
						description:
							'모든 연습은 한 문장으로 끝납니다. 무엇이 바뀌었고, 무엇이 놀라웠고, 다음에 무엇을 볼지.',
						tag: '분석',
					},
				],
				ctaTitle: '다음 데이터 결과물',
				ctaDescription:
					'질문에서 시작해 쿼리나 노트북을 보여주고 짧은 결론으로 끝나는 작은 프로젝트를 하나 추가합니다.',
				cta: '관련 프로젝트 보기',
			},
			projects: {
				eyebrow: '포트폴리오 트랙',
				title: '프로젝트',
				description:
					'작은 빌드와 학습 프로젝트를 케이스 스터디처럼 보여줍니다. 문제, 상태, 도구, 결정, 배운 점을 담습니다.',
				caseStudyLabel: '케이스 스터디',
				caseStudyTitle: '프로젝트 포트폴리오',
				labels: {
					problem: '문제',
					approach: '접근',
					tools: '도구',
					learned: '배운 점',
				},
				projects: [
					{
						status: '진행 중',
						title: '개인 웹사이트 허브',
						problem: '이전 홈페이지는 모든 항목을 비슷한 카드로 묶어 방문자가 각 카테고리의 목적을 이해하기 어려웠습니다.',
						solution:
							'서로 다른 섹션, 강한 요약, 수정하기 쉬운 EN/KO 콘텐츠를 중심으로 정보 구조를 다시 만들었습니다.',
						tools: 'Astro, Tailwind CSS, localStorage, 가벼운 i18n',
						learned:
							'내비게이션, 콘텐츠 위계, 사용자의 첫 이해를 바꾸면 디자인 작업은 곧 제품 작업입니다.',
						primaryCta: '사이트 보기',
						secondaryCta: 'GitHub',
					},
					{
						status: '학습 트랙',
						title: 'SQL 연습 아카이브',
						problem: 'SQL 연습은 명확한 패턴과 설명으로 저장하지 않으면 흩어지기 쉽습니다.',
						solution:
							'쿼리 목표, 사용 테이블, SQL 개념, 실수, 배운 점을 담는 반복 가능한 노트 템플릿을 만듭니다.',
						tools: 'SQL, Python, Markdown',
						learned:
							'좋은 연습 노트는 최종 쿼리뿐 아니라 사고 과정을 설명합니다.',
						primaryCta: '데이터 열기',
						secondaryCta: '나중에 추가',
					},
					{
						status: '계획',
						title: '음식 실험 인덱스',
						problem:
							'레시피 테스트와 대체 재료는 사진이나 기억에만 남으면 쉽게 잊힙니다.',
						solution:
							'재료, 대체 재료, 노트, 반복 가능성 점수를 가진 요리 인덱스를 만듭니다.',
						tools: 'Astro 콘텐츠, 사진, 레시피 노트',
						learned:
							'요리 글은 제약과 결정을 기록할 때 더 유용해집니다.',
						primaryCta: '셰프 리 열기',
						secondaryCta: '갤러리',
					},
				],
				processTitle: '프로젝트 카드 구조',
				process: ['해결한 문제', '현재 상태', '사용한 도구', '배운 점', '데모, GitHub, 케이스 스터디 링크'],
			},
			food: {
				eyebrow: '주방 저널',
				title: '셰프 리',
				description:
					'더블린에서 만드는 한국 음식 실험을 진행 중인 레시피, 대체 재료, 사진, 짧은 요리 노트로 기록합니다.',
				orderEyebrow: '작은 맞춤 주문',
				orderTitle: '셰프 리 음식을 원하시나요?',
				orderDescription:
					'마음에 드는 음식이나 사진, 원하는 날짜, 인원 수를 이메일로 보내주세요. 가능한지 답장하겠습니다.',
				orderCta: '이메일로 주문',
				contactLabel: '연락처',
				contactNote: '공개할 정확한 전화번호를 보내주면 여기에 추가할 수 있습니다.',
				experimentsTitle: '레시피 실험',
				experiments: [
					{
						title: '김치볶음밥 변형',
						description:
							'매운맛, 밥의 질감, 계란 타이밍, 김치가 덜 익었을 때의 대안을 테스트합니다.',
						meta: '편안한 음식 / 반복 가능',
					},
					{
						title: '더블린 장보기 대체 재료',
						description:
							'한국 재료를 구하기 어렵거나 비싸거나 조금 다를 때 무엇이 통하는지 기록합니다.',
						meta: '재료 / 실용',
					},
					{
						title: '소스 중심 요리',
						description:
							'고추장, 간장, 참기름, 마늘, 단맛 조절을 중심으로 요리를 만듭니다.',
						meta: '맛 / 테스트',
					},
				],
				journalTitle: '음식 저널',
				journal: [
					{
						date: '2026년 5월',
						title: '더블린 버전도 중요합니다',
						description:
							'레시피는 어디에서 요리되는지, 주변에 어떤 가게가 있는지, 어떤 대체가 현실적인지 인정할 때 더 유용합니다.',
					},
					{
						date: '2026년 5월',
						title: '접시는 따뜻하게, 노트는 솔직하게',
						description:
							'좋은 요리 노트는 음식을 더 좋게 혹은 나쁘게 만든 작은 선택을 붙잡습니다.',
					},
				],
				galleryEyebrow: '갤러리',
				galleryTitle: '내가 만든 음식',
				galleryDescription:
					'사진을 먼저 두고, 이야기는 다음에 더합니다. 방법이 정리되면 각 음식은 레시피 노트가 될 수 있습니다.',
				plateLabel: '플레이트',
				plateDescription: '설명은 곧 추가됩니다.',
			},
			music: {
				eyebrow: '창작 스튜디오',
				title: '음악',
				description:
					'사라지기 전에 붙잡아 두는 Logic Pro 스케치, 감정적인 사운드 노트, 미완성 음악 아이디어.',
				sketchesEyebrow: '스케치북',
				sketchesTitle: 'Logic Pro 스케치',
				sketches: [
					{
						title: '늦은 밤 피아노 루프',
						mood: '부드러움 / 사색적 / 미니멀',
						description:
							'구조보다 감정에서 시작한 작은 코드 아이디어와 조용한 드럼.',
					},
					{
						title: '따뜻한 질감 연구',
						mood: '앰비언트 / 느림 / 거친 질감',
						description:
							'패드와 불완전한 소리를 겹쳐 루프를 더 사람답게 만드는 실험.',
					},
					{
						title: '가사보다 먼저 멜로디',
						mood: '희망적 / 직접적 / 미완성',
						description:
							'단어가 오기 전에 멜로디가 감정을 전달할 수 있는지 테스트합니다.',
					},
				],
				processTitle: '창작 과정 노트',
				process: [
					'플러그인보다 감정에서 시작합니다.',
					'너무 많이 편집하기 전에 러프 바운스를 남깁니다.',
					'레퍼런스, 템포, 무드, 솔직한 한 문장을 적습니다.',
					'새 프로젝트를 계속 열기보다 작은 구간을 완성합니다.',
				],
				archiveTitle: '트랙 아이디어 형식',
				archiveDescription:
					'앞으로의 음악 항목에는 무드 태그, 도구, 짧은 과정 노트, 그리고 그 스케치가 어떤 감정을 만들고 싶은지 담습니다.',
			},
			notes: {
				eyebrow: '글 아카이브',
				title: '노트',
				description:
					'짧은 요약, 날짜가 있는 기록, 학습 회고, 사이트 전체를 연결하는 개인 글을 위한 깨끗한 아카이브.',
				featuredEyebrow: '주요 노트',
				featuredTitle: '여기서 시작하기',
				featured: [
					{
						date: '2026년 5월',
						tag: '사이트',
						title: '이 개인 허브를 만드는 이유',
						description:
							'각 카테고리가 존재 이유와 다른 읽기 방식을 가질 때 사이트가 가장 잘 작동합니다.',
					},
					{
						date: '2026년 5월',
						tag: '학습',
						title: '연습에는 구조가 필요합니다',
						description:
							'SQL, Python, 프로젝트 작업은 노트가 결정 과정을 설명할 때 다시 보기 쉬워집니다.',
					},
				],
				topicsTitle: '주제',
				topics: ['데이터 학습', '프로젝트 결정', '한국 음식', '음악 과정', '개인 회고'],
				archiveTitle: '최근 기록',
				archive: [
					{
						date: '2026년 5월',
						title: '더 좋은 홈페이지는 더 좋은 질문에 답해야 합니다',
						summary:
							'나는 누구이고, 무엇을 배우고, 무엇을 만들고, 방문자는 다음에 어디로 가야 할까요?',
					},
					{
						date: '2026년 5월',
						title: '카드 그리드에서 콘텐츠 시스템으로',
						summary:
							'카테고리 페이지는 시각이 의미 있게 느껴지기 전에 자기만의 콘텐츠 패턴이 필요합니다.',
					},
					{
						date: '2026년 5월',
						title: '유용한 플레이스홀더란 무엇인가',
						summary:
							'플레이스홀더 콘텐츠는 나중에 편집하기 쉽도록 의도한 형태를 보여줘야 합니다.',
					},
				],
			},
		},
	},
} as const;
