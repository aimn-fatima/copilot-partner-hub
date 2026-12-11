import type { L, Locale } from './resources';
const t=(en:string,ja:string,ko:string,cn:string,tw:string):L=>[en,ja,ko,cn,tw];
export const specialisation = {
 title:t('Microsoft 365 Copilot specialisation','Microsoft 365 Copilot Specialization','Microsoft 365 Copilot 전문 기술 역량','Microsoft 365 Copilot 专业化认证','Microsoft 365 Copilot 專精認證'),
 intro:t('Show customers that your practice can advise on Copilot, assess deployment readiness, drive adoption and extend solutions with agents.','Copilot のアドバイザリー、展開準備の評価、定着、エージェントによる拡張に関する貴社の専門性を示します。','Copilot 자문, 배포 준비도 평가, 도입 및 에이전트를 통한 확장 역량을 고객에게 보여줄 수 있습니다.','向客户展示您在 Copilot 咨询、部署就绪评估、采用推广及智能体扩展方面的能力。','向客戶展示您在 Copilot 顧問服務、部署整備評估、採用推廣及代理程式擴充方面的能力。'),
 how:t('How to earn it','取得方法','취득 방법','如何取得','如何取得'),
 benefits:t('Benefits','特典','혜택','权益','權益'),
 requirements:t('Read Microsoft’s programme requirements','Microsoft の公式プログラム要件を確認','Microsoft 공식 프로그램 요건 보기','查看 Microsoft 官方计划要求','查看 Microsoft 官方計畫要求'),
 benefitGuide:t('Review the current benefits guide','最新の特典ガイドを確認','최신 혜택 가이드 보기','查看最新权益指南','查看最新權益指南'),
 checked:t('Official sources checked','公式情報の確認日','공식 출처 확인일','官方来源核对日期','官方來源核對日期'),
 english:t('English summary of the published terms','公開条件の英語要約','공개 조건 영문 요약','已发布条款的英文摘要','已發布條款的英文摘要'),
}, earning = [
 ['Confirm your Solutions Partner designation','Hold an active AI Business Solutions designation through Business Applications or Modern Work, or an active Security designation.'],
 ['Check both performance thresholds','Microsoft lists 1,000 net growth in monthly active Copilot users and five net new Copilot customers, both over the trailing 12 months, through CPOR or CSP Tier 1 or 2. Check your organisation’s progress in Partner Center.'],
 ['Cover both skilling requirements','Have at least five people in the security and compliance skills group and at least five in the agent skills group. The current programme page lists SC-401 in the first group and AB-100 or AB-620 in the second. Use the live criteria to check whether any previously earned, retired Applied Skills still count.'],
 ['Apply and complete the audit','Apply when you’re eligible in Partner Center. Use Microsoft’s audit checklist to prepare Sales Ready and Project Ready evidence and pass the third-party audit. The award lasts one year and can be renewed if you meet the requirements at renewal.'],
] as const;
export const specialityBenefits=[
 ['Recognised Copilot expertise','Use the specialisation to show customers your validated Copilot advisory, secure deployment, adoption and agent capability.'],
 ['Four incremental Copilot Credit Capacity Packs','Microsoft’s current Benefits Guide lists four packs for the Copilot specialisation, incremental to the applicable specialisation benefits. Your partner admin should check the allocation and redemption terms in Partner Center’s Benefits workspace. This is not customer funding or an incentive payment.'],
] as const;
export const benefitsURL='https://learn.microsoft.com/en-us/partner-center/benefits/benefits-at-a-glance';
export const specialisationOverview='https://learn.microsoft.com/en-us/partner-center/membership/specializations';
export const requirementsURLs:Record<Locale,string>={
 en:'https://partner.microsoft.com/en-us/partnership/specialization/microsoft-copilot',ja:'https://partner.microsoft.com/ja-jp/partnership/specialization/microsoft-copilot',ko:'https://partner.microsoft.com/ko-kr/partnership/specialization/microsoft-copilot','zh-CN':'https://partner.microsoft.com/zh-cn/partnership/specialization/microsoft-copilot','zh-TW':'https://partner.microsoft.com/zh-tw/partnership/specialization/microsoft-copilot',
};
