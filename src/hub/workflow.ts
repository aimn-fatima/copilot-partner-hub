import type { L } from './resources';

// Editorial workflow data. Editors change this file (and resources.ts / market-data.ts
// for catalogue entries) without touching page layouts in src/pages/.
const t = (en:string,ja:string,ko:string,cn:string,tw:string):L => [en,ja,ko,cn,tw];

export const flow:Record<string,L> = {
 browse:t('Browse the catalogue','カタログを見る','카탈로그 보기','浏览目录','瀏覽目錄'),
 seeNew:t('See what’s new','新着情報を見る','새 소식 보기','查看最新动态','查看最新動態'),
 startPlan:t('Start the 30/60/90-day plan','30/60/90 日プランを始める','30/60/90일 계획 시작','开始 30/60/90 天计划','開始 30/60/90 天計畫'),
 learn:t('Learn','学ぶ','학습','学习','學習'),
 download:t('Download','入手する','다운로드','下载','下載'),
 demonstrate:t('Demonstrate','実演する','시연','演示','示範'),
 package:t('Package','サービス化する','패키지화','打包方案','包裝方案'),
 sell:t('Sell','提案する','판매','销售','銷售'),
 claim:t('Claim, where eligible','申請する（対象の場合）','신청(대상인 경우)','申领（如符合资格）','申領（如符合資格）'),
 claimNote:t('Claim only for an engagement Partner Center shows as eligible, with consent and the required evidence. Funding is never assumed.','Partner Center で対象と表示され、同意と必要な証跡がそろった案件のみ申請します。資金支援を前提にしないでください。','Partner Center에서 대상으로 표시되고 동의와 필수 증빙이 있는 참여만 신청하세요. 지원금을 전제로 하지 마세요.','仅对 Partner Center 显示为符合资格、已获同意并具备所需证据的项目申领。切勿预设资助。','僅針對 Partner Center 顯示為符合資格、已取得同意並具備所需證明的專案申領。切勿預設資助。'),
 approvedChanges:t('Approved catalogue changes','承認済みのカタログ変更','승인된 카탈로그 변경','已批准的目录变更','已核准的目錄變更'),
 noApproved:t('No catalogue changes have been approved since the baseline edition.','初回版以降、承認されたカタログ変更はありません。','기준판 이후 승인된 카탈로그 변경이 없습니다.','自基线版本以来尚无获批的目录变更。','自基準版本以來尚無核准的目錄變更。'),
 reviewed:t('Last reviewed','最終レビュー日','최종 검토일','最近审阅','最近審閱'),
 weekWindow:t('Review window','レビュー期間','검토 기간','审阅期间','審閱期間'),
 releasedThisWeek:t('Released or updated this week','今週の新規公開・更新','이번 주 새로 공개되거나 업데이트됨','本周发布或更新','本週發布或更新'),
 releasedNote:t('Microsoft published or materially updated these resources during the review window.','レビュー期間中に Microsoft が公開または大幅に更新した資料です。','검토 기간 중 Microsoft가 공개했거나 크게 업데이트한 자료입니다.','Microsoft 在审阅期间发布或大幅更新的资源。','Microsoft 在審閱期間發布或大幅更新的資源。'),
 newToHub:t('New to the hub','ハブに新規追加','허브에 새로 추가됨','新加入平台','新加入平台'),
 newToHubNote:t('Published earlier, but added to the hub in this review.','以前に公開され、今回のレビューでハブに追加した資料です。','이전에 공개되었으며 이번 검토에서 허브에 추가한 자료입니다.','此前已发布，本次审阅新加入平台。','此前已發布，本次審閱新加入平台。'),
 earlierUpdates:t('Earlier Microsoft updates','以前の Microsoft の更新','이전 Microsoft 업데이트','此前的 Microsoft 更新','先前的 Microsoft 更新'),
 released:t('New release','新規公開','신규 공개','新发布','新發布'),
 updated:t('Updated','更新','업데이트','已更新','已更新'),
 replace:t('Replacement','差し替え','교체','替换','替換'),
 reviewLog:t('Review log','レビュー記録','검토 기록','审阅记录','審閱記錄'),
 sourceUpdates:t('Microsoft source updates','Microsoft 情報源の更新','Microsoft 출처 업데이트','Microsoft 来源更新','Microsoft 來源更新'),
 pending:t('Proposals awaiting editor approval','編集者の承認待ちの提案','편집자 승인 대기 중인 제안','待编辑批准的提案','待編輯核准的提案'),
 openReview:t('Open the weekly review','週次レビューを開く','주간 검토 열기','打开每周审阅','開啟每週審閱'),
 weekOf:t('Week ending','週の終了日','주 종료일','周结束日期','週結束日期'),
 add:t('Addition','追加','추가','新增','新增'),
 correct:t('Correction','修正','수정','更正','更正'),
 remove:t('Removal','削除','삭제','移除','移除'),
 evidence:t('Evidence','根拠','근거','证据','證據'),
 affects:t('Affects','対象','대상','影响','影響'),
 blocked:t('Blocked until a direct official link is verified','公式の直接リンクを確認するまで保留','공식 직접 링크 확인 전까지 보류','在核实官方直接链接前暂缓','在核實官方直接連結前暫緩'),
 approve:t('Approve','承認','승인','批准','核准'),
 reject:t('Reject','却下','반려','拒绝','拒絕'),
 undo:t('Undo decision','判断を取り消す','결정 취소','撤销决定','撤銷決定'),
 approved:t('Approved','承認済み','승인됨','已批准','已核准'),
 rejected:t('Rejected','却下','반려됨','已拒绝','已拒絕'),
 undecided:t('Awaiting decision','判断待ち','결정 대기','待决定','待決定'),
 exportDecisions:t('Download decisions (JSON)','判断結果をダウンロード (JSON)','결정 다운로드(JSON)','下载决定 (JSON)','下載決定 (JSON)'),
 notLive:t('Decisions here do not change the live catalogue. An editor applies approved items to the catalogue source, then the release is rebuilt and published separately.','ここでの判断はライブのカタログを変更しません。承認された項目は編集者がカタログのソースに反映し、別途ビルドと公開を行います。','여기서의 결정은 라이브 카탈로그를 바꾸지 않습니다. 승인 항목은 편집자가 카탈로그 소스에 반영한 뒤 별도로 빌드·게시합니다.','此处的决定不会更改线上目录。编辑需将获批项写入目录源，再另行构建和发布。','此處的決定不會變更線上目錄。編輯需將核准項目寫入目錄來源，再另行建置與發布。'),
 stored:t('Stored in this browser','このブラウザーに保存','이 브라우저에 저장됨','保存在此浏览器中','儲存在此瀏覽器中'),
 storedDetail:t('Decisions are not shared with other editors, not synced to other browsers or devices, are visible to anyone using this browser profile, and are removed if browser data is cleared.','判断結果は他の編集者と共有されず、他のブラウザーやデバイスにも同期されません。このブラウザー プロファイルの利用者は閲覧でき、ブラウザー データを消去すると削除されます。','결정은 다른 편집자와 공유되지 않고 다른 브라우저나 기기와 동기화되지 않으며, 이 브라우저 프로필 사용자가 볼 수 있고 브라우저 데이터를 지우면 삭제됩니다.','决定不会与其他编辑共享，也不会同步到其他浏览器或设备；使用此浏览器配置文件的任何人都可看到；清除浏览器数据后会被删除。','決定不會與其他編輯共用，也不會同步到其他瀏覽器或裝置；使用此瀏覽器設定檔的任何人都可看到；清除瀏覽器資料後會被刪除。'),
 saveFailed:t('Your latest decision couldn’t be saved in this browser. Keep this page open to avoid losing it.','最新の判断をこのブラウザーに保存できませんでした。失わないようにこのページを開いたままにしてください。','최근 결정을 이 브라우저에 저장하지 못했습니다. 잃지 않도록 이 페이지를 열어 두세요.','最新决定无法保存在此浏览器中。请保持此页面打开以免丢失。','最新決定無法儲存在此瀏覽器中。請保持此頁面開啟以免遺失。'),
 loadFailed:t('Saved decisions couldn’t be loaded. They have been left untouched; new decisions are kept in this page only.','保存済みの判断を読み込めませんでした。保存データは変更せず、新しい判断はこのページ内でのみ保持します。','저장된 결정을 불러오지 못했습니다. 기존 데이터는 그대로 두고 새 결정은 이 페이지에만 보관합니다.','无法加载已保存的决定。原数据保持不变，新决定仅保留在此页面中。','無法載入已儲存的決定。原資料保持不變，新決定僅保留在此頁面中。'),
 why:t('Why it matters','重要な理由','중요한 이유','为何重要','為何重要'),
 what:t('What it is','概要','개요','是什么','是什麼'),
 who:t('Who it’s for','対象者','대상','适用对象','適用對象'),
 languages:t('Languages of the original resource','原典の言語','원본 자료 언어','原始资源语言','原始資源語言'),
 needs:t('Prerequisites to check','確認すべき前提条件','확인할 전제 조건','需核对的前提条件','需核對的先決條件'),
 licensing:t('Licensing','ライセンス','라이선스','许可','授權'),
 setup:t('Setup and roles','設定と権限','설정 및 역할','设置与角色','設定與角色'),
 cost:t('Cost','費用','비용','成本','成本'),
 consumption:t('Consumption','消費','사용량','用量','用量'),
 funding:t('Funding eligibility','資金支援の対象','지원 자격','资助资格','資助資格'),
 partnerSignIn:t('Partner sign-in','パートナー サインイン','파트너 로그인','合作伙伴登录','合作夥伴登入'),
};

