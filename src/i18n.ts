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
				eyebrow: 'Hi, I’m',
				title: 'Yaehun Lee',
				lineOneLead: 'Learning',
				lineOneEnd: 'Building',
				lineTwoLead: 'Exploring',
				lineTwoEnd: 'Making',
				dataWord: 'data',
				projectsWord: 'projects',
				foodWord: 'food',
				musicWord: 'music',
				intro:
					'A curious personal site for turning learning, experiments, recipes, and creative ideas into a visible record.',
				primaryCta: 'Explore Projects',
				secondaryCta: 'Read Notes',
				summaryTitle: 'A personal operating system for learning in public.',
				summaryData: 'Data practice',
				summaryDataValue: 'SQL, Python, analysis notes',
				summaryBuild: 'Build log',
				summaryBuildValue: 'Small web and product experiments',
				summaryFood: 'Chef Lee',
				summaryFoodValue: 'Korean recipes, stories, tests',
				summaryMusic: 'Music',
				summaryMusicValue: 'Logic Pro sketches and process',
			},
			categories: {
				eyebrow: 'Explore',
				title: 'Five spaces, five different moods',
				description:
					'Each section keeps the same clean structure, but carries its own rhythm, color, and way of presenting the work.',
				dataLabel: 'Analytical',
				dataTitle: 'Data',
				dataDescription:
					'SQL, Python, analysis habits, and notes that turn raw information into useful insight.',
				dataMeta: 'Dashboards, charts, learning logs',
				projectsLabel: 'Practical',
				projectsTitle: 'Projects',
				projectsDescription:
					'Small builds with product thinking: useful, documented, and easy to revisit.',
				projectsMeta: 'Apps, systems, experiments',
				foodLabel: 'Warm',
				foodTitle: 'Chef Lee / Korean Food',
				foodDescription:
					'Korean flavors, recipe tests, ingredient swaps, and cooking stories from Dublin.',
				foodMeta: 'Recipes, meals, ingredients',
				musicLabel: 'Creative',
				musicTitle: 'Music',
				musicDescription:
					'Emotional sketches, Logic Pro notes, and the process behind developing musical ideas.',
				musicMeta: 'Sound, mood, sketches',
				notesLabel: 'Reflective',
				notesTitle: 'Notes',
				notesDescription:
					'Short journal-like writing about what I am learning, making, noticing, and refining.',
				notesMeta: 'Essays, updates, reflections',
				cta: 'Open section',
			},
			featured: {
				eyebrow: 'Selected work',
				title: 'Featured Projects',
				description:
					'Small, useful projects that connect learning with a concrete output. Some are finished, some are deliberately in progress.',
				label: 'Project',
				personalWebsiteTitle: 'Personal Website',
				personalWebsiteDescription:
					'A lightweight Astro home for learning notes, project logs, food experiments, and music sketches.',
				sqlTitle: 'SQL Learning Journey',
				sqlDescription:
					'A growing record of SQL practice, query patterns, and small exercises that build fluency.',
				foodTitle: 'Korean Food in Dublin Experiment',
				foodDescription:
					'Cooking notes on Korean dishes, local ingredients, substitutions, and meals worth repeating.',
			},
			notes: {
				eyebrow: 'Writing',
				title: 'Latest Notes',
				description: 'Recent thoughts from the learning process, kept short and useful.',
				firstTitle: 'Why I’m building this site',
				firstDescription:
					'A personal place to keep the process visible across data, projects, food, and music.',
				secondTitle: 'My data learning journey begins',
				secondDescription:
					'Starting with SQL and Python, then turning practice into notes that are useful later.',
				thirdTitle: 'Exploring Korean food ideas in Dublin',
				thirdDescription:
					'A practical record of flavors, recipes, and experiments shaped by what is available here.',
			},
			contact: {
				eyebrow: 'Contact',
				title: 'Let’s connect.',
				description:
					'I’m using this site to keep learning visible. For projects, notes, or creative work, these are the best places to find me.',
				linkedin: 'LinkedIn',
				github: 'GitHub',
				email: 'Email',
			},
		},
		pages: {
			data: {},
			projects: {},
			food: {},
			music: {},
			notes: {},
			about: {},
			services: {},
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
				eyebrow: '안녕하세요',
				title: '이예훈',
				lineOneLead: '',
				lineOneEnd: '',
				lineTwoLead: '',
				lineTwoEnd: '',
				dataWord: '데이터를 배웁니다',
				projectsWord: '프로젝트를 만듭니다',
				foodWord: '음식을 탐구합니다',
				musicWord: '음악을 기록합니다',
				intro:
					'배움, 실험, 레시피, 창작 아이디어를 눈에 보이는 기록으로 바꾸는 개인 웹사이트입니다.',
				primaryCta: '프로젝트 보기',
				secondaryCta: '노트 읽기',
				summaryTitle: '배움과 작업을 공개적으로 기록하는 개인 작업실.',
				summaryData: '데이터 연습',
				summaryDataValue: 'SQL, Python, 분석 노트',
				summaryBuild: '빌드 기록',
				summaryBuildValue: '작은 웹과 제품 실험',
				summaryFood: '셰프 리',
				summaryFoodValue: '한국 레시피, 이야기, 테스트',
				summaryMusic: '음악',
				summaryMusicValue: 'Logic Pro 스케치와 과정',
			},
			categories: {
				eyebrow: '둘러보기',
				title: '다섯 개의 공간, 다섯 가지 분위기',
				description:
					'각 섹션은 같은 깔끔한 구조를 유지하면서도 고유한 리듬, 색, 표현 방식을 가집니다.',
				dataLabel: '분석적',
				dataTitle: '데이터',
				dataDescription:
					'SQL, Python, 분석 습관, 그리고 원시 데이터를 유용한 인사이트로 바꾸는 학습 노트.',
				dataMeta: '대시보드, 차트, 학습 기록',
				projectsLabel: '실용적',
				projectsTitle: '프로젝트',
				projectsDescription:
					'제품 관점으로 만든 작은 결과물들. 유용하고, 기록되어 있고, 다시 보기 쉽습니다.',
				projectsMeta: '앱, 시스템, 실험',
				foodLabel: '따뜻함',
				foodTitle: '셰프 리 / 한국 음식',
				foodDescription:
					'더블린에서 기록하는 한국의 맛, 레시피 테스트, 재료 대체, 요리 이야기.',
				foodMeta: '레시피, 식사, 재료',
				musicLabel: '창의적',
				musicTitle: '음악',
				musicDescription:
					'감정적인 스케치, Logic Pro 노트, 그리고 음악 아이디어를 발전시키는 과정.',
				musicMeta: '사운드, 무드, 스케치',
				notesLabel: '사색적',
				notesTitle: '노트',
				notesDescription:
					'배우고, 만들고, 발견하고, 다듬는 것들에 대한 짧은 저널 형식의 글.',
				notesMeta: '에세이, 업데이트, 회고',
				cta: '섹션 열기',
			},
			featured: {
				eyebrow: '선택한 작업',
				title: '주요 프로젝트',
				description:
					'배움과 구체적인 결과물을 연결하는 작고 유용한 프로젝트들입니다. 완성된 것도 있고, 의도적으로 진행 중인 것도 있습니다.',
				label: '프로젝트',
				personalWebsiteTitle: '개인 웹사이트',
				personalWebsiteDescription:
					'학습 노트, 프로젝트 로그, 음식 실험, 음악 스케치를 담는 가벼운 Astro 기반 홈.',
				sqlTitle: 'SQL 학습 여정',
				sqlDescription:
					'SQL 연습, 쿼리 패턴, 작은 문제 풀이를 쌓아가는 학습 기록.',
				foodTitle: '더블린의 한국 음식 실험',
				foodDescription:
					'한국 요리, 현지 재료, 대체 재료, 다시 만들고 싶은 식사에 대한 요리 노트.',
			},
			notes: {
				eyebrow: '글쓰기',
				title: '최근 노트',
				description: '학습 과정에서 나온 생각을 짧고 유용하게 기록합니다.',
				firstTitle: '이 사이트를 만드는 이유',
				firstDescription:
					'데이터, 프로젝트, 음식, 음악 전반의 과정을 보이게 남기기 위한 개인 공간.',
				secondTitle: '데이터 학습 여정의 시작',
				secondDescription:
					'SQL과 Python부터 시작해, 나중에도 쓸 수 있는 노트로 연습을 정리합니다.',
				thirdTitle: '더블린에서 한국 음식 아이디어 탐색하기',
				thirdDescription:
					'구할 수 있는 재료를 바탕으로 맛, 레시피, 실험을 기록하는 실용적인 노트.',
			},
			contact: {
				eyebrow: '연락',
				title: '편하게 연결해 주세요.',
				description:
					'이 사이트는 배움과 작업의 과정을 보이게 남기기 위한 공간입니다. 프로젝트, 노트, 창작 작업은 아래 채널에서 확인할 수 있습니다.',
				linkedin: 'LinkedIn',
				github: 'GitHub',
				email: '이메일',
			},
		},
		pages: {
			data: {},
			projects: {},
			food: {},
			music: {},
			notes: {},
			about: {},
			services: {},
		},
	},
} as const;
