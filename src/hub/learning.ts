import type { L } from './resources';

// Learning journey data. Editors update stages and items here without touching page layouts.
// `ref` points to a catalogue entry (resources.ts / market-data.ts) or a hub page ('page:nifty', 'page:specialisation').
// External items carry the exact Microsoft Learn destination. Durations, prices and exam languages were
// checked on the linked Microsoft Learn pages on the date below.
const t = (en:string,ja:string,ko:string,cn:string,tw:string):L => [en,ja,ko,cn,tw];
export const learnChecked = '2026-12-11';
export type LearnRole = 'seller'|'arch'|'maker'|'lead';
export const learnRoles: LearnRole[] = ['seller','arch','maker','lead'];
export type LearnKind = 'path'|'workshop'|'lab'|'guide'|'cert'|'portal'|'page';
export type LearnItem = {ref?:string;title?:string;url?:string;kind:LearnKind;duration?:string;level?:'beginner'|'intermediate';roles:LearnRole[];note?:L};
export type LearnStage = {id:string;name:L;goal:L;outcome:L;time:L;items:LearnItem[]};

export const learnCopy:Record<string,L> = {
 nav:t('Learn','学ぶ','학습','学习','學習'),
 kicker:t('Learning journey','学習ジャーニー','학습 여정','学习之旅','學習旅程'),
 title:t('Learn Copilot, step by step.','Copilot を、一歩ずつ。','Copilot을 단계별로 배우세요.','循序渐进，掌握 Copilot。','循序漸進，掌握 Copilot。'),
 intro:t('Five stages take you from your first prompt to a certified, specialised Copilot practice. Pick your role to see where to focus; every step links to official Microsoft training.','最初のプロンプトから、認定と専門性を備えた Copilot 事業まで 5 つの段階で進みます。役割を選ぶと重点が分かります。各ステップは Microsoft 公式トレーニングにつながります。','첫 프롬프트부터 인증과 전문성을 갖춘 Copilot 비즈니스까지 5단계로 안내합니다. 역할을 선택하면 집중할 부분이 표시되며, 모든 단계는 Microsoft 공식 교육으로 연결됩니다.','从第一个提示到获得认证与专业化的 Copilot 业务，共五个阶段。选择你的角色即可查看重点；每一步都链接到 Microsoft 官方培训。','從第一個提示到取得認證與專業化的 Copilot 業務，共五個階段。選擇你的角色即可查看重點；每一步都連結到 Microsoft 官方培訓。'),
 role:t('I am a…','私の役割','내 역할','我的角色','我的角色'),
 all:t('Everyone','全員','전체','所有人','所有人'),
 seller:t('Seller','営業担当','영업 담당자','销售人员','銷售人員'),
 arch:t('Architect or admin','アーキテクト・管理者','아키텍트·관리자','架构师或管理员','架構師或管理員'),
 maker:t('Agent maker','エージェント開発者','에이전트 제작자','智能体开发人员','代理程式開發者'),
 lead:t('Practice lead','事業責任者','사업 책임자','业务负责人','業務負責人'),
 stage:t('Stage','ステージ','단계','阶段','階段'),
 outcome:t('You will be able to','到達目標','학습 후 할 수 있는 일','完成后你将能够','完成後你將能夠'),
 time:t('Time','所要時間','소요 시간','时长','時長'),
 recommended:t('Recommended for you','おすすめ','추천','为你推荐','為你推薦'),
 optional:t('Optional for your role','この役割では任意','이 역할에는 선택 사항','对你的角色可选','對你的角色可選'),
 beginner:t('Beginner','初級','초급','初级','初級'),
 intermediate:t('Intermediate','中級','중급','中级','中級'),
 checked:t('Durations, prices and exam languages checked on Microsoft Learn','所要時間、価格、試験言語は Microsoft Learn で確認済み','소요 시간, 가격, 시험 언어는 Microsoft Learn에서 확인함','时长、价格和考试语言已在 Microsoft Learn 核对','時長、價格和考試語言已在 Microsoft Learn 核對'),
 certNote:t('Certification exams are 45 minutes, proctored and listed at US$99 (price varies by country). Each is offered in Japanese, Korean, Simplified Chinese and Traditional Chinese. Confirm details on Microsoft Learn before booking.','認定試験は 45 分の監督付き試験で、価格は 99 米ドル（国により異なる）。日本語、韓国語、簡体字・繁体字中国語で受験できます。申し込み前に Microsoft Learn で確認してください。','인증 시험은 45분 감독형이며 가격은 미화 99달러(국가별 상이)입니다. 일본어, 한국어, 중국어 간체·번체로 응시할 수 있습니다. 예약 전 Microsoft Learn에서 확인하세요.','认证考试为 45 分钟监考考试，标价 99 美元（因国家/地区而异），提供日语、韩语、简体中文和繁体中文版本。预约前请在 Microsoft Learn 确认。','認證考試為 45 分鐘監考考試，標價 99 美元（依國家/地區而異），提供日文、韓文、簡體中文和繁體中文版本。預約前請在 Microsoft Learn 確認。'),
 homeTitle:t('Learn Copilot, step by step','Copilot を一歩ずつ学ぶ','Copilot 단계별 학습','循序渐进学习 Copilot','循序漸進學習 Copilot'),
 homeSub:t('A guided journey from first prompt to certified practice.','最初のプロンプトから認定取得までのガイド付きジャーニー。','첫 프롬프트부터 인증까지 안내하는 학습 여정입니다.','从第一个提示到获得认证的引导式旅程。','從第一個提示到取得認證的引導式旅程。'),
 start:t('Start the learning journey','学習を始める','학습 시작하기','开始学习之旅','開始學習旅程'),
 path:t('Learning path','ラーニング パス','학습 경로','学习路径','學習路徑'),
 workshop:t('Workshop','ワークショップ','워크숍','研讨会','工作坊'),
 lab:t('Hands-on lab','ハンズオン ラボ','실습 랩','动手实验','動手實驗'),
 guide:t('Guide','ガイド','가이드','指南','指南'),
 cert:t('Certification','認定資格','인증','认证','認證'),
 portal:t('Partner portal','パートナー ポータル','파트너 포털','合作伙伴门户','合作夥伴入口網站'),
 page:t('Hub guide','ハブのガイド','허브 가이드','平台指南','平台指南'),
};