export type PlanAction = 'learn'|'download'|'demonstrate'|'package'|'sell'|'claim';
export const planActions:PlanAction[] = ['learn','download','demonstrate','package','sell','claim'];
// Each cell lists catalogue ids. An id that is not in the live catalogue is skipped on render.
export const planGrid:Record<PlanAction,[string[],string[],string[]]> = {
 learn:[['partner-gtm','labs','readiness-module'],['studio-guide','billing','learn-lang'],['page:specialisation','copilot-analytics','agent-kit']],
 download:[['success','page:nifty','spotlight'],['customer-pitch','smb-decks','secure-ai-deck'],['finops','exec-deck']],
 demonstrate:[['cowork-demo','mdx'],['access','studio-lang'],['monitor','copilot-admin-reports']],
 package:[['page:discovery','spotlight'],['secure','setup','spotlight'],['finops','fasttrack']],
 sell:[['activation'],['activation','commbank','stories'],['partner-nov']],
 claim:[[],['f-mci','funding'],['claims','funding']],
};

export type ProposalKind = 'add'|'correct'|'remove'|'replace';
// Seven-day review window in Sydney time (inclusive).
export const reviewWindow={start:'2026-12-08',end:'2026-12-15'};

// Dated changes observed in official sources this review cycle (facts, not catalogue edits).
export const sourceUpdates:{date:string;title:string;summary:string;url:string;kind?:'released'|'updated';ids?:string[]}[] = [
 {date:'2026-12-11',kind:'updated',title:'What’s new in Copilot Cowork',summary:'December entries: admin control of local browser actions, projects in Cowork and Chat, a reasoning-effort setting that now persists, and Accounting in Cowork generally available with new skills.',url:'https://learn.microsoft.com/en-us/copilot/cowork/whats-new',ids:['updates']},
 {date:'2026-12-11',kind:'released',title:'What it takes to get maximum ROI from AI agents',summary:'Customer panel and examples on scaling agents, with a 90-day action list. Some figures are projections, not measured results.',url:'https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what-it-takes-to-get-maximum-roi-from-ai-agents/4581453',ids:['agents-roi']},
 {date:'2026-12-11',kind:'released',title:'Bring your on-premises knowledge into Microsoft Copilot',summary:'On-premises connectors for file shares, Confluence, Jira Data Center and SQL or Oracle, carrying source permissions across.',url:'https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/no-system-left-behind-bring-your-on-premises-knowledge-into-microsoft-copilot/4579444',ids:['onprem-connectors']},
 {date:'2026-12-10',kind:'released',title:'December partner blog: turn Ignite innovation into customer opportunity',summary:'Links Ignite announcements to customer priorities, offers, FinOps for AI services and Customer Zero readiness.',url:'https://partner.microsoft.com/en-us/blog/article/copilot-blog-dec-2026',ids:['partner-dec']},
 {date:'2026-12-10',kind:'released',title:'Microsoft Copilot Connectors Update: November 2026',summary:'Connectors feed Work IQ; connector write actions are generally available in Copilot Chat and Cowork; new connectors are in preview.',url:'https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/microsoft-copilot-connectors-update-november-2026/4580344',ids:['connectors-nov']},
 {date:'2026-12-10',kind:'updated',title:'Usage-based billing and cost management for Copilot Credits',summary:'Microsoft Learn page updated on 10 December; no change note is shown. Recheck billing methods and spending-policy defaults before quoting them.',url:'https://learn.microsoft.com/en-us/copilot/plan/usage-based-billing-overview-copilot-credits',ids:['billing']},
 {date:'2026-12-09',kind:'updated',title:'Microsoft FastTrack tools and guides for Copilot and agents',summary:'The public FastTrack catalogue was updated, including the Agent 365 enablement checklist.',url:'https://microsoft.github.io/FastTrack/',ids:['fasttrack-tools']},
 {date:'2026-12-09',kind:'updated',title:'Microsoft Commerce Incentive Resources',summary:'The FY27 incentive collection was modified on 9 December. Read the current guide in Partner Center before planning funded work.',url:'https://partner.microsoft.com/en-gb/asset/collection/microsoft-commerce-incentive-resources',ids:['funding']},
 {date:'2026-12-08',kind:'released',title:'Secure and govern Microsoft Copilot and Cowork: Ignite 2026 updates',summary:'Agent 365 tool governance for Cowork, Purview DLP for Copilot grounding and prompts, and Copilot memory retention.',url:'https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/secure-and-govern-microsoft-copilot-and-cowork-ignite-2026-updates/4580096',ids:['secure-govern-ignite']},
 {date:'2026-12-08',kind:'released',title:'Microsoft Japan webinar: Copilot updates and Agent 365 (14 January 2027)',summary:'Free Japanese-language webinar organised by Microsoft Japan with PSC; listing published 8 December.',url:'https://www.cloud-for-all.com/smartwork/seminar/copilot-agent365',ids:['jp-msj-webinar']},
 {date:'2026-12-04',title:'Copilot Studio usage-based billing overview updated',summary:'Explains how Copilot Credits are measured across the Microsoft Copilot, Customer Conversation and standard harnesses.',url:'https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview'},
 {date:'2026-12-03',title:'Microsoft-commissioned GigaOm total-cost study',summary:'Partner Center notes the modelled findings are not a guarantee of savings for every customer; cite the methodology if used.',url:'https://learn.microsoft.com/en-us/partner-center/announcements/2026-november'},
 {date:'2026-11-25',title:'Copilot in 30 trial and E7 AI Activation Offer available through 31 March 2027',summary:'New Copilot in 30 trial SKU ID (CFQ7TTBZWGG1:0008) from 1 December 2026. Terms apply.',url:'https://learn.microsoft.com/en-us/partner-center/announcements/2026-november'},
];

