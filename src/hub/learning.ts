import type { L } from './resources';

// Learning tracks. Editors update tracks and steps here without touching page layouts.
// Each track is an ordered sequence a person can follow: official learning paths -> practice -> exam.
// `ref` points to a catalogue entry or a hub page ('page:nifty', 'page:specialisation').
// External steps carry the exact Microsoft Learn destination. Where a learning path has no stable
// standalone address, the step links to the official course or certification page that lists it.
// Titles, durations, exam lengths, prices and exam languages were checked on Microsoft Learn on the date below.
const t = (en:string,ja:string,ko:string,cn:string,tw:string):L => [en,ja,ko,cn,tw];
export const learnChecked = '2026-12-15';
export type LearnRole = 'seller'|'lead'|'admin'|'maker'|'dev'|'arch';
export const learnRoles: LearnRole[] = ['seller','lead','admin','maker','dev','arch'];
export type LearnKind = 'path'|'course'|'exam'|'applied'|'lab'|'guide'|'cert'|'portal'|'page';
export type LearnItem = {ref?:string;title?:string;url?:string;kind:LearnKind;duration?:string;level?:'beginner'|'intermediate'|'advanced';roles:LearnRole[];note?:L};
export type LearnStage = {id:string;name:L;goal:L;outcome:L;time:L;items:LearnItem[]};

const ALL:LearnRole[] = ['seller','lead','admin','maker','dev','arch'];
const LEARN='https://learn.microsoft.com/en-us';
const course=(c:string)=>`${LEARN}/training/courses/${c}`;
const certURL=(c:string)=>`${LEARN}/credentials/certifications/${c}/`;
const inCourse=(code:string)=>t(`Part of course ${code}; open the course and start this learning path.`,`コース ${code} に含まれます。コースを開いてこのラーニング パスを始めます。`,`${code} 과정에 포함되어 있습니다. 과정을 열고 이 학습 경로를 시작하세요.`,`属于课程 ${code}，打开课程后开始此学习路径。`,`屬於課程 ${code}，開啟課程後開始此學習路徑。`);
const onCert=t('Listed under “Prepare for the exam” on the certification page.','認定資格ページの「試験の準備」に掲載されています。','인증 페이지의 “시험 준비” 섹션에 있습니다.','列于认证页面的“备考”部分。','列於認證頁面的「準備考試」部分。');
const asiaExam=(price:string)=>t(`${price} list price, varies by country. Offered in Japanese, Korean, Simplified and Traditional Chinese.`,`定価 ${price}（国により異なる）。日本語、韓国語、簡体字・繁体字中国語で受験可。`,`정가 ${price}(국가별 상이). 일본어, 한국어, 중국어 간체·번체로 응시 가능.`,`标价 ${price}（因国家/地区而异）。提供日语、韩语、简体及繁体中文版本。`,`標價 ${price}（依國家/地區而異）。提供日文、韓文、簡體及繁體中文版本。`);