export const learnStages:LearnStage[] = [
 {id:'discover',
  name:t('Discover','知る','이해하기','了解','了解'),
  goal:t('Understand generative AI, responsible AI and how Copilot works with your work data.','生成 AI と責任ある AI、Copilot が業務データとどう連携するかを理解します。','생성형 AI와 책임 있는 AI, Copilot이 업무 데이터와 작동하는 방식을 이해합니다.','了解生成式 AI、负责任的 AI，以及 Copilot 如何与工作数据协同。','了解生成式 AI、負責任的 AI，以及 Copilot 如何與工作資料協同。'),
  outcome:t('Explain what Copilot is, write a four-part prompt and talk about data protection with confidence.','Copilot を説明し、4 要素のプロンプトを書き、データ保護について自信を持って話せます。','Copilot을 설명하고 4요소 프롬프트를 작성하며 데이터 보호를 자신 있게 설명할 수 있습니다.','能够解释 Copilot、写出四要素提示，并自信地讨论数据保护。','能夠解釋 Copilot、寫出四要素提示，並自信地討論資料保護。'),
  time:t('About 3 hours','約 3 時間','약 3시간','约 3 小时','約 3 小時'),
  items:[
   {title:'Build foundational generative AI skills',url:'https://learn.microsoft.com/en-us/training/paths/explore-microsoft-365-copilot-business-chat/',kind:'path',duration:'2 hr 31 min',level:'beginner',roles:['seller','arch','maker','lead']},
   {title:'Microsoft Partner Skilling Hub',url:'https://www.skilling-hub.com/',kind:'portal',roles:['seller','arch','maker','lead'],note:t('Partner sessions, bootcamps and microskilling. Sign in with your partner account.','パートナー向けセッション、ブートキャンプ、マイクロスキリング。パートナー アカウントでサインイン。','파트너 세션, 부트캠프, 마이크로 학습. 파트너 계정으로 로그인하세요.','合作伙伴课程、训练营和微技能培训。请使用合作伙伴帐户登录。','合作夥伴課程、訓練營和微技能培訓。請使用合作夥伴帳戶登入。')},
  ]},
 {id:'use',
  name:t('Use','使う','활용하기','使用','使用'),
  goal:t('Become a confident everyday user across Word, Excel, PowerPoint, Teams, Outlook and Cowork.','Word、Excel、PowerPoint、Teams、Outlook、Cowork を日常的に使いこなします。','Word, Excel, PowerPoint, Teams, Outlook, Cowork를 일상적으로 능숙하게 사용합니다.','熟练地在 Word、Excel、PowerPoint、Teams、Outlook 和 Cowork 中日常使用。','熟練地在 Word、Excel、PowerPoint、Teams、Outlook 和 Cowork 中日常使用。'),
  outcome:t('Run a polished live demo of real work: a brief, a deck, a data insight and a multi-step Cowork task.','資料作成、プレゼン、データ分析、複数ステップの Cowork 作業を実演できます。','브리핑, 프레젠테이션, 데이터 인사이트, 다단계 Cowork 작업을 시연할 수 있습니다.','能够现场演示简报、演示文稿、数据洞察和多步骤 Cowork 任务。','能夠現場示範簡報、投影片、資料洞察和多步驟 Cowork 工作。'),
  time:t('About 5 hours','約 5 時間','약 5시간','约 5 小时','約 5 小時'),
  items:[
   {title:'Draft, analyze, and present with Microsoft Copilot (MS-4018)',url:'https://learn.microsoft.com/en-us/training/paths/draft-analyze-present-microsoft-365-copilot/',kind:'path',duration:'4 hr 14 min',level:'intermediate',roles:['seller','arch','lead']},
   {ref:'cowork-demo',kind:'lab',roles:['seller','lead','arch']},
   {ref:'page:nifty',kind:'page',roles:['seller','lead']},
  ]},
 {id:'build',
  name:t('Build','作る','만들기','构建','建置'),
  goal:t('Create, ground, test and publish agents, from Copilot Chat to Copilot Studio.','Copilot Chat から Copilot Studio まで、エージェントを作成・接続・テスト・公開します。','Copilot Chat부터 Copilot Studio까지 에이전트를 만들고 연결하고 테스트해 게시합니다.','从 Copilot Chat 到 Copilot Studio，创建、接入、测试并发布智能体。','從 Copilot Chat 到 Copilot Studio，建立、接入、測試並發布代理程式。'),
  outcome:t('Ship a governed agent grounded in approved knowledge, with tools, workflows and evaluations.','承認済みの情報に基づき、ツール、ワークフロー、評価を備えた管理されたエージェントを公開できます。','승인된 지식에 기반하고 도구, 워크플로, 평가를 갖춘 관리형 에이전트를 배포할 수 있습니다.','能够发布基于获准知识、具备工具、工作流和评估的受治理智能体。','能夠發布基於核准知識、具備工具、工作流程和評估的受治理代理程式。'),
  time:t('About 10 hours','約 10 時間','약 10시간','约 10 小时','約 10 小時'),
  items:[
   {title:'AI Success: Build AI agents with Microsoft Copilot',url:'https://learn.microsoft.com/en-us/training/paths/ai-success-build-ai-agents/',kind:'path',duration:'1 hr 27 min',level:'beginner',roles:['seller','arch','maker','lead']},
   {title:'Create agents with Microsoft Copilot Studio – Online Workshop',url:'https://learn.microsoft.com/en-us/training/paths/power-virtual-agents-workshop/',kind:'workshop',duration:'2 hr 51 min',level:'beginner',roles:['maker','arch'],note:t('Needs an environment with a licensed user.','ライセンスが割り当てられた環境が必要です。','라이선스 사용자가 있는 환경이 필요합니다.','需要具有许可用户的环境。','需要具有授權使用者的環境。')},
   {title:'Create agents with the Microsoft Copilot harness in Microsoft Copilot Studio',url:'https://learn.microsoft.com/en-us/training/paths/create-agents-github-copilot-harness-copilot-studio/',kind:'path',duration:'6 hr 8 min',level:'intermediate',roles:['maker','arch'],note:t('Needs a Copilot Studio environment and Copilot Credits.','Copilot Studio 環境と Copilot Credits が必要です。','Copilot Studio 환경과 Copilot Credits가 필요합니다.','需要 Copilot Studio 环境和 Copilot Credits。','需要 Copilot Studio 環境和 Copilot Credits。')},
   {ref:'labs',kind:'lab',roles:['maker','arch']},
  ]},
 {id:'deploy',
  name:t('Deploy','展開する','배포하기','部署','部署'),
  goal:t('Prepare a tenant, secure the data foundation and manage usage and cost.','テナントを準備し、データ基盤を保護し、利用状況とコストを管理します。','테넌트를 준비하고 데이터 기반을 보호하며 사용량과 비용을 관리합니다.','准备租户、保护数据基础并管理用量和成本。','準備租戶、保護資料基礎並管理用量和成本。'),
  outcome:t('Lead a readiness assessment and a governed rollout with clear cost controls.','準備状況の評価と、コスト管理を備えた展開を主導できます。','준비도 평가와 비용 통제가 명확한 관리형 배포를 이끌 수 있습니다.','能够主导就绪评估以及具备明确成本控制的受治理部署。','能夠主導整備評估以及具備明確成本控管的受治理部署。'),
  time:t('About 4 hours','約 4 時間','약 4시간','约 4 小时','約 4 小時'),
  items:[
   {ref:'readiness-module',kind:'path',roles:['arch']},
   {ref:'secure',kind:'guide',roles:['arch','lead']},
   {ref:'billing',kind:'guide',roles:['arch','lead','seller']},
   {ref:'success',kind:'guide',roles:['lead','arch']},
  ]},
 {id:'certify',
  name:t('Certify and specialise','認定と専門化','인증 및 전문화','认证与专业化','認證與專業化'),
  goal:t('Prove your skills with a Microsoft certification, then build towards the partner specialisation.','Microsoft 認定資格でスキルを証明し、パートナー専門性の取得を目指します。','Microsoft 인증으로 역량을 증명하고 파트너 전문화를 준비합니다.','通过 Microsoft 认证证明能力，并朝合作伙伴专业化迈进。','透過 Microsoft 認證證明能力，並朝合作夥伴專業化邁進。'),
  outcome:t('Hold a role-based credential and know the requirements for the Microsoft 365 Copilot specialisation.','役割に応じた認定資格を取得し、Microsoft 365 Copilot 専門性の要件を把握できます。','역할 기반 자격을 취득하고 Microsoft 365 Copilot 전문화 요건을 이해할 수 있습니다.','获得基于角色的认证，并了解 Microsoft 365 Copilot 专业化要求。','取得以角色為基礎的認證，並了解 Microsoft 365 Copilot 專業化要求。'),
  time:t('Exam: 45 minutes','試験：45 分','시험: 45분','考试：45 分钟','考試：45 分鐘'),
  items:[
   {title:'Microsoft Certified: AI Business Professional (AB-730)',url:'https://learn.microsoft.com/en-us/credentials/certifications/ai-business-professional/',kind:'cert',level:'beginner',roles:['seller','lead']},
   {title:'Microsoft 365 Certified: Copilot and Agent Administration Fundamentals (AB-900)',url:'https://learn.microsoft.com/en-us/credentials/certifications/copilot-and-agent-administration-fundamentals/',kind:'cert',level:'beginner',roles:['arch','maker']},
   {title:'Microsoft Certified: AI Transformation Leader (AB-731)',url:'https://learn.microsoft.com/en-us/credentials/certifications/ai-transformation-leader/',kind:'cert',level:'beginner',roles:['lead','seller']},
   {ref:'page:specialisation',kind:'page',roles:['lead','arch']},
  ]},
];