// Approved, applied catalogue changes. Editors append here when they apply a proposal.
export const changelog:{date:string;kind:ProposalKind;title:string;ids:string[]}[] = [
 {date:'2026-12-15',kind:'add',title:'Added nine global resources: December partner blog, Copilot and Cowork governance updates, Connectors update, on-premises connectors, agent ROI, FastTrack tools, Agent 365 Ignite updates, Scenario Library and Prompt Gallery.',ids:['partner-dec','secure-govern-ignite','connectors-nov','onprem-connectors','agents-roi','fasttrack-tools','agent365-ignite','scenario-library','prompt-gallery']},
 {date:'2026-12-15',kind:'add',title:'Added regional resources for Australia, Japan, Greater China and Malaysia.',ids:['anz-getai','jp-jbs','jp-nttdata','jp-nikkei','jp-msj-webinar','gc-studio-stories','my-wti']},
 {date:'2026-12-15',kind:'correct',title:'Added the Sydney stop (2 February 2027) to the Frontier Tour for Partners and listed it under Australia & New Zealand.',ids:['in-tour']},
 {date:'2026-12-15',kind:'correct',title:'Added official local-language versions: Japanese Copilot Credits billing guide and Korean LTM story.',ids:['billing','in-ltm']},
 {date:'2026-12-15',kind:'correct',title:'Updated source dates and caveats: Cowork release notes, Copilot Credits billing overview, incentive collection, Success Kit split, leaders’ deck, MCI overview, Copilot in 30 blog and Copilot Studio model availability.',ids:['updates','billing','funding','success','exec-deck','f-mci','activation','cn-models']},
 {date:'2026-12-15',kind:'replace',title:'Replaced the undated “control local browser actions” note with the 11 December Cowork release-notes update in What’s New.',ids:['updates']},
];

