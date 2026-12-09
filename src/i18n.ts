export const defaultLanguage = 'en';

export const languages = ['en', 'ko'] as const;

export const translations = {
	en: {
		nav: {
			home: 'Yaehun Lee',
			desktop: 'Desktop',
			food: 'Chef Lee',
			games: 'Games',
			languageLabel: 'Select language',
			info: 'Info',
			resetLayout: 'Reset',
		},
		desktop: {
			colophon: 'ARCHIVE — DUBLIN',
			hint: 'Drag folders freely · Click to open',
		},
		pages: {
			food: {
				eyebrow: '01 / Kitchen Archive — Dublin',
				title: 'Chef Lee',
				description:
					'Korean home cooking adapted to Dublin ingredients — documented through plates, small experiments, and kitchen notes.',
				statusLabel: 'Format',
				statusValue: 'Small batch · By request',
				emailLabel: 'Inquiries',
				orderNote:
					'Send a plate number, preferred date, and portion count if you would like to request a dish.',
				orderCta: 'Inquire by email',
				galleryTitle: 'Contact Sheet',
				filterMono: 'Mono',
				filterColor: 'Color',
				platePrefix: 'NO.',
				lightboxInquire: 'Request this plate',
				experimentsEyebrow: '02 / Method',
				experimentsTitle: 'Experiments',
				experiments: [
					{
						index: '01',
						meta: 'Texture & Heat',
						title: 'Kimchi fried rice variations',
						description:
							'Dialing pan heat, day-old rice moisture, egg timing, and acid balance when kimchi is still young.',
					},
					{
						index: '02',
						meta: 'Pantry',
						title: 'Dublin grocery substitutions',
						description:
							'Mapping what local produce and pantry staples cleanly stand in when Korean ingredients are scarce.',
					},
					{
						index: '03',
						meta: 'Balance',
						title: 'Sauce-first cooking',
						description:
							'Structuring weeknight plates around gochujang, aged soy, toasted sesame, garlic, and controlled sweetness.',
					},
				],
				journalEyebrow: '03 / Log',
				journalTitle: 'Field Notes',
				journal: [
					{
						date: '2026.05',
						title: 'Cook where you are',
						description:
							'A practical recipe admits what is actually on the shelf nearby and builds flavor from there.',
					},
					{
						date: '2026.05',
						title: 'Honest plates, short notes',
						description:
							'Capturing the single temperature or seasoning shift that changed the outcome of the dish.',
					},
				],
			},
			games: {
				eyebrow: '02 / Interactive Studio',
				title: 'Games',
				description:
					'A monochrome playground for small browser studies, tactile mechanics, and things I am building.',
				arcadeLabel: 'Study 01 — Grid Snake',
				scoreLabel: 'Score',
				bestLabel: 'Best',
				startLabel: 'Start',
				pauseLabel: 'Pause',
				resumeLabel: 'Resume',
				restartLabel: 'Restart',
				controlsHint: 'Arrow keys / WASD to steer · Space to pause',
				readyStatus: 'Press Start or any arrow key',
				playingStatus: 'Active',
				pausedStatus: 'Paused',
				overStatus: 'Signal lost',
				logEyebrow: 'Archive / Queue',
				logTitle: 'Build Log',
				entries: [
					{
						index: '01',
						status: 'Playable',
						title: 'Grid Snake (Monochrome Study)',
						description:
							'Minimalist canvas loop testing crisp grid timing, monochrome contrast, and responsive input.',
					},
					{
						index: '02',
						status: 'Prototyping',
						title: 'Tactile micro-systems',
						description:
							'Exploring short-session puzzle and rhythm ideas stripped down to pure black-and-white geometry.',
					},
					{
						index: '03',
						status: 'Notes',
						title: 'In rotation',
						description:
							'Collecting references on tight game feel, clear spatial feedback, and minimal HUD design.',
					},
				],
			},
		},
	},
	ko: {
		nav: {
			home: '이예훈',
			desktop: '데스크톱',
			food: '셰프 리',
			games: '게임',
			languageLabel: '언어 선택',
			info: '정보',
			resetLayout: '정렬 초기화',
		},
		desktop: {
			colophon: '아카이브 — 더블린',
			hint: '폴더를 자유롭게 드래그 · 클릭하여 열기',
		},
		pages: {
			food: {
				eyebrow: '01 / 키친 아카이브 — 더블린',
				title: '셰프 리',
				description:
					'더블린의 식재료로 풀어낸 한식 실험. 직접 만든 플레이트 사진과 레시피 노트, 주방 기록을 모아둡니다.',
				statusLabel: '진행 방식',
				statusValue: '소량 제작 · 메일 문의',
				emailLabel: '문의',
				orderNote:
					'관심 있는 플레이트 번호와 희망 날짜, 인원 수를 메일로 보내주시면 가능 여부를 회신드립니다.',
				orderCta: '이메일로 문의하기',
				galleryTitle: '컨택트 시트',
				filterMono: '흑백',
				filterColor: '컬러',
				platePrefix: 'NO.',
				lightboxInquire: '이 플레이트 문의하기',
				experimentsEyebrow: '02 / 메서드',
				experimentsTitle: '레시피 실험',
				experiments: [
					{
						index: '01',
						meta: '온도와 식감',
						title: '김치볶음밥 변주',
						description:
							'팬의 화력, 밥의 수분감, 계란 타이밍, 그리고 김치가 덜 익었을 때의 산미 밸런스를 테스트합니다.',
					},
					{
						index: '02',
						meta: '식재료',
						title: '더블린 로컬 대체 재료',
						description:
							'한국 식재료를 구하기 어려울 때 현지 마트 재료로 가장 자연스럽게 대체할 수 있는 조합을 기록합니다.',
					},
					{
						index: '03',
						meta: '밸런스',
						title: '소스 중심의 구성',
						description:
							'고추장, 진간장, 참기름, 마늘의 비율과 절제된 단맛을 중심으로 간결한 한 접시를 만듭니다.',
					},
				],
				journalEyebrow: '03 / 로그',
				journalTitle: '키친 노트',
				journal: [
					{
						date: '2026.05',
						title: '지금 있는 곳에서 요리하기',
						description:
							'좋은 레시피는 이상적인 재료보다 지금 부엌과 동네 가게에 실제로 있는 재료를 솔직하게 받아들입니다.',
					},
					{
						date: '2026.05',
						title: '담백한 접시, 짧은 기록',
						description:
							'요리의 완성도를 결정지은 불 조절과 간 맞추기의 작은 차이를 잊지 않기 위해 기록합니다.',
					},
				],
			},
			games: {
				eyebrow: '02 / 인터랙티브 스튜디오',
				title: '게임',
				description:
					'직접 만들어보는 작은 웹 게임 스터디와 손맛 있는 메커니즘을 모아두는 무채색 놀이터입니다.',
				arcadeLabel: '스터디 01 — 그리드 스네이크',
				scoreLabel: '점수',
				bestLabel: '최고',
				startLabel: '시작',
				pauseLabel: '일시정지',
				resumeLabel: '계속',
				restartLabel: '다시 시작',
				controlsHint: '방향키 / WASD 이동 · 스페이스바 일시정지',
				readyStatus: '시작 버튼 또는 방향키를 누르세요',
				playingStatus: '진행 중',
				pausedStatus: '일시정지',
				overStatus: '게임 오버',
				logEyebrow: '아카이브 / 진행 상황',
				logTitle: '빌드 로그',
				entries: [
					{
						index: '01',
						status: '플레이 가능',
						title: '그리드 스네이크 (흑백 스터디)',
						description:
							'정교한 그리드 타이밍과 흑백 대비, 즉각적인 조작감을 실험하기 위해 만든 캔버스 미니 게임입니다.',
					},
					{
						index: '02',
						status: '프로토타이핑',
						title: '촉각적인 마이크로 시스템',
						description:
							'불필요한 장식을 덜어내고 순수한 흑백 기하학만으로 짧은 호흡의 퍼즐과 리듬을 실험합니다.',
					},
					{
						index: '03',
						status: '노트',
						title: '레퍼런스 수집',
						description:
							'명확한 공간 피드백, 간결한 HUD, 직관적인 조작감에 대한 아이디어를 정리하고 있습니다.',
					},
				],
			},
		},
	},
} as const;
