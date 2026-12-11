import type { L } from './resources';

const t = (en:string, ja:string, ko:string, cn:string, tw:string):L => [en,ja,ko,cn,tw];

export const discoveryCards = {
 title:t('AI Discovery Cards','AI Discovery Cards','AI Discovery Cards','AI Discovery Cards','AI Discovery Cards'),
 intro:t('AI Discovery Cards help business and technical teams identify where AI could improve a real workflow. Use them in an early customer workshop, before choosing a product or defining a proof of concept.','AI Discovery Cards は、業務部門と技術部門が実際の業務フローで AI を活用できる箇所を見つけるためのツールです。製品や概念実証の範囲を決める前に、お客様との初期ワークショップで活用します。','AI Discovery Cards는 비즈니스팀과 기술팀이 실제 업무 흐름에서 AI로 개선할 부분을 찾도록 돕습니다. 제품을 선택하거나 개념 증명 범위를 정하기 전 초기 고객 워크숍에서 활용하세요.','AI Discovery Cards 帮助业务和技术团队在真实工作流程中找出可用 AI 改善的环节。可在选定产品或界定概念验证范围前，用于早期客户研讨会。','AI Discovery Cards 協助業務與技術團隊在實際工作流程中找出可用 AI 改善的環節。可在選定產品或界定概念驗證範圍前，用於早期客戶工作坊。'),
 workshop:t('Run a discovery workshop','ディスカバリー ワークショップの進め方','디스커버리 워크숍 진행 방법','开展探索研讨会','進行探索工作坊'),
 outputTitle:t('What to leave with','ワークショップの成果物','워크숍 결과물','研讨会产出','工作坊產出'),
 output:t('A short, prioritised list of use cases. For the first candidate, record the workflow owner, expected outcome, baseline measure, data and permissions to validate, and the agreed next action.','優先順位を付けたユースケース一覧を作成します。最優先の候補について、業務責任者、期待する成果、現状の指標、確認すべきデータと権限、合意した次の行動を記録します。','우선순위가 지정된 간단한 활용 사례 목록을 만듭니다. 첫 후보의 업무 책임자, 기대 성과, 기준 지표, 확인할 데이터와 권한, 합의한 다음 조치를 기록하세요.','形成按优先级排列的简短用例清单。为首选用例记录流程负责人、预期成果、基线指标、待核实的数据和权限，以及商定的下一步。','形成依優先順序排列的精簡使用案例清單。為首選案例記錄流程負責人、預期成果、基準指標、待核實的資料與權限，以及議定的下一步。'),
 examples:t('Public workshop examples','公開ワークショップ事例','공개 워크숍 사례','公开研讨会示例','公開工作坊範例'),
 next:t('Related resources','関連資料','관련 자료','相关资源','相關資源'),
};

export const discoverySteps:{title:L;body:L}[] = [
 {title:t('Start with the work','業務を起点にする','업무부터 살펴보기','从实际工作入手','從實際工作著手'),body:t('Bring the people who do the work, the process owner, and technical stakeholders. Map one workflow and identify the steps where time, quality or rework is a problem.','実務担当者、業務責任者、技術担当者を集めます。業務フローを一つ描き、時間、品質、手戻りに課題がある工程を特定します。','실무자, 프로세스 책임자, 기술 관계자가 함께 참여합니다. 업무 흐름 하나를 그리고 시간, 품질, 재작업에 문제가 있는 단계를 찾으세요.','邀请一线人员、流程负责人和技术相关方参与。梳理一个流程，找出时间、质量或返工方面的问题环节。','邀請第一線人員、流程負責人與技術相關人員參與。梳理一項流程，找出時間、品質或重工方面有問題的環節。')},
 {title:t('Match cards to the problem','課題に合うカードを選ぶ','문제에 맞는 카드 찾기','为问题匹配卡片','為問題配對卡片'),body:t('Use the cards to prompt ideas, not to prescribe a product. Discuss where search, prediction, content generation or automation might help, and describe what a better result would look like.','カードは製品を決めるためではなく、発想を広げるために使います。検索、予測、コンテンツ生成、自動化が役立つ場面を考え、改善後の成果を具体化します。','카드는 제품을 정하는 것이 아니라 아이디어를 찾는 도구입니다. 검색, 예측, 콘텐츠 생성, 자동화가 어디에 도움이 될지 논의하고 개선된 결과를 구체화하세요.','用卡片启发思考，而不是直接指定产品。讨论搜索、预测、内容生成或自动化能在哪些环节发挥作用，并描述改进后的成果。','用卡片啟發思考，而非直接指定產品。討論搜尋、預測、內容生成或自動化能在哪些環節發揮作用，並描述改善後的成果。')},
 {title:t('Prioritise and agree the next test','優先順位を付けて次の検証を決める','우선순위를 정하고 다음 검증에 합의하기','确定优先级和下一步测试','確立優先順序與下一步測試'),body:t('Compare business value with feasibility and readiness. Agree whether the next step is a readiness assessment, a demo with safe data, or a tightly scoped pilot.','業務価値と実現可能性、準備状況を比較します。次の段階を、準備状況の評価、安全なデータを使ったデモ、範囲を絞ったパイロットの中から決めます。','비즈니스 가치와 실행 가능성 및 준비도를 비교합니다. 다음 단계가 준비도 평가, 안전한 데이터로 진행하는 데모, 범위를 제한한 파일럿 중 무엇인지 합의하세요.','对比业务价值、可行性和就绪程度。商定下一步是就绪评估、使用安全数据的演示，还是范围明确的试点。','比較業務價值、可行性與整備程度。議定下一步是整備評估、使用安全資料的示範，還是範圍明確的試點。')},
];

export const discoveryExamples = [
 {name:'Softcat',source:'Microsoft Marketplace',lang:'en',url:'https://marketplace.microsoft.com/en-au/product/softcat.ai_discovery_cards'},
 {name:'Iver',source:'Microsoft Marketplace',lang:'en',url:'https://marketplace.microsoft.com/en-us/product/iversverigeab1605174902264.ai_discovery_ws'},
 {name:'ZEAL (株式会社ジール)',source:'ZEAL',lang:'ja',url:'https://www.zdh.co.jp/products-services/dxhrevelopment/ai-discovery-cards-workshop/'},
] as const;