// Why each Top 20 resource matters (English editorial; shown with lang="en").
export const why:Record<string,string> = {
 success:'Gives the customer’s sponsor, IT and adoption leads one agreed plan, so a pilot starts with owners and measures rather than licences alone.',
 funding:'FY27 incentive terms are programme-, partner- and transaction-specific; quoting from the current collection avoids promising funding the customer cannot receive.',
 nifty:'Starting from a named, outcome-based workflow keeps a Cowork demo grounded in work the customer recognises.',
 billing:'Cowork and other services are billed in Copilot Credits on top of licences, so the cost conversation has to happen before the pilot, not after the first invoice.',
 spotlight:'Collects the partner-ready conversation guides, CSP usage-based billing playbook and offer templates in one official place.',
 secure:'Oversharing found after rollout is a trust problem; fixing permissions first is what lets a customer widen the pilot.',
 setup:'Without spending policies, limits and alerts, one heavy user can consume a team’s credits and stall the pilot.',
 'cowork-demo':'A rehearsed, source-backed walkthrough shows delegated work end to end and gives you a fallback if the live tenant misbehaves.',
 monitor:'Forecasts built from measured consumption by policy and service are defensible; per-prompt guesses are not.',
 'studio-guide':'A bounded MVP with lifecycle and support workstreams prevents an agent demo from turning into an unsupported production system.',
 claims:'Payment depends on the right evidence submitted inside the claim window; knowing the workflow up front protects the engagement margin.',
 activation:'A structured 30-day motion turns trial interest into measured usage and a conversion conversation.',
 access:'Promising a live Cowork demo to users who lack access or a spending policy is a common, avoidable failure.',
 foundry:'Model routing, caching and batch choices change Azure AI cost materially; comparing them on the real workload keeps the estimate honest.',
 finops:'A shared FinOps vocabulary lets you sell cost and value advisory as a repeatable service rather than one-off spreadsheets.',
 commbank:'A large Australian bank linking skilling and champions to adoption is credible local proof for regulated customers.',
 updates:'Features change monthly; checking the release record stops a demo or proposal from promising something not yet available.',
 'agent-kit':'Testing and monitoring tools give makers evidence of agent quality before customers rely on it.',
 'partner-gtm':'Aligns your practice and sellers to the FY27 solution plays Microsoft is investing in.',
 'learn-lang':'Prompt-language support and market availability are separate checks; mixing them up is a frequent cause of failed demos in Asia.',
};

export type Need = 'licensing'|'setup'|'cost'|'consumption'|'funding'|'partnerSignIn';
export const needs:Record<string,Need[]> = {
 success:['licensing','setup'],funding:['funding','partnerSignIn'],nifty:['partnerSignIn','licensing','consumption'],billing:['licensing','cost','consumption'],spotlight:['partnerSignIn','cost'],secure:['licensing','setup'],setup:['setup','cost','consumption'],'cowork-demo':['licensing','consumption'],monitor:['setup','consumption'],'studio-guide':['licensing','setup','consumption'],claims:['funding','partnerSignIn'],activation:['licensing','funding'],access:['licensing','setup','consumption'],foundry:['cost','consumption','setup'],finops:['cost'],'agent-kit':['setup','licensing'],'partner-gtm':['partnerSignIn'],'f-mci':['funding','partnerSignIn'],mdx:['partnerSignIn','licensing'],'customer-pitch':['partnerSignIn'],'smb-decks':['partnerSignIn'],'secure-ai-deck':['partnerSignIn'],hubs:['cost','setup'],fasttrack:['licensing'],'copilot-analytics':['licensing','setup'],labs:['licensing','consumption'],mcp:['setup','licensing'],
};