export const learnCopy:Record<string,L> = {
 nav:t('Learn','学ぶ','학습','学习','學習'),
 kicker:t('Learning tracks','ラーニング トラック','학습 트랙','学习路线','學習路線'),
 title:t('Learn Copilot, step by step.','Copilot を、一歩ずつ。','Copilot을 단계별로 배우세요.','循序渐进，掌握 Copilot。','循序漸進，掌握 Copilot。'),
 intro:t('Six role-based tracks built from Microsoft’s official learning paths. Follow the steps in order: each track ends in a Microsoft certification or credential. Start with Copilot foundations, then choose your role.','Microsoft 公式ラーニング パスで構成した役割別の 6 トラック。順番に進めると、各トラックの最後に Microsoft 認定資格があります。まず Copilot の基礎から始め、次に役割を選びます。','Microsoft 공식 학습 경로로 구성한 역할별 6개 트랙입니다. 순서대로 진행하면 각 트랙이 Microsoft 인증으로 마무리됩니다. Copilot 기초부터 시작한 뒤 역할을 선택하세요.','六条按角色划分的路线，全部来自 Microsoft 官方学习路径。按顺序完成，每条路线都以 Microsoft 认证收尾。先学 Copilot 基础，再选择你的角色。','六條依角色劃分的路線，全部來自 Microsoft 官方學習路徑。依序完成，每條路線都以 Microsoft 認證收尾。先學 Copilot 基礎，再選擇你的角色。'),
 role:t('I am a…','私の役割','내 역할','我的角色','我的角色'),
 all:t('Everyone','全員','전체','所有人','所有人'),
 seller:t('Seller','営業担当','영업 담당자','销售人员','銷售人員'),
 lead:t('Practice lead','事業責任者','사업 책임자','业务负责人','業務負責人'),
 admin:t('IT admin','IT 管理者','IT 관리자','IT 管理员','IT 管理員'),
 maker:t('Agent maker','エージェント開発者','에이전트 제작자','智能体开发人员','代理程式開發者'),
 dev:t('Developer','開発者','개발자','开发人员','開發人員'),
 arch:t('Solution architect','ソリューション アーキテクト','솔루션 아키텍트','解决方案架构师','解決方案架構師'),
 stage:t('Track','トラック','트랙','路线','路線'),
 outcome:t('You will be able to','到達目標','학습 후 할 수 있는 일','完成后你将能够','完成後你將能夠'),
 time:t('Time','所要時間','소요 시간','时长','時長'),
 recommended:t('Recommended for you','おすすめ','추천','为你推荐','為你推薦'),
 optional:t('Optional for your role','この役割では任意','이 역할에는 선택 사항','对你的角色可选','對你的角色可選'),
 beginner:t('Beginner','初級','초급','初级','初級'),
 intermediate:t('Intermediate','中級','중급','中级','中級'),
 advanced:t('Advanced','上級','고급','高级','進階'),
 checked:t('Titles, durations, exam lengths, prices and exam languages checked on Microsoft Learn','タイトル、所要時間、試験時間、価格、試験言語は Microsoft Learn で確認済み','제목, 소요 시간, 시험 시간, 가격, 시험 언어는 Microsoft Learn에서 확인함','标题、时长、考试时间、价格和考试语言已在 Microsoft Learn 核对','標題、時長、考試時間、價格和考試語言已在 Microsoft Learn 核對'),
 certNote:t('Prices are Microsoft list prices in US dollars and vary by country. The English versions of AB-730, AB-731 and AB-100 change on 11 January 2027, and AB-620 by 18 December 2026; localised versions usually follow about eight weeks later. Check the study guide before booking.','価格は米ドル建ての定価で、国により異なります。AB-730、AB-731、AB-100 の英語版は 2027 年 1 月 11 日、AB-620 は 2026 年 12 月 18 日までに更新されます。各言語版は通常約 8 週間後に更新されます。申し込み前に学習ガイドを確認してください。','가격은 미화 정가이며 국가별로 다릅니다. AB-730, AB-731, AB-100 영어판은 2027년 1월 11일, AB-620은 2026년 12월 18일까지 변경됩니다. 현지화 버전은 보통 약 8주 후 업데이트됩니다. 예약 전 학습 가이드를 확인하세요.','价格为美元标价，因国家/地区而异。AB-730、AB-731 和 AB-100 英文版将于 2027 年 1 月 11 日更新，AB-620 将于 2026 年 12 月 18 日前更新；本地化版本通常约八周后跟进。预约前请查看学习指南。','價格為美元標價，依國家/地區而異。AB-730、AB-731 和 AB-100 英文版將於 2027 年 1 月 11 日更新，AB-620 將於 2026 年 12 月 18 日前更新；當地語系化版本通常約八週後跟進。預約前請查看學習指南。'),
 homeTitle:t('Learn Copilot, step by step','Copilot を一歩ずつ学ぶ','Copilot 단계별 학습','循序渐进学习 Copilot','循序漸進學習 Copilot'),
 homeSub:t('Role-based tracks from first prompt to Microsoft certification.','最初のプロンプトから Microsoft 認定資格までの役割別トラック。','첫 프롬프트부터 Microsoft 인증까지 이어지는 역할별 트랙입니다.','从第一个提示到 Microsoft 认证的角色路线。','從第一個提示到 Microsoft 認證的角色路線。'),
 start:t('See all learning tracks','すべてのトラックを見る','모든 학습 트랙 보기','查看全部学习路线','查看全部學習路線'),
 path:t('Learning path','ラーニング パス','학습 경로','学习路径','學習路徑'),
 course:t('Instructor-led course','講師主導コース','강사 주도 과정','讲师指导课程','講師指導課程'),
 exam:t('Certification exam','認定試験','인증 시험','认证考试','認證考試'),
 applied:t('Applied Skills','Applied Skills','Applied Skills','Applied Skills','Applied Skills'),
 workshop:t('Workshop','ワークショップ','워크숍','研讨会','工作坊'),
 lab:t('Hands-on practice','ハンズオン演習','실습','动手练习','動手練習'),
 guide:t('Before you start','開始前に','시작하기 전에','开始之前','開始之前'),
 cert:t('Certification','認定資格','인증','认证','認證'),
 portal:t('Partner portal','パートナー ポータル','파트너 포털','合作伙伴门户','合作夥伴入口網站'),
 page:t('Hub guide','ハブのガイド','허브 가이드','平台指南','平台指南'),
};

export const learnStages:LearnStage[] = [
 {id:'foundations',
  name:t('Copilot foundations','Copilot の基礎','Copilot 기초','Copilot 基础','Copilot 基礎'),
  goal:t('For everyone. Learn generative AI basics and use Copilot Chat, Cowork, agents and the Microsoft 365 apps in real work.','全員向け。生成 AI の基本を学び、Copilot Chat、Cowork、エージェント、Microsoft 365 アプリを実務で使います。','모두를 위한 트랙. 생성형 AI 기본을 배우고 Copilot Chat, Cowork, 에이전트, Microsoft 365 앱을 실무에 활용합니다.','适合所有人。学习生成式 AI 基础，并在实际工作中使用 Copilot Chat、Cowork、智能体和 Microsoft 365 应用。','適合所有人。學習生成式 AI 基礎，並在實際工作中使用 Copilot Chat、Cowork、代理程式和 Microsoft 365 應用程式。'),
  outcome:t('Write effective prompts, delegate multi-step tasks to Cowork, and pass AB-730 to become a Microsoft Certified AI Business Professional.','効果的なプロンプトを書き、複数ステップの作業を Cowork に任せ、AB-730 に合格して AI Business Professional 認定を取得できます。','효과적인 프롬프트를 작성하고 다단계 작업을 Cowork에 맡기며, AB-730에 합격해 AI Business Professional 인증을 받을 수 있습니다.','能够写出有效提示、将多步骤任务交给 Cowork，并通过 AB-730 获得 AI Business Professional 认证。','能夠寫出有效提示、將多步驟工作交給 Cowork，並通過 AB-730 取得 AI Business Professional 認證。'),
  time:t('About 6 hours + 45-minute exam','約 6 時間＋試験 45 分','약 6시간 + 시험 45분','约 6 小时 + 45 分钟考试','約 6 小時 + 45 分鐘考試'),
  items:[
   {title:'Build foundational generative AI skills',url:`${LEARN}/training/paths/explore-microsoft-365-copilot-business-chat/`,kind:'path',duration:'2 hr 31 min',level:'beginner',roles:ALL},
   {title:'Enhance business workflows with AI',url:course('ab-730t00'),kind:'path',duration:'3 hr 39 min',level:'beginner',roles:ALL,note:inCourse('AB-730T00')},
   {ref:'prompt-gallery',kind:'lab',roles:ALL,note:t('Rehearse five prompts from your own job before the exam.','試験前に自分の業務に合うプロンプトを 5 つ練習します。','시험 전에 자신의 업무에 맞는 프롬프트 5개를 연습하세요.','考试前用自己的工作练习五个提示。','考試前用自己的工作練習五個提示。')},
   {title:'Draft, analyze, and present with Microsoft Copilot (MS-4018)',url:`${LEARN}/training/paths/draft-analyze-present-microsoft-365-copilot/`,kind:'path',duration:'4 hr 14 min',level:'intermediate',roles:['seller','lead','arch'],note:t('Optional: more practice in Word, Excel and PowerPoint.','任意：Word、Excel、PowerPoint の追加演習。','선택: Word, Excel, PowerPoint 추가 연습.','可选：在 Word、Excel 和 PowerPoint 中进一步练习。','可選：在 Word、Excel 和 PowerPoint 中進一步練習。')},
   {title:'Exam AB-730: Microsoft Certified: AI Business Professional',url:certURL('ai-business-professional'),kind:'exam',duration:'45 min',level:'beginner',roles:ALL,note:asiaExam('US$99')},
  ]},
 {id:'leaders',
  name:t('Lead AI transformation','AI 変革をリードする','AI 혁신 주도하기','引领 AI 转型','引領 AI 轉型'),
  goal:t('For sellers and practice leads. Build the business case for Copilot and agents, and plan adoption with customers.','営業担当と事業責任者向け。Copilot とエージェントのビジネス ケースを作り、顧客と定着を計画します。','영업 담당자와 사업 책임자를 위한 트랙. Copilot과 에이전트의 비즈니스 사례를 만들고 고객과 도입을 계획합니다.','适合销售人员和业务负责人。为 Copilot 和智能体建立业务案例，并与客户规划采用。','適合銷售人員和業務負責人。為 Copilot 和代理程式建立業務案例，並與客戶規劃採用。'),
  outcome:t('Lead a value and adoption conversation without code, and pass AB-731 to become a Microsoft Certified AI Transformation Leader.','コードを使わずに価値と定着の対話を主導し、AB-731 に合格して AI Transformation Leader 認定を取得できます。','코드 없이 가치·도입 논의를 이끌고, AB-731에 합격해 AI Transformation Leader 인증을 받을 수 있습니다.','无需编程即可主导价值与采用对话，并通过 AB-731 获得 AI Transformation Leader 认证。','無需撰寫程式即可主導價值與採用對話，並通過 AB-731 取得 AI Transformation Leader 認證。'),
  time:t('About 5 hours + 45-minute exam','約 5 時間＋試験 45 分','약 5시간 + 시험 45분','约 5 小时 + 45 分钟考试','約 5 小時 + 45 分鐘考試'),
  items:[
   {title:'Explore the business value of generative AI solutions',url:course('ab-731t00'),kind:'path',duration:'1 hr 2 min',level:'beginner',roles:['seller','lead'],note:inCourse('AB-731T00')},
   {title:'Drive business value with AI solutions',url:course('ab-731t00'),kind:'path',duration:'1 hr 8 min',level:'beginner',roles:['seller','lead'],note:inCourse('AB-731T00')},
   {title:'Transform your business with AI',url:course('ab-731t00'),kind:'path',duration:'2 hr 34 min',level:'beginner',roles:['seller','lead'],note:inCourse('AB-731T00')},
   {ref:'page:nifty',kind:'page',roles:['seller','lead'],note:t('Practise: pick one scenario and rehearse the customer conversation.','演習：シナリオを 1 つ選び、顧客との対話を練習します。','실습: 시나리오 하나를 골라 고객 대화를 연습하세요.','练习：选择一个场景，排练客户对话。','練習：選擇一個情境，演練客戶對話。')},
   {title:'Exam AB-731: Microsoft Certified: AI Transformation Leader',url:certURL('ai-transformation-leader'),kind:'exam',duration:'45 min',level:'beginner',roles:['seller','lead'],note:asiaExam('US$99')},
   {title:'Microsoft Partner Skilling Hub',url:'https://www.skilling-hub.com/',kind:'portal',roles:['seller','lead'],note:t('Next: partner bootcamps and sales sessions. Sign in with your partner account.','次へ：パートナー向けブートキャンプと営業セッション。パートナー アカウントでサインイン。','다음: 파트너 부트캠프와 영업 세션. 파트너 계정으로 로그인하세요.','下一步：合作伙伴训练营和销售课程，请使用合作伙伴帐户登录。','下一步：合作夥伴訓練營和銷售課程，請使用合作夥伴帳戶登入。')},
  ]},
 {id:'admin',
  name:t('Administer Copilot and agents','Copilot とエージェントを管理する','Copilot과 에이전트 관리하기','管理 Copilot 和智能体','管理 Copilot 和代理程式'),
  goal:t('For IT admins and technical consultants. Prepare a tenant, protect data and govern Copilot, agents and Copilot Studio.','IT 管理者と技術コンサルタント向け。テナントを準備し、データを保護し、Copilot、エージェント、Copilot Studio を統制します。','IT 관리자와 기술 컨설턴트를 위한 트랙. 테넌트를 준비하고 데이터를 보호하며 Copilot, 에이전트, Copilot Studio를 관리합니다.','适合 IT 管理员和技术顾问。准备租户、保护数据，并治理 Copilot、智能体和 Copilot Studio。','適合 IT 管理員和技術顧問。準備租用戶、保護資料，並治理 Copilot、代理程式和 Copilot Studio。'),
  outcome:t('Pass AB-900 (fundamentals), then AB-650 to become a Microsoft 365 and AI Services Administrator Associate.','AB-900（基礎）に合格し、続いて AB-650 で Microsoft 365 and AI Services Administrator Associate を取得できます。','AB-900(기초)에 합격한 뒤 AB-650으로 Microsoft 365 and AI Services Administrator Associate를 취득할 수 있습니다.','先通过 AB-900（基础），再通过 AB-650 获得 Microsoft 365 and AI Services Administrator Associate。','先通過 AB-900（基礎），再通過 AB-650 取得 Microsoft 365 and AI Services Administrator Associate。'),
  time:t('About 7 hours to fundamentals; about 23 more to associate','基礎まで約 7 時間、アソシエイトまでさらに約 23 時間','기초까지 약 7시간, 어소시에이트까지 약 23시간 추가','基础约 7 小时；助理级另需约 23 小时','基礎約 7 小時；助理級另需約 23 小時'),
  items:[
   {title:'Explore Microsoft 365 administration',url:course('ab-900t00'),kind:'path',duration:'3 hr 26 min',level:'beginner',roles:['admin','arch'],note:inCourse('AB-900T00')},
   {title:'Explore Microsoft 365 Copilot and agent administration',url:course('ab-900t00'),kind:'path',duration:'3 hr 19 min',level:'beginner',roles:['admin','arch','maker'],note:inCourse('AB-900T00')},
   {title:'Exam AB-900: Microsoft 365 Certified: Copilot and Agent Administration Fundamentals',url:certURL('copilot-and-agent-administration-fundamentals'),kind:'exam',duration:'45 min',level:'beginner',roles:['admin','arch','maker'],note:asiaExam('US$99')},
   {title:'Configure and manage Microsoft 365 tenants and workloads',url:certURL('ai-services-administrator-associate'),kind:'path',duration:'6 hr 47 min',level:'intermediate',roles:['admin'],note:onCert},
   {title:'Govern and secure Microsoft 365 tenants and workloads',url:certURL('ai-services-administrator-associate'),kind:'path',duration:'7 hr 14 min',level:'intermediate',roles:['admin'],note:onCert},
   {title:'Manage and secure Microsoft 365 AI services',url:certURL('ai-services-administrator-associate'),kind:'path',duration:'8 hr 38 min',level:'intermediate',roles:['admin','arch'],note:onCert},
   {title:'Exam AB-650: Microsoft 365 Certified: Microsoft 365 and AI Services Administrator Associate',url:certURL('ai-services-administrator-associate'),kind:'exam',duration:'100 min',level:'intermediate',roles:['admin'],note:t('US$165 list price. Currently offered in English only; a practice assessment is not yet available.','定価 165 米ドル。現在は英語のみ。模擬試験はまだありません。','정가 미화 165달러. 현재 영어로만 제공되며 모의 평가는 아직 없습니다.','标价 165 美元。目前仅提供英文版，暂无练习评估。','標價 165 美元。目前僅提供英文版，尚無練習評量。')},
  ]},
 {id:'maker',
  name:t('Build agents in Copilot Studio','Copilot Studio でエージェントを作る','Copilot Studio에서 에이전트 만들기','在 Copilot Studio 中构建智能体','在 Copilot Studio 中建置代理程式'),
  goal:t('For agent makers and Power Platform consultants. Design, ground, test and publish agents, then integrate them with enterprise systems.','エージェント開発者と Power Platform コンサルタント向け。エージェントを設計・接続・テスト・公開し、企業システムと統合します。','에이전트 제작자와 Power Platform 컨설턴트를 위한 트랙. 에이전트를 설계·연결·테스트·게시하고 기업 시스템과 통합합니다.','适合智能体开发人员和 Power Platform 顾问。设计、接入、测试并发布智能体，再与企业系统集成。','適合代理程式開發者和 Power Platform 顧問。設計、接入、測試並發布代理程式，再與企業系統整合。'),
  outcome:t('Earn the Copilot Studio Applied Skills credential, then pass AB-620 to become a Microsoft Certified AI Agent Builder Associate.','Copilot Studio の Applied Skills を取得し、AB-620 に合格して AI Agent Builder Associate 認定を取得できます。','Copilot Studio Applied Skills를 취득한 뒤 AB-620에 합격해 AI Agent Builder Associate 인증을 받을 수 있습니다.','获得 Copilot Studio Applied Skills 凭证，再通过 AB-620 获得 AI Agent Builder Associate 认证。','取得 Copilot Studio Applied Skills 憑證，再通過 AB-620 取得 AI Agent Builder Associate 認證。'),
  time:t('About 8 hours to Applied Skills; about 14 more to associate','Applied Skills まで約 8 時間、アソシエイトまでさらに約 14 時間','Applied Skills까지 약 8시간, 어소시에이트까지 약 14시간 추가','Applied Skills 约 8 小时；助理级另需约 14 小时','Applied Skills 約 8 小時；助理級另需約 14 小時'),
  items:[
   {title:'AI Success: Build AI agents with Microsoft Copilot',url:`${LEARN}/training/paths/ai-success-build-ai-agents/`,kind:'path',duration:'1 hr 27 min',level:'beginner',roles:['maker','arch','seller','lead']},
   {title:'Create agents with the Microsoft Copilot harness in Microsoft Copilot Studio',url:`${LEARN}/training/paths/create-agents-github-copilot-harness-copilot-studio/`,kind:'path',duration:'6 hr 8 min',level:'intermediate',roles:['maker','arch'],note:t('Needs a Copilot Studio environment and Copilot Credits.','Copilot Studio 環境と Copilot Credits が必要です。','Copilot Studio 환경과 Copilot Credits가 필요합니다.','需要 Copilot Studio 环境和 Copilot Credits。','需要 Copilot Studio 環境和 Copilot Credits。')},
   {title:'Applied Skills: Build an agent in Microsoft Copilot Studio (APL-6006)',url:`${LEARN}/credentials/applied-skills/build-an-agent-in-microsoft-copilot-studio/`,kind:'applied',duration:'2 hr lab',level:'intermediate',roles:['maker','arch'],note:t('Hands-on lab assessment in English. Updated on 13 November 2026.','英語のハンズオン ラボ評価。2026 年 11 月 13 日に更新。','영어 실습 랩 평가. 2026년 11월 13일 업데이트.','英文动手实验评估，2026 年 11 月 13 日更新。','英文動手實驗評量，2026 年 11 月 13 日更新。')},
   {ref:'labs',kind:'lab',roles:['maker','arch'],note:t('Optional: govern your agent with Agent 365.','任意：Agent 365 でエージェントを統制します。','선택: Agent 365로 에이전트를 관리합니다.','可选：使用 Agent 365 治理智能体。','可選：使用 Agent 365 治理代理程式。')},
   {title:'Design and configure agents in Microsoft Copilot Studio',url:course('ab-620t00'),kind:'path',duration:'2 hr 49 min',level:'intermediate',roles:['maker'],note:inCourse('AB-620T00')},
   {title:'Automate business processes with workflows and agents in Microsoft Copilot Studio',url:course('ab-620t00'),kind:'path',duration:'2 hr 45 min',level:'intermediate',roles:['maker'],note:inCourse('AB-620T00')},
   {title:'Integrate agents with enterprise systems in Microsoft Copilot Studio',url:course('ab-620t00'),kind:'path',duration:'3 hr 24 min',level:'intermediate',roles:['maker','arch'],note:inCourse('AB-620T00')},
   {title:'Design and build connected agent solutions in Microsoft Copilot Studio',url:course('ab-620t00'),kind:'path',duration:'53 min',level:'intermediate',roles:['maker','arch'],note:inCourse('AB-620T00')},
   {title:'Evaluate, publish, and manage agents in Microsoft Copilot Studio',url:course('ab-620t00'),kind:'path',duration:'4 hr 1 min',level:'intermediate',roles:['maker'],note:inCourse('AB-620T00')},
   {title:'Exam AB-620: Microsoft Certified: AI Agent Builder Associate',url:`${LEARN}/credentials/certifications/resources/study-guides/ab-620`,kind:'exam',duration:'120 min',level:'intermediate',roles:['maker'],note:t('Being updated to the Microsoft Copilot harness by 18 December 2026; read the study guide first.','2026 年 12 月 18 日までに Microsoft Copilot ハーネスに合わせて更新されます。先に学習ガイドを確認してください。','2026년 12월 18일까지 Microsoft Copilot 하네스 기준으로 업데이트됩니다. 먼저 학습 가이드를 확인하세요.','将于 2026 年 12 月 18 日前更新为 Microsoft Copilot harness，请先阅读学习指南。','將於 2026 年 12 月 18 日前更新為 Microsoft Copilot harness，請先閱讀學習指南。')},
  ]},
 {id:'dev',
  name:t('Build agents on Microsoft Foundry','Microsoft Foundry でエージェントを作る','Microsoft Foundry에서 에이전트 만들기','在 Microsoft Foundry 上构建智能体','在 Microsoft Foundry 上建置代理程式'),
  goal:t('For professional developers. Build generative AI apps and agents in Python with Microsoft Foundry.','プロの開発者向け。Microsoft Foundry と Python で生成 AI アプリとエージェントを構築します。','전문 개발자를 위한 트랙. Microsoft Foundry와 Python으로 생성형 AI 앱과 에이전트를 구축합니다.','适合专业开发人员。使用 Microsoft Foundry 和 Python 构建生成式 AI 应用和智能体。','適合專業開發人員。使用 Microsoft Foundry 和 Python 建置生成式 AI 應用程式和代理程式。'),
  outcome:t('Ship a Foundry agent with tools and knowledge, and pass AI-103 to become a Microsoft Certified Azure AI Apps and Agents Developer Associate.','ツールと知識を備えた Foundry エージェントを構築し、AI-103 に合格して Azure AI Apps and Agents Developer Associate を取得できます。','도구와 지식을 갖춘 Foundry 에이전트를 만들고 AI-103에 합격해 Azure AI Apps and Agents Developer Associate를 취득할 수 있습니다.','构建具备工具和知识的 Foundry 智能体，并通过 AI-103 获得 Azure AI Apps and Agents Developer Associate。','建置具備工具和知識的 Foundry 代理程式，並通過 AI-103 取得 Azure AI Apps and Agents Developer Associate。'),
  time:t('About 30 hours + 100-minute exam','約 30 時間＋試験 100 分','약 30시간 + 시험 100분','约 30 小时 + 100 分钟考试','約 30 小時 + 100 分鐘考試'),
  items:[
   {title:'Develop generative AI apps in Azure',url:course('ai-103t00'),kind:'path',duration:'6 hr 52 min',level:'intermediate',roles:['dev','arch'],note:inCourse('AI-103T00')},
   {title:'Develop AI agents on Azure',url:course('ai-103t00'),kind:'path',duration:'10 hr 42 min',level:'intermediate',roles:['dev','arch'],note:inCourse('AI-103T00')},
   {title:'Develop natural language solutions in Azure',url:course('ai-103t00'),kind:'path',duration:'5 hr 46 min',level:'intermediate',roles:['dev'],note:inCourse('AI-103T00')},
   {title:'Extract insights from visual data on Azure',url:course('ai-103t00'),kind:'path',duration:'7 hr 6 min',level:'intermediate',roles:['dev'],note:inCourse('AI-103T00')},
   {title:'Exam AI-103: Microsoft Certified: Azure AI Apps and Agents Developer Associate',url:certURL('azure-ai-apps-and-agents-developer-associate'),kind:'exam',duration:'100 min',level:'intermediate',roles:['dev'],note:asiaExam('US$165')},
  ]},
 {id:'architect',
  name:t('Architect agentic AI solutions','エージェント型 AI ソリューションを設計する','에이전트형 AI 솔루션 설계하기','设计智能体 AI 解决方案','設計代理式 AI 解決方案'),
  goal:t('For senior solution architects. Plan, design and govern multi-agent solutions across Copilot Studio, Foundry, Power Platform and Dynamics 365.','上級ソリューション アーキテクト向け。Copilot Studio、Foundry、Power Platform、Dynamics 365 にまたがるマルチエージェントを計画・設計・統制します。','시니어 솔루션 아키텍트를 위한 트랙. Copilot Studio, Foundry, Power Platform, Dynamics 365 전반의 멀티 에이전트 솔루션을 계획·설계·관리합니다.','适合资深解决方案架构师。跨 Copilot Studio、Foundry、Power Platform 和 Dynamics 365 规划、设计并治理多智能体解决方案。','適合資深解決方案架構師。跨 Copilot Studio、Foundry、Power Platform 和 Dynamics 365 規劃、設計並治理多代理程式解決方案。'),
  outcome:t('Pass AB-100 to become a Microsoft Certified Agentic AI Business Solutions Architect Expert, and support your firm’s specialisation.','AB-100 に合格して Agentic AI Business Solutions Architect Expert を取得し、自社の専門性取得を支援できます。','AB-100에 합격해 Agentic AI Business Solutions Architect Expert를 취득하고 회사의 전문화를 지원할 수 있습니다.','通过 AB-100 获得 Agentic AI Business Solutions Architect Expert，并支持公司取得专业化认证。','通過 AB-100 取得 Agentic AI Business Solutions Architect Expert，並支援公司取得專業化認證。'),
  time:t('Expert level: associate prerequisite + 3-day course or 11 modules','エキスパート：アソシエイト前提＋3 日間コースまたは 11 モジュール','전문가: 어소시에이트 선수 조건 + 3일 과정 또는 11개 모듈','专家级：助理级先决条件 + 3 天课程或 11 个模块','專家級：助理級先決條件 + 3 天課程或 11 個模組'),
  items:[
   {title:'Prerequisite: hold one listed associate certification (for example AB-620, AI-103 or PL-400)',url:certURL('agentic-ai-business-solutions-architect'),kind:'guide',roles:['arch'],note:t('AB-100 counts only alongside an associate certification listed on the certification page.','AB-100 は、認定資格ページに記載のアソシエイト認定と組み合わせた場合のみ有効です。','AB-100은 인증 페이지에 나열된 어소시에이트 인증과 함께 있어야 인정됩니다.','AB-100 需配合认证页面列出的助理级认证才有效。','AB-100 需搭配認證頁面列出的助理級認證才有效。')},
   {title:'Architect AI solutions for business productivity',url:course('ab-100t00'),kind:'path',duration:'11 modules',level:'advanced',roles:['arch'],note:inCourse('AB-100T00')},
   {title:'Course AB-100T00: Architecting agentic AI business solutions',url:course('ab-100t00'),kind:'course',duration:'3 days',level:'advanced',roles:['arch'],note:t('Optional instructor-led course. Microsoft notes it builds architecture judgement and is not exam cramming.','任意の講師主導コース。試験対策ではなく設計力を養う内容です。','선택형 강사 주도 과정. 시험 대비가 아닌 설계 역량을 키우는 과정입니다.','可选讲师指导课程，侧重架构判断而非应试。','可選講師指導課程，著重架構判斷而非應試。')},
   {title:'Exam AB-100: Microsoft Certified: Agentic AI Business Solutions Architect Expert',url:certURL('agentic-ai-business-solutions-architect'),kind:'exam',level:'advanced',roles:['arch'],note:asiaExam('US$165')},
   {ref:'page:specialisation',kind:'page',roles:['arch','lead'],note:t('Next: map certified people to the Microsoft 365 Copilot specialisation requirements.','次へ：認定者を Microsoft 365 Copilot 専門性の要件に対応付けます。','다음: 인증 인력을 Microsoft 365 Copilot 전문화 요건에 연결하세요.','下一步：将已认证人员对应到 Microsoft 365 Copilot 专业化要求。','下一步：將已認證人員對應到 Microsoft 365 Copilot 專業化要求。')},
  ]},
 {id:'certify',
  name:t('All Copilot certifications','Copilot 関連の認定資格一覧','Copilot 관련 인증 한눈에 보기','Copilot 相关认证一览','Copilot 相關認證一覽'),
  goal:t('Every current Microsoft credential that covers Copilot, Copilot Studio and agents, from fundamentals to expert.','Copilot、Copilot Studio、エージェントを対象とする現行の Microsoft 資格を、基礎からエキスパートまで一覧にしました。','Copilot, Copilot Studio, 에이전트를 다루는 현행 Microsoft 자격을 기초부터 전문가까지 모았습니다.','涵盖 Copilot、Copilot Studio 和智能体的全部现行 Microsoft 认证，从基础到专家级。','涵蓋 Copilot、Copilot Studio 和代理程式的全部現行 Microsoft 認證，從基礎到專家級。'),
  outcome:t('Choose the right credential for each person in your practice and plan who takes which exam.','チームの各メンバーに合う資格を選び、誰がどの試験を受けるか計画できます。','팀원별로 맞는 자격을 고르고 누가 어떤 시험을 볼지 계획할 수 있습니다.','为团队每位成员选择合适的认证，并规划考试安排。','為團隊每位成員選擇合適的認證，並規劃考試安排。'),
  time:t('8 credentials','8 つの資格','8개 자격','8 项认证','8 項認證'),
  items:[
   {title:'AB-730 · AI Business Professional',url:certURL('ai-business-professional'),kind:'cert',duration:'45 min · US$99',level:'beginner',roles:ALL,note:t('Business users and sellers. Track 1.','ビジネス ユーザーと営業。トラック 1。','비즈니스 사용자와 영업. 트랙 1.','业务用户和销售。路线 1。','業務使用者和銷售。路線 1。')},
   {title:'AB-731 · AI Transformation Leader',url:certURL('ai-transformation-leader'),kind:'cert',duration:'45 min · US$99',level:'beginner',roles:['seller','lead'],note:t('Sellers, practice leads and executives. Track 2.','営業、事業責任者、経営層。トラック 2。','영업, 사업 책임자, 경영진. 트랙 2.','销售、业务负责人和高管。路线 2。','銷售、業務負責人和高階主管。路線 2。')},
   {title:'AB-900 · Copilot and Agent Administration Fundamentals',url:certURL('copilot-and-agent-administration-fundamentals'),kind:'cert',duration:'45 min · US$99',level:'beginner',roles:['admin','arch','maker'],note:t('New admins and technical presales. Track 3.','新任管理者と技術プリセールス。トラック 3。','신규 관리자와 기술 프리세일즈. 트랙 3.','新任管理员和技术售前。路线 3。','新任管理員和技術售前。路線 3。')},
   {title:'AB-650 · Microsoft 365 and AI Services Administrator Associate',url:certURL('ai-services-administrator-associate'),kind:'cert',duration:'100 min · US$165',level:'intermediate',roles:['admin'],note:t('Microsoft 365 and Copilot administrators. English only. Track 3.','Microsoft 365 と Copilot の管理者。英語のみ。トラック 3。','Microsoft 365 및 Copilot 관리자. 영어만 제공. 트랙 3.','Microsoft 365 和 Copilot 管理员。仅英文。路线 3。','Microsoft 365 和 Copilot 管理員。僅英文。路線 3。')},
   {title:'APL-6006 · Applied Skills: Build an agent in Microsoft Copilot Studio',url:`${LEARN}/credentials/applied-skills/build-an-agent-in-microsoft-copilot-studio/`,kind:'applied',duration:'2 hr lab',level:'intermediate',roles:['maker','arch'],note:t('Agent makers. English only. Track 4.','エージェント開発者。英語のみ。トラック 4。','에이전트 제작자. 영어만 제공. 트랙 4.','智能体开发人员。仅英文。路线 4。','代理程式開發者。僅英文。路線 4。')},
   {title:'AB-620 · AI Agent Builder Associate',url:`${LEARN}/credentials/certifications/resources/study-guides/ab-620`,kind:'cert',duration:'120 min',level:'intermediate',roles:['maker'],note:t('Advanced Copilot Studio builders and developers. Track 4.','上級の Copilot Studio 開発者。トラック 4。','고급 Copilot Studio 빌더와 개발자. 트랙 4.','高级 Copilot Studio 构建者和开发人员。路线 4。','進階 Copilot Studio 建置者和開發人員。路線 4。')},
   {title:'AI-103 · Azure AI Apps and Agents Developer Associate',url:certURL('azure-ai-apps-and-agents-developer-associate'),kind:'cert',duration:'100 min · US$165',level:'intermediate',roles:['dev'],note:t('Python developers on Microsoft Foundry. Track 5.','Microsoft Foundry の Python 開発者。トラック 5。','Microsoft Foundry Python 개발자. 트랙 5.','Microsoft Foundry 上的 Python 开发人员。路线 5。','Microsoft Foundry 上的 Python 開發人員。路線 5。')},
   {title:'AB-100 · Agentic AI Business Solutions Architect Expert',url:certURL('agentic-ai-business-solutions-architect'),kind:'cert',duration:'US$165',level:'advanced',roles:['arch'],note:t('Senior architects; requires an associate prerequisite. Track 6.','上級アーキテクト。アソシエイトの前提資格が必要。トラック 6。','시니어 아키텍트. 어소시에이트 선수 자격 필요. 트랙 6.','资深架构师；需助理级先决认证。路线 6。','資深架構師；需助理級先決認證。路線 6。')},
  ]},
];
