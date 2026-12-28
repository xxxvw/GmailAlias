"use strict";

const GMAIL_DOMAINS = new Set(["gmail.com", "googlemail.com"]);
const DEFAULT_TAGS = [
  { label: "购物", value: "shopping" },
  { label: "金融", value: "finance" },
  { label: "旅游", value: "travel" },
  { label: "新闻", value: "newsletters" },
  { label: "安全提醒", value: "security" },
  { label: "促销活动", value: "promo" },
  { label: "求职投递", value: "jobs" },
  { label: "学习成长", value: "learning" },
  { label: "家庭", value: "family" },
  { label: "项目协作", value: "projects" },
  { label: "客服工单", value: "support" },
  { label: "功能测试", value: "testing" }
];

const TOOL_COPY = {
  normalize: {
    title: "邮箱规范化检测器",
    description: "检查 Gmail 点号、加号标签和 googlemail.com 是否会归并到同一个地址。",
    helper: "可输入多条邮箱，支持换行、逗号或空格分隔。所有检测都在浏览器本地完成。",
    resultTitle: "检测结果",
    resultHelper: "重复组表示这些地址会被 Gmail 视作同一个收件箱；可复制规范化后的地址。",
    countUnit: "条记录",
    kicker: "Email · Cleaning"
  },
  alias: {
    title: "Gmail别名生成器",
    description: "结合加号、点号与标签，批量生成可过滤、可追踪的地址。",
    helper: "综合模式会生成基础地址、点号样例和带标签的加号别名。",
    resultTitle: "邮箱别名列表",
    resultHelper: "点击任意卡片复制单条别名；综合模式适合快速建立完整别名体系。",
    countUnit: "个别名",
    kicker: "Email · Aliases"
  },
  plus: {
    title: "Gmail加号别名生成器",
    description: "专注 Gmail 加号标签规则，快速生成可追踪的带标签别名。",
    helper: "仅支持 @gmail.com 和 @googlemail.com，标签会自动标准化为英文、数字和连字符。",
    resultTitle: "邮箱别名列表",
    resultHelper: "加号标签适合 Gmail 过滤器、来源追踪、账单分类和测试流程。",
    countUnit: "个别名",
    kicker: "Email · Plus Tags"
  },
  dot: {
    title: "Gmail点号别名生成器",
    description: "基于 Gmail 忽略用户名点号的规则，批量生成点号邮箱别名。",
    helper: "点号别名不使用 +tag；用户名较长时会智能采样到 10000 条以内。",
    resultTitle: "邮箱别名列表",
    resultHelper: "点号别名适合不接受加号标签的注册、过滤和来源追踪场景。",
    countUnit: "个别名",
    kicker: "Email · Dot Alias"
  }
};

const SUPPORTED_LOCALES = ["en", "zh-CN", "zh-TW", "ja", "ko", "de", "fr", "it", "ru"];
const I18N = {};

Object.assign(I18N, {
  ja: {
    "邮箱别名工具列表 | Email Variations": "メールバリエーションツール一覧 | Email Variations",
    "使用 Gmail 点号和加号规则创建别名，用于整理 newsletter、通知邮件、来源追踪和受控测试流程。": "Gmail のドットとプラスルールでエイリアスを作成し、ニュースレター、通知、流入元追跡、管理されたテストに活用できます。",
    "邮箱规范化检测、Gmail 综合别名、加号别名和点号别名生成工具。": "メール正規化、Gmail 総合エイリアス、プラスエイリアス、ドットトリック生成ツール。",
    "Email Variations 首页": "Email Variations ホーム",
    "主导航": "メインナビゲーション",
    "快速搜索邮箱别名工具...": "メールバリエーションツールを検索...",
    "快速搜索": "クイック検索",
    "切换语言": "言語を切り替え",
    "语言": "言語",
    "选择语言": "言語を選択",
    "切换主题": "テーマを切り替え",
    "切换到浅色模式": "ライトモードに切り替え",
    "切换到深色模式": "ダークモードに切り替え",
    "查看 GitHub 源码": "GitHub でソースを見る",
    "面包屑": "パンくず",
    "首页": "ホーム",
    "工具": "ツール",
    "工具站": "ツールサイト",
    "博客": "ブログ",
    "隐私摘要": "プライバシー概要",
    "邮箱别名工具列表": "メールバリエーションツール一覧",
    "本地运行 · 无数据上传": "ローカル実行 · アップロードなし",
    "生成、检测、复制和导出都在浏览器里完成。UI 采用工具导航站风格，但品牌与内容仍是 Email Variations。": "生成、確認、コピー、エクスポートはすべてブラウザ内で完結します。UI はツールサイト風ですが、ブランドと内容は Email Variations のままです。",
    "选择一个场景，下面的工具面板会切换到对应模式。": "用途を選ぶと、下のツールパネルが対応モードに切り替わります。",
    "邮箱规范化检测器 | Gmail 去重与邮箱清洗工具": "メール正規化チェッカー | Gmail 重複排除とクリーンアップ",
    "检查 Gmail、googlemail.com、点号别名和加号标签是否会规范化为同一个地址，适合注册去重、CRM 清洗、客服核对和测试数据排查。": "Gmail、googlemail.com、ドット違い、プラスタグが同じアドレスに正規化されるか確認します。登録重複排除、CRM クリーンアップ、サポート確認、テストデータ調査に便利です。",
    "邮箱规范化": "メール正規化",
    "Gmail 去重": "Gmail 重複排除",
    "CRM 清洗": "CRM クリーンアップ",
    "立即使用": "今すぐ使う",
    "Gmail别名生成器 | EmailVariations.com": "Gmail エイリアス生成器 | EmailVariations.com",
    "Gmail别名生成器结合加号、点号与标签，批量生成可过滤、可追踪的地址，适合邮件整理、来源追踪和测试流程。": "Gmail エイリアス生成器は、プラス、ドット、ラベルを組み合わせて、フィルタ可能で追跡しやすいアドレスを一括生成します。",
    "综合别名": "総合エイリアス",
    "点号 + 加号": "ドット + プラス",
    "Gmail加号别名生成器 | EmailVariations.com": "Gmail プラスエイリアス生成器 | EmailVariations.com",
    "结合 Gmail 加号与点号规则，批量生成带标签的邮箱别名，用于过滤、追踪和注册管理。": "Gmail のプラスとドットルールを使って、フィルタ、追跡、登録管理向けのラベル付きエイリアスを一括生成します。",
    "加号标签": "プラスタグ",
    "来源追踪": "流入元追跡",
    "Gmail点号别名生成器 | EmailVariations.com": "Gmail ドットエイリアス生成器 | EmailVariations.com",
    "一键生成 Gmail 点号邮箱别名，便于注册、过滤、追踪来源，提升邮箱管理效率，保护隐私。": "Gmail のドット付きアドレスを一括生成し、登録、フィルタ、流入元追跡、メール管理、プライバシー保護に役立てます。",
    "点号别名": "ドットバリエーション",
    "隐私保护": "プライバシー",
    "规范化检测": "正規化チェック",
    "邮箱别名工具": "メールバリエーションツール",
    "工具类型": "ツール種類",
    "邮箱规范化检测器": "メール正規化チェッカー",
    "检查 Gmail 点号、加号标签和 googlemail.com 是否会归并到同一个地址。": "Gmail のドット、プラスタグ、googlemail.com が同じアドレスにまとめられるか確認します。",
    "可输入多条邮箱，支持换行、逗号或空格分隔。所有检测都在浏览器本地完成。": "複数のメールを改行、カンマ、空白で区切って入力できます。すべての確認はブラウザ内で行われます。",
    "检测结果": "チェック結果",
    "重复组表示这些地址会被 Gmail 视作同一个收件箱；可复制规范化后的地址。": "重複グループは、Gmail が同じ受信箱として扱うアドレスです。正規化済みアドレスをコピーできます。",
    "条记录": "件",
    "Gmail别名生成器": "Gmail エイリアス生成器",
    "结合加号、点号与标签，批量生成可过滤、可追踪的地址。": "プラス、ドット、ラベルを組み合わせて、フィルタ可能で追跡しやすいアドレスを一括生成します。",
    "综合模式会生成基础地址、点号样例和带标签的加号别名。": "総合モードでは、基本アドレス、ドット例、ラベル付きプラスエイリアスを生成します。",
    "点击任意卡片复制单条别名；综合模式适合快速建立完整别名体系。": "任意のカードをクリックすると 1 件コピーできます。総合モードはエイリアス体系を素早く作るのに向いています。",
    "个别名": "個のエイリアス",
    "Gmail加号别名生成器": "Gmail プラスエイリアス生成器",
    "专注 Gmail 加号标签规则，快速生成可追踪的带标签别名。": "Gmail のプラスタグに特化し、追跡しやすいラベル付きエイリアスを素早く生成します。",
    "仅支持 @gmail.com 和 @googlemail.com，标签会自动标准化为英文、数字和连字符。": "@gmail.com と @googlemail.com のみ対応。タグは英数字とハイフンに自動正規化されます。",
    "加号别名": "プラスエイリアス",
    "加号标签适合 Gmail 过滤器、来源追踪、账单分类和测试流程。": "プラスタグは Gmail フィルタ、流入元追跡、請求分類、テストフローに便利です。",
    "Gmail点号别名生成器": "Gmail ドットエイリアス生成器",
    "基于 Gmail 忽略用户名点号的规则，批量生成点号邮箱别名。": "Gmail がユーザー名のドットを無視するルールに基づき、ドット付きアドレスを一括生成します。",
    "点号别名不使用 +tag；用户名较长时会智能采样到 10000 条以内。": "ドットバリエーションは +tag を使いません。長いユーザー名では 10,000 件以内にスマートサンプリングします。",
    "点号别名适合不接受加号标签的注册、过滤和来源追踪场景。": "ドットバリエーションは、プラスタグを受け付けない登録、フィルタ、追跡に適しています。",
    "条别名": "件のバリエーション",
    "邮箱列表": "メール一覧",
    "每行一个邮箱，或用逗号分隔\nalex.jordan@gmail.com\nalexjordan+promo@gmail.com\nalex.jordan@googlemail.com": "1 行に 1 件、またはカンマ区切り\nalex.jordan@gmail.com\nalexjordan+promo@gmail.com\nalex.jordan@googlemail.com",
    "检测邮箱": "メールを確認",
    "填入示例": "サンプルを入力",
    "例如：alex.jordan@gmail.com": "例: alex.jordan@gmail.com",
    "Gmail 地址": "Gmail アドレス",
    "清空邮箱地址": "メールアドレスをクリア",
    "生成别名": "エイリアス生成",
    "生成中...": "生成中...",
    "自定义标签": "カスタムタグ",
    "可选标签，用逗号分隔": "任意タグ、カンマ区切り",
    "我们会自动标准化标签（字母、数字、连字符），并与默认标签合并。": "タグは英数字とハイフンに自動正規化され、既定タグと結合されます。",
    "常用标签建议": "よく使うタグ",
    "点击标签可快速加入命名列表。": "タグをクリックするとカスタムリストに追加できます。",
    "支持 @gmail.com 与 @googlemail.com，检测和生成都在浏览器本地完成。": "@gmail.com と @googlemail.com に対応。確認と生成はブラウザ内で完結します。",
    "0 条记录": "0 件",
    "复制全部": "すべてコピー",
    "下载 CSV": "CSV をダウンロード",
    "工具信息": "ツール情報",
    "导出": "エクスポート",
    "默认标签": "既定タグ",
    "隐私": "プライバシー",
    "本地": "ローカル",
    "分类": "カテゴリ",
    "去重": "重複排除",
    "使用建议": "使い方のヒント",
    "先用规范化检测器确认重复地址，再用综合别名或加号/点号工具生成可追踪地址。关键注册流程上线前，建议实际测试一次。": "まず正規化チェッカーで重複を確認し、次に総合、プラス、ドットツールで追跡可能なアドレスを生成します。重要な登録フローでは本番前に一度テストしてください。",
    "邮箱别名工具把 Gmail 的点号忽略、加号标签和大小写不敏感规则整理成可直接使用的工作流。你可以检测地址是否重复，也可以生成多组别名，用于邮件分类、来源追踪、活动标记和测试流程。": "メールバリエーションツールは、Gmail のドット無視、プラスタグ、大文字小文字を区別しないルールを実用的なワークフローに整理します。重複確認や、メール分類、流入元追跡、キャンペーン識別、テスト用のエイリアス生成に使えます。",
    "这些工具分别解决什么问题": "各ツールでできること",
    "：把不同写法归并成标准地址，适合注册去重、CRM 清洗和客服核对。": "：異なる表記を標準アドレスにまとめ、登録重複排除、CRM クリーンアップ、サポート確認に使えます。",
    "：组合基础地址、点号别名和加号标签，适合快速建立一套别名体系。": "：基本アドレス、ドットバリエーション、プラスタグを組み合わせ、エイリアス体系を素早く構築できます。",
    "：围绕标签生成地址，适合 newsletter、账单、安全提醒和活动来源追踪。": "：ニュースレター、請求、安全通知、キャンペーン追跡向けにタグベースのアドレスを生成します。",
    "：生成不含 +tag 的点号别名，适合遇到第三方屏蔽加号标签的场景。": "：+tag なしのドットバリエーションを生成し、プラスタグをブロックするサービスに向いています。",
    "隐私与导出": "プライバシーとエクスポート",
    "所有检测和生成都在浏览器本地完成，不会上传邮箱地址或生成结果。结果可以单条复制、批量复制或下载 CSV，方便保存到 Gmail、CRM、营销工具或团队 Wiki。": "すべての確認と生成はブラウザ内で行われ、メールアドレスや結果はアップロードされません。結果は個別コピー、一括コピー、CSV ダウンロードができます。",
    "© 2025 emailvariations.com. All Rights Reserved.": "© 2025 emailvariations.com. All rights reserved.",
    "隐私政策": "プライバシーポリシー",
    "服务条款": "利用規約",
    "页脚": "フッター",
    "购物": "ショッピング",
    "金融": "金融",
    "旅游": "旅行",
    "新闻": "ニュースレター",
    "安全提醒": "セキュリティ通知",
    "促销活动": "プロモーション",
    "求职投递": "求人応募",
    "学习成长": "学習",
    "家庭": "家族",
    "项目协作": "プロジェクト",
    "客服工单": "サポート",
    "功能测试": "テスト",
    "添加 {value}": "{value} を追加",
    "已添加标签": "タグを追加しました",
    "已把「{label}」加入自定义标签。": "「{label}」をカスタムタグに追加しました。",
    "已定位到当前工具输入框。": "現在のツール入力欄にフォーカスしました。",
    "请输入邮箱列表": "メール一覧を入力してください",
    "每行一个邮箱，或用逗号分隔。": "1 行に 1 件、またはカンマで区切ってください。",
    "检测完成": "確認完了",
    "已检测 {count} 条邮箱。": "{count} 件のメールを確認しました。",
    "请输入 Gmail 地址": "Gmail アドレスを入力してください",
    "例如 alex.jordan@gmail.com。": "例: alex.jordan@gmail.com。",
    "生成完成": "生成完了",
    "已生成 {count} {unit}。": "{count} {unit}を生成しました。",
    "邮箱格式不正确": "メール形式が正しくありません",
    "请填写完整邮箱地址，例如 alex.jordan@gmail.com。": "alex.jordan@gmail.com のような完全なメールアドレスを入力してください。",
    "仅支持 Gmail": "Gmail のみ対応",
    "请使用 @gmail.com 或 @googlemail.com 地址。": "@gmail.com または @googlemail.com のアドレスを使用してください。",
    "用户名包含不支持的字符": "ユーザー名に未対応の文字があります",
    "Gmail 用户名部分请使用字母、数字、点号和可选的加号标签。": "Gmail ユーザー名には英数字、ドット、任意のプラスタグを使用してください。",
    "用户名过长": "ユーザー名が長すぎます",
    "Gmail 用户名主体通常不超过 30 个字符。": "Gmail ユーザー名本体は通常 30 文字以内です。",
    "格式无效": "形式無効",
    "域名小写": "ドメインを小文字化",
    "其他邮箱": "その他のメール",
    "无 Gmail 规则": "Gmail ルールなし",
    "用户名小写": "ユーザー名を小文字化",
    "googlemail 转 gmail": "googlemail を gmail に変換",
    "移除加号标签": "プラスタグを削除",
    "移除点号": "ドットを削除",
    "已是标准地址": "標準アドレス",
    "重复组 {number}": "重複グループ {number}",
    "当前结果已智能采样到 10000 条以内。": "結果は 10,000 件以内にスマートサンプリングされています。",
    "无效地址": "無効なアドレス",
    "已复制": "コピー済み",
    "点击复制": "クリックでコピー",
    "基础": "基本",
    "加号": "プラス",
    "点号": "ドット",
    "规范化": "正規化",
    "复制成功": "コピーしました",
    "单条结果已复制到剪贴板。": "1 件の結果をクリップボードにコピーしました。",
    "复制失败": "コピー失敗",
    "浏览器阻止了剪贴板访问，请手动选择复制。": "ブラウザがクリップボードアクセスをブロックしました。手動で選択してコピーしてください。",
    "没有可复制的数据": "コピーするデータがありません",
    "请先生成或检测。": "先に生成または確認してください。",
    "批量复制成功": "すべてコピーしました",
    "已复制 {count} 条。": "{count} 件をコピーしました。",
    "批量复制失败": "一括コピー失敗",
    "浏览器阻止了剪贴板访问。": "ブラウザがクリップボードアクセスをブロックしました。",
    "没有可导出的数据": "エクスポートするデータがありません",
    "下载完成": "ダウンロード準備完了",
    "CSV 文件已生成。": "CSV ファイルを生成しました。",
    "语言已选择": "言語を選択しました",
    "序号": "番号",
    "原始邮箱": "元のメール",
    "提供商": "プロバイダー",
    "规范化邮箱": "正規化メール",
    "规则": "ルール",
    "分组": "グループ",
    "邮箱": "メール",
    "类型": "種類",
    "标签": "タグ"
  },
  ko: {
    "邮箱别名工具列表 | Email Variations": "이메일 변형 도구 목록 | Email Variations",
    "使用 Gmail 点号和加号规则创建别名，用于整理 newsletter、通知邮件、来源追踪和受控测试流程。": "Gmail 점과 플러스 규칙으로 별칭을 만들어 뉴스레터, 알림, 출처 추적, 테스트 흐름을 정리하세요.",
    "邮箱规范化检测、Gmail 综合别名、加号别名和点号别名生成工具。": "이메일 정규화, Gmail 통합 별칭, 플러스 별칭, 점 변형 생성 도구.",
    "Email Variations 首页": "Email Variations 홈",
    "主导航": "기본 내비게이션",
    "快速搜索邮箱别名工具...": "이메일 변형 도구 검색...",
    "快速搜索": "빠른 검색",
    "切换语言": "언어 변경",
    "语言": "언어",
    "选择语言": "언어 선택",
    "切换主题": "테마 변경",
    "切换到浅色模式": "라이트 모드로 전환",
    "切换到深色模式": "다크 모드로 전환",
    "查看 GitHub 源码": "GitHub에서 소스 보기",
    "面包屑": "이동 경로",
    "首页": "홈",
    "工具": "도구",
    "工具站": "도구 사이트",
    "博客": "블로그",
    "隐私摘要": "개인정보 요약",
    "邮箱别名工具列表": "이메일 변형 도구 목록",
    "本地运行 · 无数据上传": "로컬 실행 · 업로드 없음",
    "生成、检测、复制和导出都在浏览器里完成。UI 采用工具导航站风格，但品牌与内容仍是 Email Variations。": "생성, 검사, 복사, 내보내기는 모두 브라우저에서 처리됩니다. UI는 도구 사이트 스타일을 따르지만 브랜드와 내용은 Email Variations입니다.",
    "选择一个场景，下面的工具面板会切换到对应模式。": "상황을 선택하면 아래 도구 패널이 해당 모드로 전환됩니다.",
    "邮箱规范化检测器 | Gmail 去重与邮箱清洗工具": "이메일 정규화 검사기 | Gmail 중복 제거 및 정리 도구",
    "检查 Gmail、googlemail.com、点号别名和加号标签是否会规范化为同一个地址，适合注册去重、CRM 清洗、客服核对和测试数据排查。": "Gmail, googlemail.com, 점 변형, 플러스 태그가 같은 주소로 정규화되는지 확인합니다. 가입 중복 제거, CRM 정리, 고객지원 확인, 테스트 데이터 점검에 적합합니다.",
    "邮箱规范化": "이메일 정규화",
    "Gmail 去重": "Gmail 중복 제거",
    "CRM 清洗": "CRM 정리",
    "立即使用": "바로 사용",
    "Gmail别名生成器 | EmailVariations.com": "Gmail 별칭 생성기 | EmailVariations.com",
    "Gmail别名生成器结合加号、点号与标签，批量生成可过滤、可追踪的地址，适合邮件整理、来源追踪和测试流程。": "Gmail 별칭 생성기는 플러스, 점, 라벨을 조합해 필터링과 추적이 쉬운 주소를 대량 생성합니다.",
    "综合别名": "통합 별칭",
    "点号 + 加号": "점 + 플러스",
    "Gmail加号别名生成器 | EmailVariations.com": "Gmail 플러스 별칭 생성기 | EmailVariations.com",
    "结合 Gmail 加号与点号规则，批量生成带标签的邮箱别名，用于过滤、追踪和注册管理。": "Gmail 플러스와 점 규칙을 결합해 필터링, 추적, 가입 관리를 위한 라벨 별칭을 생성합니다.",
    "加号标签": "플러스 태그",
    "来源追踪": "출처 추적",
    "Gmail点号别名生成器 | EmailVariations.com": "Gmail 점 별칭 생성기 | EmailVariations.com",
    "一键生成 Gmail 点号邮箱别名，便于注册、过滤、追踪来源，提升邮箱管理效率，保护隐私。": "Gmail 점 변형을 생성해 가입, 필터링, 출처 추적, 메일 관리와 개인정보 보호에 활용하세요.",
    "点号别名": "점 변형",
    "隐私保护": "개인정보 보호",
    "规范化检测": "정규화 검사",
    "邮箱别名工具": "이메일 변형 도구",
    "工具类型": "도구 유형",
    "邮箱规范化检测器": "이메일 정규화 검사기",
    "检查 Gmail 点号、加号标签和 googlemail.com 是否会归并到同一个地址。": "Gmail 점, 플러스 태그, googlemail.com이 같은 주소로 합쳐지는지 확인합니다.",
    "可输入多条邮箱，支持换行、逗号或空格分隔。所有检测都在浏览器本地完成。": "여러 이메일을 줄바꿈, 쉼표 또는 공백으로 구분해 입력할 수 있습니다. 모든 검사는 브라우저에서 로컬로 실행됩니다.",
    "检测结果": "검사 결과",
    "重复组表示这些地址会被 Gmail 视作同一个收件箱；可复制规范化后的地址。": "중복 그룹은 Gmail이 같은 받은편지함으로 보는 주소입니다. 정규화된 주소를 복사할 수 있습니다.",
    "条记录": "개 기록",
    "Gmail别名生成器": "Gmail 별칭 생성기",
    "结合加号、点号与标签，批量生成可过滤、可追踪的地址。": "플러스, 점, 라벨을 결합해 필터링과 추적이 쉬운 주소를 대량 생성합니다.",
    "综合模式会生成基础地址、点号样例和带标签的加号别名。": "통합 모드는 기본 주소, 점 예시, 라벨이 있는 플러스 별칭을 생성합니다.",
    "点击任意卡片复制单条别名；综合模式适合快速建立完整别名体系。": "카드를 클릭하면 별칭 하나를 복사합니다. 통합 모드는 별칭 체계를 빠르게 만들 때 좋습니다.",
    "个别名": "개 별칭",
    "Gmail加号别名生成器": "Gmail 플러스 별칭 생성기",
    "专注 Gmail 加号标签规则，快速生成可追踪的带标签别名。": "Gmail 플러스 태그 규칙에 집중해 추적 가능한 라벨 별칭을 빠르게 생성합니다.",
    "仅支持 @gmail.com 和 @googlemail.com，标签会自动标准化为英文、数字和连字符。": "@gmail.com 및 @googlemail.com만 지원합니다. 태그는 영문, 숫자, 하이픈으로 정규화됩니다.",
    "加号别名": "플러스 별칭",
    "加号标签适合 Gmail 过滤器、来源追踪、账单分类和测试流程。": "플러스 태그는 Gmail 필터, 출처 추적, 청구 분류, 테스트 흐름에 적합합니다.",
    "Gmail点号别名生成器": "Gmail 점 별칭 생성기",
    "基于 Gmail 忽略用户名点号的规则，批量生成点号邮箱别名。": "Gmail이 사용자 이름의 점을 무시하는 규칙을 기반으로 점 변형 주소를 생성합니다.",
    "点号别名不使用 +tag；用户名较长时会智能采样到 10000 条以内。": "점 변형은 +tag를 사용하지 않습니다. 사용자 이름이 길면 10,000개 이내로 샘플링합니다.",
    "点号别名适合不接受加号标签的注册、过滤和来源追踪场景。": "점 변형은 플러스 태그를 허용하지 않는 가입, 필터, 추적 상황에 적합합니다.",
    "条别名": "개 변형",
    "邮箱列表": "이메일 목록",
    "每行一个邮箱，或用逗号分隔\nalex.jordan@gmail.com\nalexjordan+promo@gmail.com\nalex.jordan@googlemail.com": "한 줄에 하나씩 또는 쉼표로 구분\nalex.jordan@gmail.com\nalexjordan+promo@gmail.com\nalex.jordan@googlemail.com",
    "检测邮箱": "이메일 검사",
    "填入示例": "예시 입력",
    "例如：alex.jordan@gmail.com": "예: alex.jordan@gmail.com",
    "Gmail 地址": "Gmail 주소",
    "清空邮箱地址": "이메일 주소 지우기",
    "生成别名": "별칭 생성",
    "生成中...": "생성 중...",
    "自定义标签": "사용자 태그",
    "可选标签，用逗号分隔": "선택 태그, 쉼표로 구분",
    "我们会自动标准化标签（字母、数字、连字符），并与默认标签合并。": "태그는 영문, 숫자, 하이픈으로 자동 정규화되어 기본 태그와 병합됩니다.",
    "常用标签建议": "추천 태그",
    "点击标签可快速加入命名列表。": "태그를 클릭하면 사용자 목록에 추가됩니다.",
    "支持 @gmail.com 与 @googlemail.com，检测和生成都在浏览器本地完成。": "@gmail.com 및 @googlemail.com을 지원하며 검사와 생성은 브라우저에서 로컬로 처리됩니다.",
    "0 条记录": "0개 기록",
    "复制全部": "전체 복사",
    "下载 CSV": "CSV 다운로드",
    "工具信息": "도구 정보",
    "导出": "내보내기",
    "默认标签": "기본 태그",
    "隐私": "개인정보",
    "本地": "로컬",
    "分类": "분류",
    "去重": "중복 제거",
    "使用建议": "사용 팁",
    "购物": "쇼핑",
    "金融": "금융",
    "旅游": "여행",
    "新闻": "뉴스레터",
    "安全提醒": "보안 알림",
    "促销活动": "프로모션",
    "求职投递": "구직",
    "学习成长": "학습",
    "家庭": "가족",
    "项目协作": "프로젝트",
    "客服工单": "지원 티켓",
    "功能测试": "테스트",
    "添加 {value}": "{value} 추가",
    "已添加标签": "태그 추가됨",
    "已把「{label}」加入自定义标签。": "사용자 태그에 “{label}”을 추가했습니다.",
    "请输入邮箱列表": "이메일 목록을 입력하세요",
    "检测完成": "검사 완료",
    "已检测 {count} 条邮箱。": "{count}개 이메일을 검사했습니다.",
    "请输入 Gmail 地址": "Gmail 주소를 입력하세요",
    "生成完成": "생성 완료",
    "已生成 {count} {unit}。": "{count} {unit} 생성했습니다.",
    "格式无效": "형식 오류",
    "其他邮箱": "기타 이메일",
    "无 Gmail 规则": "Gmail 규칙 없음",
    "重复组 {number}": "중복 그룹 {number}",
    "无效地址": "잘못된 주소",
    "已复制": "복사됨",
    "点击复制": "클릭하여 복사",
    "基础": "기본",
    "加号": "플러스",
    "点号": "점",
    "规范化": "정규화",
    "复制成功": "복사됨",
    "复制失败": "복사 실패",
    "没有可复制的数据": "복사할 데이터 없음",
    "请先生成或检测。": "먼저 생성하거나 검사하세요.",
    "批量复制成功": "전체 복사됨",
    "已复制 {count} 条。": "{count}개를 복사했습니다.",
    "没有可导出的数据": "내보낼 데이터 없음",
    "下载完成": "다운로드 준비됨",
    "CSV 文件已生成。": "CSV 파일이 생성되었습니다.",
    "语言已选择": "언어 선택됨",
    "序号": "번호",
    "原始邮箱": "원본",
    "提供商": "제공자",
    "规范化邮箱": "정규화 주소",
    "规则": "규칙",
    "分组": "그룹",
    "邮箱": "이메일",
    "类型": "유형",
    "标签": "태그"
  }
});

Object.assign(I18N, {
  de: {
    "邮箱别名工具列表 | Email Variations": "E-Mail-Variations-Tools | Email Variations",
    "使用 Gmail 点号和加号规则创建别名，用于整理 newsletter、通知邮件、来源追踪和受控测试流程。": "Erstelle Aliase mit Gmail-Punkt- und Plus-Regeln für Newsletter, Benachrichtigungen, Quellen-Tracking und kontrollierte Tests.",
    "邮箱规范化检测、Gmail 综合别名、加号别名和点号别名生成工具。": "Tools für E-Mail-Normalisierung, Gmail-Aliase, Plus-Aliase und Punktvarianten.",
    "Email Variations 首页": "Email Variations Startseite",
    "主导航": "Hauptnavigation",
    "快速搜索邮箱别名工具...": "E-Mail-Variations-Tools suchen...",
    "快速搜索": "Schnellsuche",
    "切换语言": "Sprache wechseln",
    "语言": "Sprache",
    "选择语言": "Sprache auswählen",
    "切换主题": "Design wechseln",
    "切换到浅色模式": "Zum hellen Modus wechseln",
    "切换到深色模式": "Zum dunklen Modus wechseln",
    "查看 GitHub 源码": "Quellcode auf GitHub ansehen",
    "面包屑": "Breadcrumb",
    "首页": "Start",
    "工具": "Tools",
    "工具站": "Tool-Site",
    "博客": "Blog",
    "隐私摘要": "Datenschutzübersicht",
    "邮箱别名工具列表": "E-Mail-Variations-Tools",
    "本地运行 · 无数据上传": "Lokal ausgeführt · Keine Uploads",
    "生成、检测、复制和导出都在浏览器里完成。UI 采用工具导航站风格，但品牌与内容仍是 Email Variations。": "Generieren, prüfen, kopieren und exportieren läuft vollständig im Browser. Die UI folgt deinem Tool-Site-Stil, Marke und Inhalt bleiben Email Variations.",
    "选择一个场景，下面的工具面板会切换到对应模式。": "Wähle ein Szenario, dann wechselt das Tool-Panel unten in den passenden Modus.",
    "邮箱规范化检测器 | Gmail 去重与邮箱清洗工具": "E-Mail-Normalisierungsprüfer | Gmail-Dedupe und Bereinigung",
    "检查 Gmail、googlemail.com、点号别名和加号标签是否会规范化为同一个地址，适合注册去重、CRM 清洗、客服核对和测试数据排查。": "Prüfe, ob Gmail, googlemail.com, Punktvarianten und Plus-Tags auf dieselbe Adresse normalisiert werden. Nützlich für Signup-Dedupe, CRM-Bereinigung, Support-Prüfung und Testdaten.",
    "邮箱规范化": "E-Mail-Normalisierung",
    "Gmail 去重": "Gmail-Dedupe",
    "CRM 清洗": "CRM-Bereinigung",
    "立即使用": "Jetzt nutzen",
    "Gmail别名生成器 | EmailVariations.com": "Gmail-Alias-Generator | EmailVariations.com",
    "Gmail别名生成器结合加号、点号与标签，批量生成可过滤、可追踪的地址，适合邮件整理、来源追踪和测试流程。": "Der Gmail-Alias-Generator kombiniert Plus, Punkte und Labels, um filterbare und nachverfolgbare Adressen in großen Mengen zu erstellen.",
    "综合别名": "Kombinierte Aliase",
    "点号 + 加号": "Punkte + Plus",
    "Gmail加号别名生成器 | EmailVariations.com": "Gmail-Plus-Alias-Generator | EmailVariations.com",
    "结合 Gmail 加号与点号规则，批量生成带标签的邮箱别名，用于过滤、追踪和注册管理。": "Erstelle markierte Gmail-Aliase mit Plus- und Punktregeln für Filter, Tracking und Signup-Verwaltung.",
    "加号标签": "Plus-Tags",
    "来源追踪": "Quellen-Tracking",
    "Gmail点号别名生成器 | EmailVariations.com": "Gmail-Punktalias-Generator | EmailVariations.com",
    "一键生成 Gmail 点号邮箱别名，便于注册、过滤、追踪来源，提升邮箱管理效率，保护隐私。": "Generiere Gmail-Punktvarianten für Signups, Filter, Quellen-Tracking, bessere Postfachverwaltung und Datenschutz.",
    "点号别名": "Punktvarianten",
    "隐私保护": "Datenschutz",
    "规范化检测": "Normalisierung",
    "邮箱别名工具": "E-Mail-Variations-Tools",
    "工具类型": "Tool-Typ",
    "邮箱规范化检测器": "E-Mail-Normalisierungsprüfer",
    "检查 Gmail 点号、加号标签和 googlemail.com 是否会归并到同一个地址。": "Prüfe, ob Gmail-Punkte, Plus-Tags und googlemail.com zu derselben Adresse zusammenfallen.",
    "可输入多条邮箱，支持换行、逗号或空格分隔。所有检测都在浏览器本地完成。": "Gib mehrere E-Mails ein, getrennt durch Zeilen, Kommas oder Leerzeichen. Alles läuft lokal im Browser.",
    "检测结果": "Prüfergebnisse",
    "重复组表示这些地址会被 Gmail 视作同一个收件箱；可复制规范化后的地址。": "Doppelte Gruppen bedeuten, dass Gmail diese Adressen als dasselbe Postfach behandelt. Die normalisierte Adresse kann kopiert werden.",
    "条记录": "Einträge",
    "Gmail别名生成器": "Gmail-Alias-Generator",
    "结合加号、点号与标签，批量生成可过滤、可追踪的地址。": "Kombiniere Plus, Punkte und Labels, um filterbare und nachverfolgbare Adressen zu erzeugen.",
    "综合模式会生成基础地址、点号样例和带标签的加号别名。": "Der kombinierte Modus erzeugt Basisadressen, Punktbeispiele und Plus-Aliase mit Labels.",
    "点击任意卡片复制单条别名；综合模式适合快速建立完整别名体系。": "Klicke eine Karte, um einen Alias zu kopieren. Der kombinierte Modus baut schnell ein Alias-System auf.",
    "个别名": "Aliase",
    "Gmail加号别名生成器": "Gmail-Plus-Alias-Generator",
    "专注 Gmail 加号标签规则，快速生成可追踪的带标签别名。": "Fokussiert auf Gmail-Plus-Tags, um schnell nachverfolgbare Alias-Adressen zu erstellen.",
    "仅支持 @gmail.com 和 @googlemail.com，标签会自动标准化为英文、数字和连字符。": "Unterstützt nur @gmail.com und @googlemail.com. Tags werden auf Buchstaben, Zahlen und Bindestriche normalisiert.",
    "加号别名": "Plus-Aliase",
    "加号标签适合 Gmail 过滤器、来源追踪、账单分类和测试流程。": "Plus-Tags eignen sich für Gmail-Filter, Quellen-Tracking, Rechnungen und Testabläufe.",
    "Gmail点号别名生成器": "Gmail-Punktalias-Generator",
    "基于 Gmail 忽略用户名点号的规则，批量生成点号邮箱别名。": "Erzeuge Punktvarianten nach der Gmail-Regel, dass Punkte im Nutzernamen ignoriert werden.",
    "点号别名不使用 +tag；用户名较长时会智能采样到 10000 条以内。": "Punktvarianten verwenden keine +tags. Lange Nutzernamen werden auf unter 10.000 Ergebnisse begrenzt.",
    "点号别名适合不接受加号标签的注册、过滤和来源追踪场景。": "Punktvarianten sind nützlich, wenn Dienste Plus-Tags nicht akzeptieren.",
    "条别名": "Varianten",
    "邮箱列表": "E-Mail-Liste",
    "每行一个邮箱，或用逗号分隔\nalex.jordan@gmail.com\nalexjordan+promo@gmail.com\nalex.jordan@googlemail.com": "Eine E-Mail pro Zeile oder mit Kommas trennen\nalex.jordan@gmail.com\nalexjordan+promo@gmail.com\nalex.jordan@googlemail.com",
    "检测邮箱": "E-Mails prüfen",
    "填入示例": "Beispiel einfügen",
    "例如：alex.jordan@gmail.com": "Beispiel: alex.jordan@gmail.com",
    "Gmail 地址": "Gmail-Adresse",
    "清空邮箱地址": "E-Mail-Adresse leeren",
    "生成别名": "Aliase generieren",
    "生成中...": "Wird generiert...",
    "自定义标签": "Eigene Tags",
    "可选标签，用逗号分隔": "Optionale Tags, durch Kommas getrennt",
    "我们会自动标准化标签（字母、数字、连字符），并与默认标签合并。": "Tags werden automatisch normalisiert und mit den Standard-Tags zusammengeführt.",
    "常用标签建议": "Tag-Vorschläge",
    "点击标签可快速加入命名列表。": "Klicke einen Tag, um ihn zur Liste hinzuzufügen.",
    "支持 @gmail.com 与 @googlemail.com，检测和生成都在浏览器本地完成。": "Unterstützt @gmail.com und @googlemail.com. Prüfung und Generierung laufen lokal im Browser.",
    "0 条记录": "0 Einträge",
    "复制全部": "Alle kopieren",
    "下载 CSV": "CSV herunterladen",
    "工具信息": "Tool-Info",
    "导出": "Export",
    "默认标签": "Standard-Tags",
    "隐私": "Datenschutz",
    "本地": "Lokal",
    "分类": "Kategorien",
    "去重": "Dedupe",
    "使用建议": "Tipp",
    "先用规范化检测器确认重复地址，再用综合别名或加号/点号工具生成可追踪地址。关键注册流程上线前，建议实际测试一次。": "Nutze zuerst den Normalisierungsprüfer für Duplikate und generiere danach nachverfolgbare Adressen mit den kombinierten, Plus- oder Punkt-Tools.",
    "邮箱别名工具把 Gmail 的点号忽略、加号标签和大小写不敏感规则整理成可直接使用的工作流。你可以检测地址是否重复，也可以生成多组别名，用于邮件分类、来源追踪、活动标记和测试流程。": "E-Mail-Variations-Tools machen Gmail-Regeln für ignorierte Punkte, Plus-Tags und Groß-/Kleinschreibung zu einem nutzbaren Workflow.",
    "这些工具分别解决什么问题": "Was die Tools lösen",
    "：把不同写法归并成标准地址，适合注册去重、CRM 清洗和客服核对。": ": fasst verschiedene Schreibweisen zu einer Standardadresse zusammen.",
    "：组合基础地址、点号别名和加号标签，适合快速建立一套别名体系。": ": kombiniert Basisadresse, Punktvarianten und Plus-Tags zu einem Alias-System.",
    "：围绕标签生成地址，适合 newsletter、账单、安全提醒和活动来源追踪。": ": erzeugt tagbasierte Adressen für Newsletter, Rechnungen, Sicherheitsmeldungen und Kampagnen.",
    "：生成不含 +tag 的点号别名，适合遇到第三方屏蔽加号标签的场景。": ": erzeugt Punktvarianten ohne +tag für Dienste, die Plus-Adressen blockieren.",
    "隐私与导出": "Datenschutz und Export",
    "所有检测和生成都在浏览器本地完成，不会上传邮箱地址或生成结果。结果可以单条复制、批量复制或下载 CSV，方便保存到 Gmail、CRM、营销工具或团队 Wiki。": "Alle Prüfungen und Generierungen laufen lokal im Browser. Adressen und Ergebnisse werden nicht hochgeladen.",
    "© 2025 emailvariations.com. All Rights Reserved.": "© 2025 emailvariations.com. Alle Rechte vorbehalten.",
    "隐私政策": "Datenschutzrichtlinie",
    "服务条款": "Nutzungsbedingungen",
    "页脚": "Fußzeile",
    "购物": "Shopping",
    "金融": "Finanzen",
    "旅游": "Reisen",
    "新闻": "Newsletter",
    "安全提醒": "Sicherheitsmeldungen",
    "促销活动": "Aktionen",
    "求职投递": "Bewerbungen",
    "学习成长": "Lernen",
    "家庭": "Familie",
    "项目协作": "Projekte",
    "客服工单": "Support-Tickets",
    "功能测试": "Tests",
    "添加 {value}": "{value} hinzufügen",
    "已添加标签": "Tag hinzugefügt",
    "已把「{label}」加入自定义标签。": "„{label}“ wurde zu den eigenen Tags hinzugefügt.",
    "请输入邮箱列表": "E-Mail-Liste eingeben",
    "检测完成": "Prüfung abgeschlossen",
    "已检测 {count} 条邮箱。": "{count} E-Mails geprüft.",
    "请输入 Gmail 地址": "Gmail-Adresse eingeben",
    "生成完成": "Generierung abgeschlossen",
    "已生成 {count} {unit}。": "{count} {unit} generiert.",
    "格式无效": "Ungültiges Format",
    "其他邮箱": "Andere E-Mail",
    "无 Gmail 规则": "Keine Gmail-Regeln",
    "重复组 {number}": "Doppelte Gruppe {number}",
    "无效地址": "Ungültige Adresse",
    "已复制": "Kopiert",
    "点击复制": "Zum Kopieren klicken",
    "基础": "Basis",
    "加号": "Plus",
    "点号": "Punkt",
    "规范化": "Normalisiert",
    "复制成功": "Kopiert",
    "复制失败": "Kopieren fehlgeschlagen",
    "没有可复制的数据": "Nichts zu kopieren",
    "请先生成或检测。": "Bitte zuerst generieren oder prüfen.",
    "批量复制成功": "Alles kopiert",
    "已复制 {count} 条。": "{count} Zeilen kopiert.",
    "没有可导出的数据": "Nichts zu exportieren",
    "下载完成": "Download bereit",
    "CSV 文件已生成。": "Die CSV-Datei wurde erstellt.",
    "语言已选择": "Sprache ausgewählt",
    "序号": "Index",
    "原始邮箱": "Original",
    "提供商": "Anbieter",
    "规范化邮箱": "Normalisiert",
    "规则": "Regeln",
    "分组": "Gruppe",
    "邮箱": "E-Mail",
    "类型": "Typ",
    "标签": "Tag"
  },
  fr: {
    "邮箱别名工具列表 | Email Variations": "Outils de variantes d’e-mail | Email Variations",
    "使用 Gmail 点号和加号规则创建别名，用于整理 newsletter、通知邮件、来源追踪和受控测试流程。": "Créez des alias avec les règles Gmail de points et de plus pour les newsletters, notifications, suivis de source et tests contrôlés.",
    "邮箱规范化检测、Gmail 综合别名、加号别名和点号别名生成工具。": "Outils de normalisation d’e-mail, alias Gmail, alias plus et variantes avec points.",
    "Email Variations 首页": "Accueil Email Variations",
    "主导航": "Navigation principale",
    "快速搜索邮箱别名工具...": "Rechercher des outils de variantes d’e-mail...",
    "快速搜索": "Recherche rapide",
    "切换语言": "Changer de langue",
    "语言": "Langue",
    "选择语言": "Choisir une langue",
    "切换主题": "Changer de thème",
    "切换到浅色模式": "Passer au mode clair",
    "切换到深色模式": "Passer au mode sombre",
    "查看 GitHub 源码": "Voir le code source sur GitHub",
    "面包屑": "Fil d’Ariane",
    "首页": "Accueil",
    "工具": "Outils",
    "工具站": "Site d’outils",
    "博客": "Blog",
    "隐私摘要": "Résumé confidentialité",
    "邮箱别名工具列表": "Outils de variantes d’e-mail",
    "本地运行 · 无数据上传": "Local · Aucun envoi",
    "生成、检测、复制和导出都在浏览器里完成。UI 采用工具导航站风格，但品牌与内容仍是 Email Variations。": "La génération, la vérification, la copie et l’export se font dans le navigateur. L’interface suit le style de votre site d’outils, tout en gardant la marque Email Variations.",
    "选择一个场景，下面的工具面板会切换到对应模式。": "Choisissez un cas d’usage et le panneau d’outil passera au mode correspondant.",
    "邮箱规范化检测器 | Gmail 去重与邮箱清洗工具": "Vérificateur de normalisation | Déduplication et nettoyage Gmail",
    "检查 Gmail、googlemail.com、点号别名和加号标签是否会规范化为同一个地址，适合注册去重、CRM 清洗、客服核对和测试数据排查。": "Vérifiez si Gmail, googlemail.com, les variantes avec points et les tags plus se normalisent vers la même adresse.",
    "邮箱规范化": "Normalisation",
    "Gmail 去重": "Déduplication Gmail",
    "CRM 清洗": "Nettoyage CRM",
    "立即使用": "Utiliser",
    "Gmail别名生成器 | EmailVariations.com": "Générateur d’alias Gmail | EmailVariations.com",
    "Gmail别名生成器结合加号、点号与标签，批量生成可过滤、可追踪的地址，适合邮件整理、来源追踪和测试流程。": "Le générateur d’alias Gmail combine plus, points et libellés pour créer des adresses filtrables et traçables.",
    "综合别名": "Alias combinés",
    "点号 + 加号": "Points + plus",
    "Gmail加号别名生成器 | EmailVariations.com": "Générateur d’alias plus Gmail | EmailVariations.com",
    "结合 Gmail 加号与点号规则，批量生成带标签的邮箱别名，用于过滤、追踪和注册管理。": "Générez des alias Gmail étiquetés avec les règles plus et points pour filtrer, suivre et gérer les inscriptions.",
    "加号标签": "Tags plus",
    "来源追踪": "Suivi source",
    "Gmail点号别名生成器 | EmailVariations.com": "Générateur d'alias Gmail avec points | EmailVariations.com",
    "一键生成 Gmail 点号邮箱别名，便于注册、过滤、追踪来源，提升邮箱管理效率，保护隐私。": "Générez des variantes Gmail avec points pour les inscriptions, filtres, suivis de source, l’organisation et la confidentialité.",
    "点号别名": "Variantes avec points",
    "隐私保护": "Confidentialité",
    "规范化检测": "Normalisation",
    "邮箱别名工具": "Outils de variantes d’e-mail",
    "工具类型": "Type d’outil",
    "邮箱规范化检测器": "Vérificateur de normalisation",
    "检查 Gmail 点号、加号标签和 googlemail.com 是否会归并到同一个地址。": "Vérifiez si les points Gmail, tags plus et googlemail.com convergent vers la même adresse.",
    "可输入多条邮箱，支持换行、逗号或空格分隔。所有检测都在浏览器本地完成。": "Saisissez plusieurs e-mails séparés par lignes, virgules ou espaces. Tout se fait localement dans le navigateur.",
    "检测结果": "Résultats",
    "重复组表示这些地址会被 Gmail 视作同一个收件箱；可复制规范化后的地址。": "Les groupes dupliqués indiquent que Gmail voit ces adresses comme la même boîte de réception.",
    "条记录": "enregistrements",
    "Gmail别名生成器": "Générateur d’alias Gmail",
    "结合加号、点号与标签，批量生成可过滤、可追踪的地址。": "Combinez plus, points et libellés pour créer des adresses filtrables et traçables.",
    "个别名": "alias",
    "Gmail加号别名生成器": "Générateur d’alias plus Gmail",
    "加号别名": "Alias plus",
    "Gmail点号别名生成器": "Générateur d'alias Gmail avec points",
    "条别名": "variantes",
    "邮箱列表": "Liste d’e-mails",
    "每行一个邮箱，或用逗号分隔\nalex.jordan@gmail.com\nalexjordan+promo@gmail.com\nalex.jordan@googlemail.com": "Un e-mail par ligne, ou séparé par des virgules\nalex.jordan@gmail.com\nalexjordan+promo@gmail.com\nalex.jordan@googlemail.com",
    "检测邮箱": "Vérifier",
    "填入示例": "Remplir l’exemple",
    "例如：alex.jordan@gmail.com": "Exemple : alex.jordan@gmail.com",
    "Gmail 地址": "Adresse Gmail",
    "清空邮箱地址": "Effacer l’adresse",
    "生成别名": "Générer",
    "生成中...": "Génération...",
    "自定义标签": "Tags personnalisés",
    "可选标签，用逗号分隔": "Tags facultatifs, séparés par des virgules",
    "常用标签建议": "Tags suggérés",
    "复制全部": "Tout copier",
    "下载 CSV": "Télécharger CSV",
    "工具信息": "Infos outil",
    "导出": "Export",
    "默认标签": "Tags par défaut",
    "隐私": "Confidentialité",
    "本地": "Local",
    "分类": "Catégories",
    "去重": "Déduplication",
    "使用建议": "Conseil",
    "隐私政策": "Politique de confidentialité",
    "服务条款": "Conditions d’utilisation",
    "页脚": "Pied de page",
    "购物": "Achats",
    "金融": "Finance",
    "旅游": "Voyage",
    "新闻": "Newsletters",
    "安全提醒": "Alertes sécurité",
    "促销活动": "Promotions",
    "求职投递": "Candidatures",
    "学习成长": "Apprentissage",
    "家庭": "Famille",
    "项目协作": "Projets",
    "客服工单": "Support",
    "功能测试": "Tests",
    "添加 {value}": "Ajouter {value}",
    "已添加标签": "Tag ajouté",
    "已把「{label}」加入自定义标签。": "“{label}” a été ajouté aux tags personnalisés.",
    "请输入邮箱列表": "Saisissez une liste d’e-mails",
    "检测完成": "Vérification terminée",
    "已检测 {count} 条邮箱。": "{count} e-mails vérifiés.",
    "请输入 Gmail 地址": "Saisissez une adresse Gmail",
    "生成完成": "Génération terminée",
    "已生成 {count} {unit}。": "{count} {unit} générés.",
    "格式无效": "Format invalide",
    "其他邮箱": "Autre e-mail",
    "无 Gmail 规则": "Aucune règle Gmail",
    "重复组 {number}": "Groupe dupliqué {number}",
    "无效地址": "Adresse invalide",
    "已复制": "Copié",
    "点击复制": "Cliquer pour copier",
    "基础": "Base",
    "加号": "Plus",
    "点号": "Point",
    "规范化": "Normalisé",
    "复制成功": "Copié",
    "复制失败": "Échec de copie",
    "没有可复制的数据": "Rien à copier",
    "请先生成或检测。": "Générez ou vérifiez d’abord.",
    "批量复制成功": "Tout copié",
    "已复制 {count} 条。": "{count} lignes copiées.",
    "没有可导出的数据": "Rien à exporter",
    "下载完成": "Téléchargement prêt",
    "CSV 文件已生成。": "Le fichier CSV a été généré.",
    "语言已选择": "Langue sélectionnée",
    "序号": "Index",
    "原始邮箱": "Original",
    "提供商": "Fournisseur",
    "规范化邮箱": "Normalisé",
    "规则": "Règles",
    "分组": "Groupe",
    "邮箱": "E-mail",
    "类型": "Type",
    "标签": "Tag"
  },
  it: {
    "邮箱别名工具列表 | Email Variations": "Strumenti per varianti email | Email Variations",
    "使用 Gmail 点号和加号规则创建别名，用于整理 newsletter、通知邮件、来源追踪和受控测试流程。": "Crea alias con le regole Gmail dei punti e del più per newsletter, notifiche, tracciamento fonti e test controllati.",
    "邮箱规范化检测、Gmail 综合别名、加号别名和点号别名生成工具。": "Strumenti per normalizzazione email, alias Gmail, alias plus e varianti con punti.",
    "Email Variations 首页": "Home Email Variations",
    "主导航": "Navigazione principale",
    "快速搜索邮箱别名工具...": "Cerca strumenti per varianti email...",
    "快速搜索": "Ricerca rapida",
    "切换语言": "Cambia lingua",
    "语言": "Lingua",
    "选择语言": "Scegli lingua",
    "切换主题": "Cambia tema",
    "切换到浅色模式": "Passa alla modalità chiara",
    "切换到深色模式": "Passa alla modalità scura",
    "查看 GitHub 源码": "Vedi il codice sorgente su GitHub",
    "首页": "Home",
    "工具": "Strumenti",
    "工具站": "Sito strumenti",
    "博客": "Blog",
    "邮箱别名工具列表": "Strumenti per varianti email",
    "本地运行 · 无数据上传": "Locale · Nessun upload",
    "立即使用": "Usa ora",
    "邮箱规范化": "Normalizzazione email",
    "Gmail 去重": "Deduplica Gmail",
    "CRM 清洗": "Pulizia CRM",
    "Gmail别名生成器 | EmailVariations.com": "Generatore alias Gmail | EmailVariations.com",
    "综合别名": "Alias combinati",
    "点号 + 加号": "Punti + plus",
    "Gmail加号别名生成器 | EmailVariations.com": "Generatore alias plus Gmail | EmailVariations.com",
    "加号标签": "Tag plus",
    "来源追踪": "Tracciamento fonte",
    "Gmail点号别名生成器 | EmailVariations.com": "Generatore di alias Gmail con punti | EmailVariations.com",
    "点号别名": "Varianti con punti",
    "隐私保护": "Privacy",
    "规范化检测": "Normalizzazione",
    "邮箱规范化检测器": "Verificatore normalizzazione email",
    "检测结果": "Risultati",
    "条记录": "record",
    "Gmail别名生成器": "Generatore alias Gmail",
    "个别名": "alias",
    "Gmail加号别名生成器": "Generatore alias plus Gmail",
    "加号别名": "Alias plus",
    "Gmail点号别名生成器": "Generatore di alias Gmail con punti",
    "条别名": "varianti",
    "邮箱列表": "Elenco email",
    "检测邮箱": "Verifica email",
    "填入示例": "Inserisci esempio",
    "例如：alex.jordan@gmail.com": "Esempio: alex.jordan@gmail.com",
    "Gmail 地址": "Indirizzo Gmail",
    "生成别名": "Genera alias",
    "生成中...": "Generazione...",
    "自定义标签": "Tag personalizzati",
    "可选标签，用逗号分隔": "Tag opzionali, separati da virgole",
    "常用标签建议": "Tag suggeriti",
    "复制全部": "Copia tutto",
    "下载 CSV": "Scarica CSV",
    "工具信息": "Info strumento",
    "导出": "Esporta",
    "默认标签": "Tag predefiniti",
    "隐私": "Privacy",
    "本地": "Locale",
    "分类": "Categorie",
    "去重": "Deduplica",
    "使用建议": "Suggerimento",
    "隐私政策": "Informativa privacy",
    "服务条款": "Termini di servizio",
    "购物": "Shopping",
    "金融": "Finanza",
    "旅游": "Viaggi",
    "新闻": "Newsletter",
    "安全提醒": "Avvisi sicurezza",
    "促销活动": "Promozioni",
    "求职投递": "Candidature",
    "学习成长": "Apprendimento",
    "家庭": "Famiglia",
    "项目协作": "Progetti",
    "客服工单": "Ticket supporto",
    "功能测试": "Test",
    "添加 {value}": "Aggiungi {value}",
    "已添加标签": "Tag aggiunto",
    "请输入邮箱列表": "Inserisci un elenco email",
    "检测完成": "Verifica completata",
    "已检测 {count} 条邮箱。": "{count} email verificate.",
    "请输入 Gmail 地址": "Inserisci un indirizzo Gmail",
    "生成完成": "Generazione completata",
    "已生成 {count} {unit}。": "Generati {count} {unit}.",
    "格式无效": "Formato non valido",
    "其他邮箱": "Altra email",
    "无 Gmail 规则": "Nessuna regola Gmail",
    "重复组 {number}": "Gruppo duplicato {number}",
    "无效地址": "Indirizzo non valido",
    "已复制": "Copiato",
    "点击复制": "Clicca per copiare",
    "基础": "Base",
    "加号": "Plus",
    "点号": "Punto",
    "规范化": "Normalizzato",
    "复制成功": "Copiato",
    "复制失败": "Copia non riuscita",
    "没有可复制的数据": "Niente da copiare",
    "请先生成或检测。": "Genera o verifica prima.",
    "批量复制成功": "Tutto copiato",
    "已复制 {count} 条。": "{count} righe copiate.",
    "没有可导出的数据": "Niente da esportare",
    "下载完成": "Download pronto",
    "CSV 文件已生成。": "Il file CSV è stato generato.",
    "语言已选择": "Lingua selezionata",
    "序号": "Indice",
    "原始邮箱": "Originale",
    "提供商": "Provider",
    "规范化邮箱": "Normalizzata",
    "规则": "Regole",
    "分组": "Gruppo",
    "邮箱": "Email",
    "类型": "Tipo",
    "标签": "Tag"
  },
  ru: {
    "邮箱别名工具列表 | Email Variations": "Инструменты вариантов email | Email Variations",
    "使用 Gmail 点号和加号规则创建别名，用于整理 newsletter、通知邮件、来源追踪和受控测试流程。": "Создавайте псевдонимы с правилами точек и плюса Gmail для рассылок, уведомлений, отслеживания источников и тестов.",
    "邮箱规范化检测、Gmail 综合别名、加号别名和点号别名生成工具。": "Инструменты нормализации email, Gmail-алиасов, plus-алиасов и вариантов с точками.",
    "Email Variations 首页": "Главная Email Variations",
    "主导航": "Основная навигация",
    "快速搜索邮箱别名工具...": "Поиск инструментов вариантов email...",
    "快速搜索": "Быстрый поиск",
    "切换语言": "Сменить язык",
    "语言": "Язык",
    "选择语言": "Выбрать язык",
    "切换主题": "Сменить тему",
    "切换到浅色模式": "Включить светлую тему",
    "切换到深色模式": "Включить темную тему",
    "查看 GitHub 源码": "Посмотреть исходный код на GitHub",
    "首页": "Главная",
    "工具": "Инструменты",
    "工具站": "Сайт инструментов",
    "博客": "Блог",
    "邮箱别名工具列表": "Инструменты вариантов email",
    "本地运行 · 无数据上传": "Локально · Без загрузки данных",
    "立即使用": "Использовать",
    "邮箱规范化": "Нормализация email",
    "Gmail 去重": "Дедупликация Gmail",
    "CRM 清洗": "Очистка CRM",
    "Gmail别名生成器 | EmailVariations.com": "Генератор Gmail-алиасов | EmailVariations.com",
    "综合别名": "Комбинированные алиасы",
    "点号 + 加号": "Точки + плюс",
    "Gmail加号别名生成器 | EmailVariations.com": "Генератор plus-алиасов Gmail | EmailVariations.com",
    "加号标签": "Plus-теги",
    "来源追踪": "Отслеживание источника",
    "Gmail点号别名生成器 | EmailVariations.com": "Генератор точечных псевдонимов Gmail | EmailVariations.com",
    "点号别名": "Варианты с точками",
    "隐私保护": "Приватность",
    "规范化检测": "Нормализация",
    "邮箱规范化检测器": "Проверка нормализации email",
    "检测结果": "Результаты",
    "条记录": "записей",
    "Gmail别名生成器": "Генератор Gmail-алиасов",
    "个别名": "алиасов",
    "Gmail加号别名生成器": "Генератор plus-алиасов Gmail",
    "加号别名": "Plus-алиасы",
    "Gmail点号别名生成器": "Генератор точечных псевдонимов Gmail",
    "条别名": "вариантов",
    "邮箱列表": "Список email",
    "检测邮箱": "Проверить email",
    "填入示例": "Вставить пример",
    "例如：alex.jordan@gmail.com": "Например: alex.jordan@gmail.com",
    "Gmail 地址": "Адрес Gmail",
    "生成别名": "Создать алиасы",
    "生成中...": "Создание...",
    "自定义标签": "Свои теги",
    "可选标签，用逗号分隔": "Необязательные теги через запятую",
    "常用标签建议": "Рекомендуемые теги",
    "复制全部": "Копировать все",
    "下载 CSV": "Скачать CSV",
    "工具信息": "Информация",
    "导出": "Экспорт",
    "默认标签": "Теги по умолчанию",
    "隐私": "Приватность",
    "本地": "Локально",
    "分类": "Категории",
    "去重": "Дедупликация",
    "使用建议": "Совет",
    "隐私政策": "Политика конфиденциальности",
    "服务条款": "Условия использования",
    "购物": "Покупки",
    "金融": "Финансы",
    "旅游": "Путешествия",
    "新闻": "Рассылки",
    "安全提醒": "Безопасность",
    "促销活动": "Промо",
    "求职投递": "Вакансии",
    "学习成长": "Обучение",
    "家庭": "Семья",
    "项目协作": "Проекты",
    "客服工单": "Поддержка",
    "功能测试": "Тесты",
    "添加 {value}": "Добавить {value}",
    "已添加标签": "Тег добавлен",
    "请输入邮箱列表": "Введите список email",
    "检测完成": "Проверка завершена",
    "已检测 {count} 条邮箱。": "Проверено email: {count}.",
    "请输入 Gmail 地址": "Введите адрес Gmail",
    "生成完成": "Готово",
    "已生成 {count} {unit}。": "Создано: {count} {unit}.",
    "格式无效": "Неверный формат",
    "其他邮箱": "Другой email",
    "无 Gmail 规则": "Нет правил Gmail",
    "重复组 {number}": "Дубликаты, группа {number}",
    "无效地址": "Неверный адрес",
    "已复制": "Скопировано",
    "点击复制": "Нажмите, чтобы копировать",
    "基础": "База",
    "加号": "Плюс",
    "点号": "Точка",
    "规范化": "Нормализовано",
    "复制成功": "Скопировано",
    "复制失败": "Не удалось скопировать",
    "没有可复制的数据": "Нечего копировать",
    "请先生成或检测。": "Сначала создайте или проверьте.",
    "批量复制成功": "Все скопировано",
    "已复制 {count} 条。": "Скопировано строк: {count}.",
    "没有可导出的数据": "Нечего экспортировать",
    "下载完成": "Файл готов",
    "CSV 文件已生成。": "CSV-файл создан.",
    "语言已选择": "Язык выбран",
    "序号": "Индекс",
    "原始邮箱": "Исходный",
    "提供商": "Провайдер",
    "规范化邮箱": "Нормализованный",
    "规则": "Правила",
    "分组": "Группа",
    "邮箱": "Email",
    "类型": "Тип",
    "标签": "Тег"
  }
});

Object.assign(I18N, {
  en: {
    "邮箱别名工具列表 | Email Variations": "Email Variation Tools | Email Variations",
    "使用 Gmail 点号和加号规则创建别名，用于整理 newsletter、通知邮件、来源追踪和受控测试流程。": "Create aliases with Gmail dot and plus rules for newsletters, notifications, source tracking, and controlled testing workflows.",
    "邮箱规范化检测、Gmail 综合别名、加号别名和点号别名生成工具。": "Email normalization, Gmail alias, plus alias, and dot alias generators.",
    "Email Variations 首页": "Email Variations home",
    "主导航": "Main navigation",
    "快速搜索邮箱别名工具...": "Search email variation tools...",
    "快速搜索": "Quick search",
    "切换语言": "Change language",
    "语言": "Language",
    "选择语言": "Select language",
    "切换主题": "Toggle theme",
    "切换到浅色模式": "Switch to light mode",
    "切换到深色模式": "Switch to dark mode",
    "查看 GitHub 源码": "View source on GitHub",
    "面包屑": "Breadcrumb",
    "首页": "Home",
    "工具": "Tools",
    "工具站": "Tool site",
    "博客": "Blog",
    "隐私摘要": "Privacy summary",
    "邮箱别名工具列表": "Email variation tools",
    "本地运行 · 无数据上传": "Local only · No uploads",
    "生成、检测、复制和导出都在浏览器里完成。UI 采用工具导航站风格，但品牌与内容仍是 Email Variations。": "Generate, check, copy, and export entirely in your browser. The UI follows your tool-site style while the brand and content remain Email Variations.",
    "选择一个场景，下面的工具面板会切换到对应模式。": "Choose a scenario and the tool panel below will switch to that mode.",
    "邮箱规范化检测器 | Gmail 去重与邮箱清洗工具": "Email Normalization Checker | Gmail dedupe and cleanup tool",
    "检查 Gmail、googlemail.com、点号别名和加号标签是否会规范化为同一个地址，适合注册去重、CRM 清洗、客服核对和测试数据排查。": "Check whether Gmail, googlemail.com, dot variants, and plus tags normalize to the same address. Useful for signup dedupe, CRM cleanup, support checks, and test data reviews.",
    "邮箱规范化": "Email normalization",
    "Gmail 去重": "Gmail dedupe",
    "CRM 清洗": "CRM cleanup",
    "立即使用": "Use now",
    "Gmail别名生成器 | EmailVariations.com": "Gmail Alias Generator | EmailVariations.com",
    "Gmail别名生成器结合加号、点号与标签，批量生成可过滤、可追踪的地址，适合邮件整理、来源追踪和测试流程。": "The Gmail alias generator combines plus tags, dots, and labels to create filterable, trackable addresses for inbox organization, source tracking, and testing.",
    "综合别名": "Combined aliases",
    "点号 + 加号": "Dots + plus",
    "Gmail加号别名生成器 | EmailVariations.com": "Gmail Plus Alias Generator | EmailVariations.com",
    "结合 Gmail 加号与点号规则，批量生成带标签的邮箱别名，用于过滤、追踪和注册管理。": "Generate labeled Gmail aliases in bulk with plus and dot rules for filtering, tracking, and signup management.",
    "加号标签": "Plus tags",
    "来源追踪": "Source tracking",
    "Gmail点号别名生成器 | EmailVariations.com": "Gmail Dot Alias Generator | EmailVariations.com",
    "一键生成 Gmail 点号邮箱别名，便于注册、过滤、追踪来源，提升邮箱管理效率，保护隐私。": "Generate Gmail dot variants for signups, filtering, source tracking, inbox organization, and privacy.",
    "点号别名": "Dot variants",
    "隐私保护": "Privacy",
    "规范化检测": "Normalization",
    "邮箱别名工具": "Email variation tools",
    "工具类型": "Tool type",
    "Email · Cleaning": "Email · Cleaning",
    "Email · Variations": "Email · Variations",
    "Email · Plus Tags": "Email · Plus Tags",
    "Email · Dot Alias": "Email · Dot Alias",
    "邮箱规范化检测器": "Email normalization checker",
    "检查 Gmail 点号、加号标签和 googlemail.com 是否会归并到同一个地址。": "Check whether Gmail dots, plus tags, and googlemail.com collapse into one address.",
    "可输入多条邮箱，支持换行、逗号或空格分隔。所有检测都在浏览器本地完成。": "Enter multiple emails separated by lines, commas, or spaces. All checks run locally in the browser.",
    "检测结果": "Check results",
    "重复组表示这些地址会被 Gmail 视作同一个收件箱；可复制规范化后的地址。": "Duplicate groups mean Gmail treats those addresses as the same inbox. You can copy the normalized address.",
    "条记录": ({ count }) => (Number(count) === 1 ? "record" : "records"),
    "Gmail别名生成器": "Gmail alias generator",
    "结合加号、点号与标签，批量生成可过滤、可追踪的地址。": "Combine plus tags, dots, and labels to generate filterable, trackable addresses in bulk.",
    "综合模式会生成基础地址、点号样例和带标签的加号别名。": "Combined mode creates base addresses, dot samples, and labeled plus aliases.",
    "点击任意卡片复制单条别名；综合模式适合快速建立完整别名体系。": "Click any card to copy one alias. Combined mode is good for quickly building a full alias set.",
    "个别名": ({ count }) => (Number(count) === 1 ? "alias" : "aliases"),
    "Gmail加号别名生成器": "Gmail plus alias generator",
    "专注 Gmail 加号标签规则，快速生成可追踪的带标签别名。": "Focus on Gmail plus tagging to quickly create trackable labeled aliases.",
    "仅支持 @gmail.com 和 @googlemail.com，标签会自动标准化为英文、数字和连字符。": "Supports @gmail.com and @googlemail.com only. Tags are normalized to letters, numbers, and hyphens.",
    "加号别名": "Plus aliases",
    "加号标签适合 Gmail 过滤器、来源追踪、账单分类和测试流程。": "Plus tags work well for Gmail filters, source tracking, billing categories, and test flows.",
    "Gmail点号别名生成器": "Gmail dot alias generator",
    "基于 Gmail 忽略用户名点号的规则，批量生成点号邮箱别名。": "Generate dot variants based on Gmail ignoring dots in usernames.",
    "点号别名不使用 +tag；用户名较长时会智能采样到 10000 条以内。": "Dot variants do not use +tags. Long usernames are sampled to stay under 10,000 results.",
    "点号别名适合不接受加号标签的注册、过滤和来源追踪场景。": "Dot variants are useful when a signup, filter, or tracking flow does not accept plus tags.",
    "条别名": ({ count }) => (Number(count) === 1 ? "variant" : "variants"),
    "邮箱列表": "Email list",
    "每行一个邮箱，或用逗号分隔\nalex.jordan@gmail.com\nalexjordan+promo@gmail.com\nalex.jordan@googlemail.com": "One email per line, or separate with commas\nalex.jordan@gmail.com\nalexjordan+promo@gmail.com\nalex.jordan@googlemail.com",
    "检测邮箱": "Check emails",
    "填入示例": "Fill sample",
    "例如：alex.jordan@gmail.com": "Example: alex.jordan@gmail.com",
    "Gmail 地址": "Gmail address",
    "清空邮箱地址": "Clear email address",
    "生成别名": "Generate aliases",
    "生成中...": "Generating...",
    "自定义标签": "Custom tags",
    "可选标签，用逗号分隔": "Optional tags, separated by commas",
    "我们会自动标准化标签（字母、数字、连字符），并与默认标签合并。": "Tags are normalized automatically to letters, numbers, and hyphens, then merged with the defaults.",
    "常用标签建议": "Suggested tags",
    "点击标签可快速加入命名列表。": "Click a tag to add it to your custom list.",
    "支持 @gmail.com 与 @googlemail.com，检测和生成都在浏览器本地完成。": "Supports @gmail.com and @googlemail.com. Checks and generation run locally in your browser.",
    "0 条记录": "0 records",
    "复制全部": "Copy all",
    "下载 CSV": "Download CSV",
    "工具信息": "Tool info",
    "导出": "Export",
    "默认标签": "Default tags",
    "隐私": "Privacy",
    "本地": "Local",
    "分类": "Categories",
    "去重": "Dedupe",
    "使用建议": "Usage tip",
    "先用规范化检测器确认重复地址，再用综合别名或加号/点号工具生成可追踪地址。关键注册流程上线前，建议实际测试一次。": "Start with the normalization checker to confirm duplicates, then generate trackable addresses with the combined, plus, or dot tools. Test critical signup flows once before using them live.",
    "邮箱别名工具把 Gmail 的点号忽略、加号标签和大小写不敏感规则整理成可直接使用的工作流。你可以检测地址是否重复，也可以生成多组别名，用于邮件分类、来源追踪、活动标记和测试流程。": "Email variation tools turn Gmail dot ignoring, plus tags, and case-insensitive matching into a practical workflow. Check whether addresses duplicate each other, or generate alias sets for mail sorting, source tracking, campaign labels, and testing.",
    "这些工具分别解决什么问题": "What each tool solves",
    "：把不同写法归并成标准地址，适合注册去重、CRM 清洗和客服核对。": ": folds different spellings into a standard address for signup dedupe, CRM cleanup, and support checks.",
    "：组合基础地址、点号别名和加号标签，适合快速建立一套别名体系。": ": combines base addresses, dot variants, and plus tags to quickly build a complete alias system.",
    "：围绕标签生成地址，适合 newsletter、账单、安全提醒和活动来源追踪。": ": generates addresses around labels for newsletters, billing, security alerts, and campaign source tracking.",
    "：生成不含 +tag 的点号别名，适合遇到第三方屏蔽加号标签的场景。": ": creates dot variants without +tags for services that block plus addressing.",
    "隐私与导出": "Privacy and export",
    "所有检测和生成都在浏览器本地完成，不会上传邮箱地址或生成结果。结果可以单条复制、批量复制或下载 CSV，方便保存到 Gmail、CRM、营销工具或团队 Wiki。": "All checks and generation happen locally in the browser. Email addresses and results are not uploaded. Copy one result, copy everything, or download CSV for Gmail, CRM, marketing tools, or team wikis.",
    "© 2025 emailvariations.com. All Rights Reserved.": "© 2025 emailvariations.com. All rights reserved.",
    "隐私政策": "Privacy Policy",
    "服务条款": "Terms of Service",
    "页脚": "Footer",
    "购物": "Shopping",
    "金融": "Finance",
    "旅游": "Travel",
    "新闻": "Newsletters",
    "安全提醒": "Security alerts",
    "促销活动": "Promotions",
    "求职投递": "Job applications",
    "学习成长": "Learning",
    "家庭": "Family",
    "项目协作": "Projects",
    "客服工单": "Support tickets",
    "功能测试": "Testing",
    "添加 {value}": "Add {value}",
    "已添加标签": "Tag added",
    "已把「{label}」加入自定义标签。": "Added “{label}” to custom tags.",
    "已定位到当前工具输入框。": "Focused the current tool input.",
    "请输入邮箱列表": "Enter an email list",
    "每行一个邮箱，或用逗号分隔。": "One email per line, or separate with commas.",
    "检测完成": "Check complete",
    "已检测 {count} 条邮箱。": "Checked {count} emails.",
    "请输入 Gmail 地址": "Enter a Gmail address",
    "例如 alex.jordan@gmail.com。": "For example, alex.jordan@gmail.com.",
    "生成完成": "Generation complete",
    "已生成 {count} {unit}。": "Generated {count} {unit}.",
    "邮箱格式不正确": "Invalid email format",
    "请填写完整邮箱地址，例如 alex.jordan@gmail.com。": "Enter a complete email address, for example alex.jordan@gmail.com.",
    "仅支持 Gmail": "Gmail only",
    "请使用 @gmail.com 或 @googlemail.com 地址。": "Use an @gmail.com or @googlemail.com address.",
    "用户名包含不支持的字符": "Unsupported username characters",
    "Gmail 用户名部分请使用字母、数字、点号和可选的加号标签。": "Use letters, numbers, dots, and an optional plus tag in the Gmail username.",
    "用户名过长": "Username too long",
    "Gmail 用户名主体通常不超过 30 个字符。": "The main Gmail username is usually no more than 30 characters.",
    "格式无效": "Invalid format",
    "域名小写": "Domain lowercased",
    "其他邮箱": "Other email",
    "无 Gmail 规则": "No Gmail rules",
    "用户名小写": "Username lowercased",
    "googlemail 转 gmail": "googlemail converted to gmail",
    "移除加号标签": "Plus tag removed",
    "移除点号": "Dots removed",
    "已是标准地址": "Already standard",
    "重复组 {number}": "Duplicate group {number}",
    "当前结果已智能采样到 10000 条以内。": "Results are smart-sampled to stay within 10,000 rows.",
    "无效地址": "Invalid address",
    "已复制": "Copied",
    "点击复制": "Click to copy",
    "基础": "Base",
    "加号": "Plus",
    "点号": "Dot",
    "规范化": "Normalized",
    "复制成功": "Copied",
    "单条结果已复制到剪贴板。": "One result copied to the clipboard.",
    "复制失败": "Copy failed",
    "浏览器阻止了剪贴板访问，请手动选择复制。": "The browser blocked clipboard access. Select and copy manually.",
    "没有可复制的数据": "Nothing to copy",
    "请先生成或检测。": "Generate or check first.",
    "批量复制成功": "Copied all",
    "已复制 {count} 条。": "Copied {count} rows.",
    "批量复制失败": "Copy all failed",
    "浏览器阻止了剪贴板访问。": "The browser blocked clipboard access.",
    "没有可导出的数据": "Nothing to export",
    "下载完成": "Download ready",
    "CSV 文件已生成。": "The CSV file has been generated.",
    "语言已选择": "Language selected",
    "序号": "Index",
    "原始邮箱": "Original",
    "提供商": "Provider",
    "规范化邮箱": "Normalized",
    "规则": "Rules",
    "分组": "Group",
    "邮箱": "Email",
    "类型": "Type",
    "标签": "Tag"
  },
  "zh-TW": {
    "邮箱别名工具列表 | Email Variations": "郵箱別名工具列表 | Email Variations",
    "使用 Gmail 点号和加号规则创建别名，用于整理 newsletter、通知邮件、来源追踪和受控测试流程。": "使用 Gmail 點號與加號規則建立別名，用於整理 newsletter、通知郵件、來源追蹤和受控測試流程。",
    "邮箱规范化检测、Gmail 综合别名、加号别名和点号别名生成工具。": "郵箱規範化檢測、Gmail 綜合別名、加號別名和點號別名生成工具。",
    "Email Variations 首页": "Email Variations 首頁",
    "主导航": "主導覽",
    "快速搜索邮箱别名工具...": "快速搜尋郵箱別名工具...",
    "快速搜索": "快速搜尋",
    "切换语言": "切換語言",
    "语言": "語言",
    "选择语言": "選擇語言",
    "切换主题": "切換主題",
    "切换到浅色模式": "切換到淺色模式",
    "切换到深色模式": "切換到深色模式",
    "查看 GitHub 源码": "查看 GitHub 原始碼",
    "面包屑": "麵包屑",
    "首页": "首頁",
    "工具": "工具",
    "工具站": "工具站",
    "博客": "部落格",
    "隐私摘要": "隱私摘要",
    "邮箱别名工具列表": "郵箱別名工具列表",
    "本地运行 · 无数据上传": "本機執行 · 不上傳資料",
    "生成、检测、复制和导出都在浏览器里完成。UI 采用工具导航站风格，但品牌与内容仍是 Email Variations。": "生成、檢測、複製和匯出都在瀏覽器中完成。UI 採用工具導覽站風格，但品牌與內容仍是 Email Variations。",
    "选择一个场景，下面的工具面板会切换到对应模式。": "選擇一個場景，下方工具面板會切換到對應模式。",
    "邮箱规范化检测器 | Gmail 去重与邮箱清洗工具": "郵箱規範化檢測器 | Gmail 去重與郵箱清理工具",
    "检查 Gmail、googlemail.com、点号别名和加号标签是否会规范化为同一个地址，适合注册去重、CRM 清洗、客服核对和测试数据排查。": "檢查 Gmail、googlemail.com、點號別名與加號標籤是否會規範化為同一個地址，適合註冊去重、CRM 清理、客服核對和測試資料排查。",
    "邮箱规范化": "郵箱規範化",
    "Gmail 去重": "Gmail 去重",
    "CRM 清洗": "CRM 清理",
    "立即使用": "立即使用",
    "Gmail别名生成器 | EmailVariations.com": "Gmail別名生成器 | EmailVariations.com",
    "Gmail别名生成器结合加号、点号与标签，批量生成可过滤、可追踪的地址，适合邮件整理、来源追踪和测试流程。": "Gmail別名生成器結合加號、點號與標籤，批量生成可篩選、可追蹤的地址，適合郵件整理、來源追蹤和測試流程。",
    "综合别名": "綜合別名",
    "点号 + 加号": "點號 + 加號",
    "Gmail加号别名生成器 | EmailVariations.com": "Gmail加號別名生成器 | EmailVariations.com",
    "结合 Gmail 加号与点号规则，批量生成带标签的邮箱别名，用于过滤、追踪和注册管理。": "結合 Gmail 加號與點號規則，批量生成帶標籤的郵箱別名，用於篩選、追蹤和註冊管理。",
    "加号标签": "加號標籤",
    "来源追踪": "來源追蹤",
    "Gmail点号别名生成器 | EmailVariations.com": "Gmail點號別名生成器 | EmailVariations.com",
    "一键生成 Gmail 点号邮箱别名，便于注册、过滤、追踪来源，提升邮箱管理效率，保护隐私。": "一鍵生成 Gmail 點號郵箱別名，便於註冊、篩選、追蹤來源，提升郵箱管理效率並保護隱私。",
    "点号别名": "點號別名",
    "隐私保护": "隱私保護",
    "规范化检测": "規範化檢測",
    "邮箱别名工具": "郵箱別名工具",
    "工具类型": "工具類型",
    "邮箱规范化检测器": "郵箱規範化檢測器",
    "检查 Gmail 点号、加号标签和 googlemail.com 是否会归并到同一个地址。": "檢查 Gmail 點號、加號標籤和 googlemail.com 是否會歸併到同一個地址。",
    "可输入多条邮箱，支持换行、逗号或空格分隔。所有检测都在浏览器本地完成。": "可輸入多筆郵箱，支援換行、逗號或空格分隔。所有檢測都在瀏覽器本機完成。",
    "检测结果": "檢測結果",
    "重复组表示这些地址会被 Gmail 视作同一个收件箱；可复制规范化后的地址。": "重複組表示這些地址會被 Gmail 視為同一個收件匣；可複製規範化後的地址。",
    "条记录": "筆記錄",
    "Gmail别名生成器": "Gmail別名生成器",
    "结合加号、点号与标签，批量生成可过滤、可追踪的地址。": "結合加號、點號與標籤，批量生成可篩選、可追蹤的地址。",
    "综合模式会生成基础地址、点号样例和带标签的加号别名。": "綜合模式會生成基礎地址、點號樣例和帶標籤的加號別名。",
    "点击任意卡片复制单条别名；综合模式适合快速建立完整别名体系。": "點擊任一卡片複製單條別名；綜合模式適合快速建立完整別名體系。",
    "个别名": "個別名",
    "Gmail加号别名生成器": "Gmail加號別名生成器",
    "专注 Gmail 加号标签规则，快速生成可追踪的带标签别名。": "專注 Gmail 加號標籤規則，快速生成可追蹤的帶標籤別名。",
    "仅支持 @gmail.com 和 @googlemail.com，标签会自动标准化为英文、数字和连字符。": "僅支援 @gmail.com 與 @googlemail.com，標籤會自動標準化為英文字母、數字和連字號。",
    "加号别名": "加號別名",
    "加号标签适合 Gmail 过滤器、来源追踪、账单分类和测试流程。": "加號標籤適合 Gmail 篩選器、來源追蹤、帳單分類和測試流程。",
    "Gmail点号别名生成器": "Gmail點號別名生成器",
    "基于 Gmail 忽略用户名点号的规则，批量生成点号邮箱别名。": "基於 Gmail 忽略使用者名稱點號的規則，批量生成點號郵箱別名。",
    "点号别名不使用 +tag；用户名较长时会智能采样到 10000 条以内。": "點號別名不使用 +tag；使用者名稱較長時會智慧取樣到 10000 筆以內。",
    "点号别名适合不接受加号标签的注册、过滤和来源追踪场景。": "點號別名適合不接受加號標籤的註冊、篩選和來源追蹤場景。",
    "条别名": "條別名",
    "邮箱列表": "郵箱列表",
    "每行一个邮箱，或用逗号分隔\nalex.jordan@gmail.com\nalexjordan+promo@gmail.com\nalex.jordan@googlemail.com": "每行一個郵箱，或用逗號分隔\nalex.jordan@gmail.com\nalexjordan+promo@gmail.com\nalex.jordan@googlemail.com",
    "检测邮箱": "檢測郵箱",
    "填入示例": "填入範例",
    "例如：alex.jordan@gmail.com": "例如：alex.jordan@gmail.com",
    "Gmail 地址": "Gmail 地址",
    "清空邮箱地址": "清空郵箱地址",
    "生成别名": "生成別名",
    "生成中...": "生成中...",
    "自定义标签": "自訂標籤",
    "可选标签，用逗号分隔": "可選標籤，用逗號分隔",
    "我们会自动标准化标签（字母、数字、连字符），并与默认标签合并。": "我們會自動標準化標籤（字母、數字、連字號），並與預設標籤合併。",
    "常用标签建议": "常用標籤建議",
    "点击标签可快速加入命名列表。": "點擊標籤可快速加入命名列表。",
    "支持 @gmail.com 与 @googlemail.com，检测和生成都在浏览器本地完成。": "支援 @gmail.com 與 @googlemail.com，檢測和生成都在瀏覽器本機完成。",
    "0 条记录": "0 筆記錄",
    "复制全部": "複製全部",
    "下载 CSV": "下載 CSV",
    "工具信息": "工具資訊",
    "导出": "匯出",
    "默认标签": "預設標籤",
    "隐私": "隱私",
    "本地": "本機",
    "分类": "分類",
    "去重": "去重",
    "使用建议": "使用建議",
    "先用规范化检测器确认重复地址，再用综合别名或加号/点号工具生成可追踪地址。关键注册流程上线前，建议实际测试一次。": "先用規範化檢測器確認重複地址，再用綜合別名或加號/點號工具生成可追蹤地址。關鍵註冊流程上線前，建議實際測試一次。",
    "邮箱别名工具把 Gmail 的点号忽略、加号标签和大小写不敏感规则整理成可直接使用的工作流。你可以检测地址是否重复，也可以生成多组别名，用于邮件分类、来源追踪、活动标记和测试流程。": "郵箱別名工具把 Gmail 的點號忽略、加號標籤和大小寫不敏感規則整理成可直接使用的工作流。你可以檢測地址是否重複，也可以生成多組別名，用於郵件分類、來源追蹤、活動標記和測試流程。",
    "这些工具分别解决什么问题": "這些工具分別解決什麼問題",
    "：把不同写法归并成标准地址，适合注册去重、CRM 清洗和客服核对。": "：把不同寫法歸併成標準地址，適合註冊去重、CRM 清理和客服核對。",
    "：组合基础地址、点号别名和加号标签，适合快速建立一套别名体系。": "：組合基礎地址、點號別名和加號標籤，適合快速建立一套別名體系。",
    "：围绕标签生成地址，适合 newsletter、账单、安全提醒和活动来源追踪。": "：圍繞標籤生成地址，適合 newsletter、帳單、安全提醒和活動來源追蹤。",
    "：生成不含 +tag 的点号别名，适合遇到第三方屏蔽加号标签的场景。": "：生成不含 +tag 的點號別名，適合遇到第三方封鎖加號標籤的場景。",
    "隐私与导出": "隱私與匯出",
    "所有检测和生成都在浏览器本地完成，不会上传邮箱地址或生成结果。结果可以单条复制、批量复制或下载 CSV，方便保存到 Gmail、CRM、营销工具或团队 Wiki。": "所有檢測和生成都在瀏覽器本機完成，不會上傳郵箱地址或生成結果。結果可以單條複製、批量複製或下載 CSV，方便保存到 Gmail、CRM、行銷工具或團隊 Wiki。",
    "© 2025 emailvariations.com. All Rights Reserved.": "© 2025 emailvariations.com. 版權所有。",
    "隐私政策": "隱私政策",
    "服务条款": "服務條款",
    "页脚": "頁尾",
    "购物": "購物",
    "金融": "金融",
    "旅游": "旅遊",
    "新闻": "新聞",
    "安全提醒": "安全提醒",
    "促销活动": "促銷活動",
    "求职投递": "求職投遞",
    "学习成长": "學習成長",
    "家庭": "家庭",
    "项目协作": "專案協作",
    "客服工单": "客服工單",
    "功能测试": "功能測試",
    "添加 {value}": "加入 {value}",
    "已添加标签": "已加入標籤",
    "已把「{label}」加入自定义标签。": "已把「{label}」加入自訂標籤。",
    "已定位到当前工具输入框。": "已定位到目前工具輸入框。",
    "请输入邮箱列表": "請輸入郵箱列表",
    "每行一个邮箱，或用逗号分隔。": "每行一個郵箱，或用逗號分隔。",
    "检测完成": "檢測完成",
    "已检测 {count} 条邮箱。": "已檢測 {count} 個郵箱。",
    "请输入 Gmail 地址": "請輸入 Gmail 地址",
    "例如 alex.jordan@gmail.com。": "例如 alex.jordan@gmail.com。",
    "生成完成": "生成完成",
    "已生成 {count} {unit}。": "已生成 {count} {unit}。",
    "邮箱格式不正确": "郵箱格式不正確",
    "请填写完整邮箱地址，例如 alex.jordan@gmail.com。": "請填寫完整郵箱地址，例如 alex.jordan@gmail.com。",
    "仅支持 Gmail": "僅支援 Gmail",
    "请使用 @gmail.com 或 @googlemail.com 地址。": "請使用 @gmail.com 或 @googlemail.com 地址。",
    "用户名包含不支持的字符": "使用者名稱包含不支援的字元",
    "Gmail 用户名部分请使用字母、数字、点号和可选的加号标签。": "Gmail 使用者名稱請使用字母、數字、點號和可選的加號標籤。",
    "用户名过长": "使用者名稱過長",
    "Gmail 用户名主体通常不超过 30 个字符。": "Gmail 使用者名稱主體通常不超過 30 個字元。",
    "格式无效": "格式無效",
    "域名小写": "網域轉小寫",
    "其他邮箱": "其他郵箱",
    "无 Gmail 规则": "無 Gmail 規則",
    "用户名小写": "使用者名稱轉小寫",
    "googlemail 转 gmail": "googlemail 轉 gmail",
    "移除加号标签": "移除加號標籤",
    "移除点号": "移除點號",
    "已是标准地址": "已是標準地址",
    "重复组 {number}": "重複組 {number}",
    "当前结果已智能采样到 10000 条以内。": "目前結果已智慧取樣到 10000 筆以內。",
    "无效地址": "無效地址",
    "已复制": "已複製",
    "点击复制": "點擊複製",
    "基础": "基礎",
    "加号": "加號",
    "点号": "點號",
    "规范化": "規範化",
    "复制成功": "複製成功",
    "单条结果已复制到剪贴板。": "單條結果已複製到剪貼簿。",
    "复制失败": "複製失敗",
    "浏览器阻止了剪贴板访问，请手动选择复制。": "瀏覽器阻止了剪貼簿存取，請手動選取複製。",
    "没有可复制的数据": "沒有可複製的資料",
    "请先生成或检测。": "請先生成或檢測。",
    "批量复制成功": "批量複製成功",
    "已复制 {count} 条。": "已複製 {count} 筆。",
    "批量复制失败": "批量複製失敗",
    "浏览器阻止了剪贴板访问。": "瀏覽器阻止了剪貼簿存取。",
    "没有可导出的数据": "沒有可匯出的資料",
    "下载完成": "下載完成",
    "CSV 文件已生成。": "CSV 檔案已生成。",
    "语言已选择": "語言已選擇",
    "序号": "序號",
    "原始邮箱": "原始郵箱",
    "提供商": "提供商",
    "规范化邮箱": "規範化郵箱",
    "规则": "規則",
    "分组": "分組",
    "邮箱": "郵箱",
    "类型": "類型",
    "标签": "標籤"
  }
});

Object.assign(I18N.en, {
  "选择主题": "Select theme",
  "浅色": "Light",
  "深色": "Dark",
  "跟随系统": "System"
});

Object.assign(I18N["zh-TW"], {
  "选择主题": "選擇主題",
  "浅色": "淺色",
  "深色": "深色",
  "跟随系统": "跟隨系統"
});

Object.assign(I18N, {
  en: {
    ...I18N.en,
    "Gmail邮箱别名工具列表": "Gmail email alias tools",
    "邮箱别名工具列表": "Email alias tools",
    "邮箱别名列表": "Email alias list",
    "点号别名": "Dot aliases",
    "个别名": ({ count }) => (Number(count) === 1 ? "alias" : "aliases"),
    "下载 Excel": "Download Excel",
    "所有检测和生成都在浏览器本地完成，不会上传邮箱地址或生成结果。结果可以单条复制、批量复制或下载 Excel，方便保存到 Gmail、CRM、营销工具或团队 Wiki。":
      "All checks and generation happen locally in the browser. Email addresses and results are not uploaded. Copy one result, copy everything, or download Excel for Gmail, CRM, marketing tools, or team wikis."
  },
  "zh-TW": {
    ...I18N["zh-TW"],
    "Gmail邮箱别名工具列表": "Gmail郵箱別名工具列表",
    "邮箱别名列表": "郵箱別名列表",
    "个别名": "個別名",
    "下载 Excel": "下載 Excel",
    "所有检测和生成都在浏览器本地完成，不会上传邮箱地址或生成结果。结果可以单条复制、批量复制或下载 Excel，方便保存到 Gmail、CRM、营销工具或团队 Wiki。":
      "所有檢測和生成都在瀏覽器本機完成，不會上傳郵箱地址或生成結果。結果可以單條複製、批量複製或下載 Excel，方便保存到 Gmail、CRM、行銷工具或團隊 Wiki。"
  },
  ja: {
    ...I18N.ja,
    "Gmail邮箱别名工具列表": "Gmail メールエイリアスツール一覧",
    "邮箱别名工具列表": "メールエイリアスツール一覧",
    "邮箱别名列表": "メールエイリアス一覧",
    "点号别名": "ドットエイリアス",
    "个别名": "件のエイリアス",
    "下载 Excel": "Excel をダウンロード",
    "所有检测和生成都在浏览器本地完成，不会上传邮箱地址或生成结果。结果可以单条复制、批量复制或下载 Excel，方便保存到 Gmail、CRM、营销工具或团队 Wiki。":
      "すべての確認と生成はブラウザ内で行われ、メールアドレスや結果はアップロードされません。結果は個別コピー、一括コピー、Excel ダウンロードができます。"
  },
  ko: {
    ...I18N.ko,
    "Gmail邮箱别名工具列表": "Gmail 이메일 별칭 도구",
    "邮箱别名工具列表": "이메일 별칭 도구",
    "邮箱别名列表": "이메일 별칭 목록",
    "点号别名": "점 별칭",
    "个别名": "개 별칭",
    "下载 Excel": "Excel 다운로드",
    "所有检测和生成都在浏览器本地完成，不会上传邮箱地址或生成结果。结果可以单条复制、批量复制或下载 Excel，方便保存到 Gmail、CRM、营销工具或团队 Wiki。":
      "모든 검사와 생성은 브라우저에서 로컬로 처리되며 이메일 주소나 결과를 업로드하지 않습니다. 결과는 개별 복사, 일괄 복사, Excel 다운로드가 가능합니다."
  },
  de: {
    ...I18N.de,
    "Gmail邮箱别名工具列表": "Gmail-E-Mail-Alias-Tools",
    "邮箱别名工具列表": "E-Mail-Alias-Tools",
    "邮箱别名列表": "E-Mail-Aliasliste",
    "点号别名": "Punkt-Aliase",
    "个别名": "Aliase",
    "下载 Excel": "Excel herunterladen",
    "所有检测和生成都在浏览器本地完成，不会上传邮箱地址或生成结果。结果可以单条复制、批量复制或下载 Excel，方便保存到 Gmail、CRM、营销工具或团队 Wiki。":
      "Alle Prüfungen und Generierungen laufen lokal im Browser. Adressen und Ergebnisse werden nicht hochgeladen. Ergebnisse können einzeln kopiert, gesammelt kopiert oder als Excel-Datei heruntergeladen werden."
  },
  fr: {
    ...I18N.fr,
    "Gmail邮箱别名工具列表": "Outils d’alias e-mail Gmail",
    "邮箱别名工具列表": "Outils d’alias e-mail",
    "邮箱别名列表": "Liste des alias e-mail",
    "点号别名": "Alias avec points",
    "个别名": "alias",
    "下载 Excel": "Télécharger Excel",
    "所有检测和生成都在浏览器本地完成，不会上传邮箱地址或生成结果。结果可以单条复制、批量复制或下载 Excel，方便保存到 Gmail、CRM、营销工具或团队 Wiki。":
      "Toutes les vérifications et générations se font localement dans le navigateur. Les résultats peuvent être copiés un par un, copiés en lot ou téléchargés au format Excel."
  },
  it: {
    ...I18N.it,
    "Gmail邮箱别名工具列表": "Strumenti alias email Gmail",
    "邮箱别名工具列表": "Strumenti alias email",
    "邮箱别名列表": "Elenco alias email",
    "点号别名": "Alias con punti",
    "个别名": "alias",
    "下载 Excel": "Scarica Excel",
    "所有检测和生成都在浏览器本地完成，不会上传邮箱地址或生成结果。结果可以单条复制、批量复制或下载 Excel，方便保存到 Gmail、CRM、营销工具或团队 Wiki。":
      "Tutti i controlli e le generazioni avvengono localmente nel browser. I risultati possono essere copiati singolarmente, copiati in blocco o scaricati in formato Excel."
  },
  ru: {
    ...I18N.ru,
    "Gmail邮箱别名工具列表": "Инструменты email-алиасов Gmail",
    "邮箱别名工具列表": "Инструменты email-алиасов",
    "邮箱别名列表": "Список email-алиасов",
    "点号别名": "Алиасы с точками",
    "个别名": "алиасов",
    "下载 Excel": "Скачать Excel",
    "所有检测和生成都在浏览器本地完成，不会上传邮箱地址或生成结果。结果可以单条复制、批量复制或下载 Excel，方便保存到 Gmail、CRM、营销工具或团队 Wiki。":
      "Все проверки и генерация выполняются локально в браузере. Результаты можно копировать по одному, копировать списком или скачать в формате Excel."
  }
});

const elements = {
  root: document.documentElement,
  themeToggle: document.getElementById("themeToggle"),
  themeMenu: document.getElementById("themeMenu"),
  themeOptions: Array.from(document.querySelectorAll(".theme-option")),
  languageButton: document.getElementById("languageButton"),
  languageMenu: document.getElementById("languageMenu"),
  languageOptions: Array.from(document.querySelectorAll(".language-option")),
  tabs: Array.from(document.querySelectorAll(".tab")),
  toolPanelSection: document.getElementById("toolPanelSection"),
  toolPanel: document.getElementById("toolPanel"),
  toolKicker: document.getElementById("toolKicker"),
  toolTitle: document.getElementById("toolTitle"),
  toolDescription: document.getElementById("toolDescription"),
  helperNote: document.getElementById("helperNote"),
  normalizationControls: document.getElementById("normalizationControls"),
  bulkEmails: document.getElementById("bulkEmails"),
  analyzeButton: document.getElementById("analyzeButton"),
  sampleButton: document.getElementById("sampleButton"),
  singleControls: document.getElementById("singleControls"),
  emailInput: document.getElementById("emailInput"),
  clearInput: document.getElementById("clearInput"),
  generateButton: document.getElementById("generateButton"),
  plusOptions: document.getElementById("plusOptions"),
  customTags: document.getElementById("customTags"),
  tagCloud: document.getElementById("tagCloud"),
  resultsSection: document.getElementById("resultsSection"),
  resultsTitle: document.getElementById("resultsTitle"),
  resultsCount: document.getElementById("resultsCount"),
  resultsHelper: document.getElementById("resultsHelper"),
  resultList: document.getElementById("resultList"),
  copyAllButton: document.getElementById("copyAllButton"),
  copyAllLabel: document.getElementById("copyAllLabel"),
  downloadButton: document.getElementById("downloadButton")
};

const tagLookup = new Map(DEFAULT_TAGS.map((tag) => [tag.label, tag.value]));
let currentMode = "plus";
let currentLocale = "zh-CN";
let currentThemeMode = localStorage.getItem("email_variations_theme") || "light";
let lastResults = [];
let copiedIndex = null;
let copyAllFeedbackTimer = null;
let smartLimited = false;
const staticTextNodes = [];
const staticAttributes = [];

function init() {
  collectStaticI18n();
  bindEvents();
  restoreLocale();
  renderTagCloud();
  updateThemeButton();
  setMode("plus", { scroll: false });
}

function t(key, params = {}) {
  const localeDict = I18N[currentLocale] || {};
  const fallbackDict = I18N.en || {};
  let value = localeDict[key] ?? (currentLocale === "zh-CN" ? key : fallbackDict[key]) ?? key;
  if (typeof value === "function") {
    value = value(params);
  }
  return String(value).replace(/\{(\w+)\}/g, (_, name) =>
    Object.prototype.hasOwnProperty.call(params, name) ? params[name] : `{${name}}`
  );
}

function collectStaticI18n() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const text = node.nodeValue.trim();
      if (!text || node.parentElement?.closest("script, style, svg, .language-menu")) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  let node = walker.nextNode();
  while (node) {
    staticTextNodes.push({
      node,
      original: node.nodeValue
    });
    node = walker.nextNode();
  }

  document.querySelectorAll("[aria-label], [title], [placeholder]").forEach((element) => {
    ["aria-label", "title", "placeholder"].forEach((attr) => {
      if (element.hasAttribute(attr)) {
        staticAttributes.push({ element, attr, original: element.getAttribute(attr) });
      }
    });
  });

  document
    .querySelectorAll('meta[name="description"], meta[property="og:title"], meta[property="og:description"]')
    .forEach((element) => {
      staticAttributes.push({ element, attr: "content", original: element.getAttribute("content") });
    });
}

function applyLocale(locale) {
  currentLocale = SUPPORTED_LOCALES.includes(locale) ? locale : "zh-CN";
  document.documentElement.lang = currentLocale;
  document.title = t("Gmail别名生成器");

  staticTextNodes.forEach(({ node, original }) => {
    const leading = original.match(/^\s*/)?.[0] || "";
    const trailing = original.match(/\s*$/)?.[0] || "";
    const key = original.trim();
    node.nodeValue = `${leading}${t(key)}${trailing}`;
  });

  staticAttributes.forEach(({ element, attr, original }) => {
    if (original) {
      element.setAttribute(attr, t(original.replace(/&#10;/g, "\n")));
    }
  });

  elements.languageOptions.forEach((option) => {
    option.classList.toggle("is-active", option.dataset.locale === currentLocale);
  });
}

function bindEvents() {
  elements.themeToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleThemeMenu();
  });

  elements.themeOptions.forEach((option) => {
    option.addEventListener("click", (event) => {
      event.stopPropagation();
      setThemeMode(option.dataset.themeMode);
    });
  });

  elements.languageButton.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleLanguageMenu();
  });

  elements.languageOptions.forEach((option) => {
    option.addEventListener("click", (event) => {
      event.stopPropagation();
      setLocale(option.dataset.locale);
    });
  });

  elements.tabs.forEach((tab) => {
    tab.addEventListener("click", () => setMode(tab.dataset.mode, { scroll: false }));
  });

  elements.emailInput.addEventListener("input", () => {
    elements.clearInput.hidden = elements.emailInput.value.length === 0;
  });

  elements.emailInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      generateCurrent();
    }
  });

  elements.customTags.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      generateCurrent();
    }
  });

  elements.bulkEmails.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      generateCurrent();
    }
  });

  elements.clearInput.addEventListener("click", () => {
    elements.emailInput.value = "";
    elements.clearInput.hidden = true;
    elements.emailInput.focus();
  });

  elements.analyzeButton.addEventListener("click", generateCurrent);
  elements.sampleButton.addEventListener("click", fillNormalizationSample);
  elements.generateButton.addEventListener("click", generateCurrent);
  elements.copyAllButton.addEventListener("click", copyAll);
  elements.downloadButton.addEventListener("click", downloadCsv);

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".language-switcher")) {
      closeLanguageMenu();
    }
    if (!event.target.closest(".theme-switcher")) {
      closeThemeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLanguageMenu();
      closeThemeMenu();
    }
  });
}

function renderTagCloud() {
  const fragment = document.createDocumentFragment();
  DEFAULT_TAGS.forEach((tag) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tag-pill";
    button.textContent = `+${t(tag.label)}`;
    button.addEventListener("click", () => addCustomTag(tag.label));
    fragment.appendChild(button);
  });
  elements.tagCloud.replaceChildren(fragment);
}

function addCustomTag(label) {
  const existing = splitTags(elements.customTags.value);
  if (!existing.includes(label)) {
    existing.push(label);
    elements.customTags.value = existing.join(", ");
  }
  showToast("info", "已添加标签", t("已把「{label}」加入自定义标签。", { label: t(label) }));
}

function fillNormalizationSample() {
  elements.bulkEmails.value = [
    "alex.jordan@gmail.com",
    "alexjordan+promo@gmail.com",
    "alex.jordan+security@googlemail.com",
    "billing.team@gmail.com",
    "billingteam+invoice@gmail.com",
    "not-gmail@example.com"
  ].join("\n");
  generateCurrent();
}

function setMode(mode, options = {}) {
  currentMode = mode;
  const copy = TOOL_COPY[mode];
  const preserveResults = options.preserveResults === true;

  elements.tabs.forEach((tab) => {
    const active = tab.dataset.mode === mode;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    if (active) {
      elements.toolPanel.setAttribute("aria-labelledby", tab.id);
    }
  });

  elements.toolKicker.lastChild.textContent = ` ${t(copy.kicker)}`;
  elements.toolTitle.textContent = t(copy.title);
  elements.toolDescription.textContent = t(copy.description);
  elements.helperNote.textContent = t(copy.helper);
  elements.normalizationControls.hidden = mode !== "normalize";
  elements.singleControls.hidden = mode === "normalize";
  elements.plusOptions.hidden = mode === "dot";
  if (preserveResults) {
    if (lastResults.length > 0) {
      renderResults();
    }
  } else {
    elements.resultsSection.hidden = true;
    lastResults = [];
    copiedIndex = null;
    smartLimited = false;
  }

  if (options.scroll) {
    elements.toolPanelSection.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      (mode === "normalize" ? elements.bulkEmails : elements.emailInput).focus();
    }, 280);
  }
}

function generateCurrent() {
  if (currentMode === "normalize") {
    analyzeEmails();
    return;
  }
  generateAliases();
}

function analyzeEmails() {
  const rawItems = splitEmailInput(elements.bulkEmails.value);
  if (rawItems.length === 0) {
    showToast("error", "请输入邮箱列表", "每行一个邮箱，或用逗号分隔。");
    elements.bulkEmails.focus();
    return;
  }

  const normalizedItems = rawItems.map((email, index) => normalizeEmail(email, index));
  const duplicateGroups = buildDuplicateGroups(normalizedItems);
  lastResults = normalizedItems.map((item) => ({
    ...item,
    group: item.duplicateKey ? duplicateGroups.get(item.duplicateKey) || "" : ""
  }));
  copiedIndex = null;
  smartLimited = false;
  renderResults();
  showToast("success", "检测完成", t("已检测 {count} 条邮箱。", { count: lastResults.length }));
}

function generateAliases() {
  const email = elements.emailInput.value.trim().toLowerCase();
  if (!email) {
    showToast("error", "请输入 Gmail 地址", "例如 alex.jordan@gmail.com。");
    elements.emailInput.focus();
    return;
  }

  const parsed = parseGmail(email);
  if (!parsed.ok) {
    showToast("error", parsed.title, parsed.description);
    elements.emailInput.focus();
    return;
  }

  elements.generateButton.disabled = true;
  elements.generateButton.textContent = t("生成中...");

  window.setTimeout(() => {
    if (currentMode === "plus") {
      lastResults = generatePlusAliases(parsed, elements.customTags.value);
      smartLimited = false;
    } else if (currentMode === "dot") {
      const dotResult = generateDotAliases(parsed);
      lastResults = dotResult.results;
      smartLimited = dotResult.isLimited;
    } else {
      const dotSamples = generateDotAliases(parsed, 10).results;
      const plusAliases = generatePlusAliases(parsed, elements.customTags.value);
      lastResults = mergeAliasResults([...dotSamples, ...plusAliases]);
      smartLimited = false;
    }

    copiedIndex = null;
    renderResults();
    showToast(
      "success",
      "生成完成",
      t("已生成 {count} {unit}。", {
        count: lastResults.length,
        unit: t(TOOL_COPY[currentMode].countUnit, { count: lastResults.length })
      })
    );
    elements.generateButton.disabled = false;
    elements.generateButton.textContent = t("生成别名");
  }, 90);
}

function parseGmail(rawEmail) {
  const match = rawEmail.match(/^([^\s@]+)@([^\s@]+\.[^\s@]+)$/);
  if (!match) {
    return {
      ok: false,
      title: "邮箱格式不正确",
      description: "请填写完整邮箱地址，例如 alex.jordan@gmail.com。"
    };
  }

  const localPart = match[1];
  const domain = match[2].toLowerCase();
  if (!GMAIL_DOMAINS.has(domain)) {
    return {
      ok: false,
      title: "仅支持 Gmail",
      description: "请使用 @gmail.com 或 @googlemail.com 地址。"
    };
  }

  const localWithoutTag = localPart.split("+")[0];
  const dotless = localWithoutTag.replace(/\./g, "");
  if (!dotless || !/^[a-z0-9]+$/.test(dotless)) {
    return {
      ok: false,
      title: "用户名包含不支持的字符",
      description: "Gmail 用户名部分请使用字母、数字、点号和可选的加号标签。"
    };
  }

  if (dotless.length > 30) {
    return {
      ok: false,
      title: "用户名过长",
      description: "Gmail 用户名主体通常不超过 30 个字符。"
    };
  }

  return {
    ok: true,
    domain,
    localPart,
    baseWithDots: localWithoutTag,
    dotless
  };
}

function normalizeEmail(rawEmail, index) {
  const originalEmail = rawEmail.trim();
  const match = originalEmail.match(/^([^\s@]+)@([^\s@]+\.[^\s@]+)$/);
  if (!match) {
    return {
      index,
      kind: "normalize",
      originalEmail,
      email: originalEmail,
      normalizedEmail: "",
      provider: "invalid",
      tag: "格式无效",
      displayTag: "格式无效",
      duplicateKey: "",
      group: "",
      rules: ["格式无效"]
    };
  }

  const localPart = match[1];
  const domain = match[2].toLowerCase();
  const rules = [];
  if (match[2] !== domain) {
    rules.push("域名小写");
  }

  if (!GMAIL_DOMAINS.has(domain)) {
    const normalizedEmail = `${localPart}@${domain}`;
    return {
      index,
      kind: "normalize",
      originalEmail,
      email: normalizedEmail,
      normalizedEmail,
      provider: "other",
      tag: "其他邮箱",
      displayTag: "其他邮箱",
      duplicateKey: normalizedEmail,
      group: "",
      rules: rules.length ? rules : ["无 Gmail 规则"]
    };
  }

  let local = localPart.toLowerCase();
  if (local !== localPart) {
    rules.push("用户名小写");
  }
  if (domain === "googlemail.com") {
    rules.push("googlemail 转 gmail");
  }
  const plusIndex = local.indexOf("+");
  if (plusIndex !== -1) {
    local = local.slice(0, plusIndex);
    rules.push("移除加号标签");
  }
  const dotless = local.replace(/\./g, "");
  if (dotless !== local) {
    rules.push("移除点号");
  }
  const normalizedEmail = `${dotless}@gmail.com`;

  return {
    index,
    kind: "normalize",
    originalEmail,
    email: normalizedEmail,
    normalizedEmail,
    provider: "gmail",
    tag: "Gmail",
    displayTag: "Gmail",
    duplicateKey: normalizedEmail,
    group: "",
    rules: rules.length ? rules : ["已是标准地址"]
  };
}

function buildDuplicateGroups(items) {
  const groups = new Map();
  const counts = new Map();
  items.forEach((item) => {
    if (!item.duplicateKey) {
      return;
    }
    counts.set(item.duplicateKey, (counts.get(item.duplicateKey) || 0) + 1);
  });

  let groupIndex = 1;
  counts.forEach((count, key) => {
    if (count > 1) {
      groups.set(key, `重复组 ${groupIndex}`);
      groupIndex += 1;
    }
  });
  return groups;
}

function generatePlusAliases(parsed, customTagsValue) {
  const customTags = splitTags(customTagsValue)
    .map((tag) => ({ raw: tag, value: sanitizeTag(tag) }))
    .filter((tag) => tag.value);

  const labelByValue = new Map(DEFAULT_TAGS.map((tag) => [tag.value, tag.label]));
  customTags.forEach((tag) => {
    if (!labelByValue.has(tag.value)) {
      labelByValue.set(tag.value, tag.raw);
    }
  });

  const orderedTags = Array.from(new Set([
    ...DEFAULT_TAGS.map((tag) => tag.value),
    ...customTags.map((tag) => tag.value)
  ]));

  const results = new Map();
  addResult(results, `${parsed.baseWithDots}@${parsed.domain}`, "base", "", "");
  addResult(results, `${parsed.dotless}@${parsed.domain}`, "base", "", "");

  orderedTags.forEach((tag) => {
    addResult(
      results,
      `${parsed.dotless}+${tag}@${parsed.domain}`,
      "plus",
      tag,
      labelByValue.get(tag) || tag
    );
  });

  return Array.from(results.values()).sort(sortAliasResult);
}

function generateDotAliases(parsed, maxCount = 10000) {
  const username = parsed.dotless;
  const domain = parsed.domain;
  const spots = username.length - 1;
  const total = Math.pow(2, spots);
  const limit = Math.min(maxCount, 10000);
  const variants = new Set();

  if (spots <= 0) {
    variants.add(`${username}@${domain}`);
  } else if (total <= limit) {
    for (let mask = 0; mask < total; mask += 1) {
      variants.add(dotVariant(username, mask, domain));
    }
  } else {
    addUsefulDotSamples(variants, username, domain, limit);
    let seed = username.split("").reduce((sum, char) => sum + char.charCodeAt(0), 17);
    while (variants.size < limit) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const mask = seed % total;
      variants.add(dotVariant(username, mask, domain));
    }
  }

  return {
    isLimited: total > limit,
    results: Array.from(variants).sort().map((email) => ({
      email,
      kind: "dot",
      tag: "",
      displayTag: ""
    }))
  };
}

function addUsefulDotSamples(variants, username, domain, limit) {
  const add = (local) => {
    if (variants.size < limit) {
      variants.add(`${local}@${domain}`);
    }
  };

  add(username);
  add(username.split("").join("."));

  let everyTwo = "";
  let everyThree = "";
  for (let index = 0; index < username.length; index += 1) {
    everyTwo += username[index];
    everyThree += username[index];
    if (index < username.length - 1 && (index + 1) % 2 === 0) {
      everyTwo += ".";
    }
    if (index < username.length - 1 && (index + 1) % 3 === 0) {
      everyThree += ".";
    }
  }
  add(everyTwo);
  add(everyThree);

  for (let index = 1; index < username.length && variants.size < limit; index += 1) {
    add(`${username.slice(0, index)}.${username.slice(index)}`);
  }

  for (let first = 1; first < username.length - 2 && variants.size < limit; first += 1) {
    for (let second = first + 2; second < username.length && variants.size < limit; second += 1) {
      let local = "";
      for (let index = 0; index < username.length; index += 1) {
        local += username[index];
        if (index === first - 1 || index === second - 1) {
          local += ".";
        }
      }
      add(local);
    }
  }
}

function dotVariant(username, mask, domain) {
  let local = username[0];
  for (let index = 0; index < username.length - 1; index += 1) {
    if ((mask & (1 << index)) !== 0) {
      local += ".";
    }
    local += username[index + 1];
  }
  return `${local}@${domain}`;
}

function mergeAliasResults(results) {
  const map = new Map();
  results.forEach((result) => {
    if (!map.has(result.email)) {
      map.set(result.email, {
        ...result,
        kind: result.kind === "base" ? "base" : result.kind
      });
    }
  });
  return Array.from(map.values()).sort(sortAliasResult);
}

function addResult(map, email, kind, tag, displayTag) {
  if (!map.has(email)) {
    map.set(email, { email, kind, tag, displayTag });
  }
}

function sortAliasResult(a, b) {
  const rank = { base: 0, dot: 1, plus: 2, normalize: 3 };
  if (rank[a.kind] !== rank[b.kind]) {
    return rank[a.kind] - rank[b.kind];
  }
  return a.email.localeCompare(b.email);
}

function renderResults() {
  const copy = TOOL_COPY[currentMode];
  const count = lastResults.length;
  elements.resultsTitle.textContent = t(copy.resultTitle);
  elements.resultsCount.textContent = `${count} ${t(copy.countUnit, { count })}`;
  elements.resultsHelper.textContent =
    smartLimited && currentMode === "dot"
      ? `${t(copy.resultHelper)} ${t("当前结果已智能采样到 10000 条以内。")}`
      : t(copy.resultHelper);

  const fragment = document.createDocumentFragment();
  lastResults.forEach((result, index) => {
    fragment.appendChild(createResultRow(result, index));
  });
  elements.resultList.replaceChildren(fragment);
  elements.resultsSection.hidden = false;
}

function createResultRow(result, index) {
  const row = document.createElement("button");
  row.type = "button";
  row.className = "result-row";
  row.addEventListener("click", () => copySingle(getCopyValue(result), index));

  const inner = document.createElement("div");
  inner.className = "result-inner";

  const main = document.createElement("div");
  main.className = "result-main";

  const indexEl = document.createElement("div");
  indexEl.className = "result-index";
  indexEl.textContent = String(index + 1);

  const content = document.createElement("div");
  content.className = "result-content";

  const meta = document.createElement("div");
  meta.className = "result-meta";
  meta.appendChild(createBadge(kindLabel(result.kind), `kind-${result.kind}`));

  if (result.displayTag || result.tag) {
    meta.appendChild(createBadge(t(result.displayTag || result.tag)));
  }
  if (result.group) {
    meta.appendChild(createBadge(formatGroup(result.group)));
  }

  const email = document.createElement("div");
  email.className = "email-text";
  email.textContent =
    result.kind === "normalize"
      ? `${result.originalEmail}  ->  ${result.normalizedEmail || t("无效地址")}`
      : result.email;

  if (result.kind === "normalize" && result.rules?.length) {
    const rules = document.createElement("p");
    rules.className = "result-rules";
    rules.textContent = result.rules.map((rule) => t(rule)).join(" / ");
    content.append(meta, email, rules);
  } else {
    content.append(meta, email);
  }

  main.append(indexEl, content);

  const copyState = document.createElement("div");
  copyState.className = "result-copy";
  if (copiedIndex === index) {
    copyState.classList.add("is-copied");
  }
  const label = document.createElement("span");
  label.textContent = copiedIndex === index ? t("已复制") : t("点击复制");
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon.setAttribute("class", "icon");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  if (copiedIndex === index) {
    path.setAttribute("d", "m20 6-11 11-5-5");
    icon.append(path);
  } else {
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", "9");
    rect.setAttribute("y", "9");
    rect.setAttribute("width", "13");
    rect.setAttribute("height", "13");
    rect.setAttribute("rx", "2");
    path.setAttribute("d", "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1");
    icon.append(rect, path);
  }
  copyState.append(label, icon);

  inner.append(main, copyState);
  row.appendChild(inner);
  return row;
}

function createBadge(text, className = "") {
  const badge = document.createElement("span");
  badge.className = `badge tag-badge ${className}`.trim();
  badge.textContent = text;
  return badge;
}

function formatGroup(group) {
  const match = String(group).match(/^重复组\s+(\d+)$/);
  return match ? t("重复组 {number}", { number: match[1] }) : t(group);
}

function kindLabel(kind) {
  if (kind === "base") {
    return t("基础");
  }
  if (kind === "plus") {
    return t("加号");
  }
  if (kind === "dot") {
    return t("点号");
  }
  return t("规范化");
}

function getCopyValue(result) {
  return result.kind === "normalize" ? result.normalizedEmail || result.originalEmail : result.email;
}

async function copySingle(value, index) {
  const ok = await copyText(value);
  if (ok) {
    copiedIndex = index;
    renderResults();
    showToast("success", "复制成功", "单条结果已复制到剪贴板。");
    window.setTimeout(() => {
      copiedIndex = null;
      if (!elements.resultsSection.hidden) {
        renderResults();
      }
    }, 1800);
  } else {
    showToast("error", "复制失败", "浏览器阻止了剪贴板访问，请手动选择复制。");
  }
}

async function copyAll() {
  if (lastResults.length === 0) {
    showToast("error", "没有可复制的数据", "请先生成或检测。");
    return;
  }

  const ok = await copyText(lastResults.map(getCopyValue).join("\n"));
  if (ok) {
    showCopyAllFeedback();
    showToast("success", "批量复制成功", t("已复制 {count} 条。", { count: lastResults.length }));
  } else {
    showToast("error", "批量复制失败", "浏览器阻止了剪贴板访问。");
  }
}

function showCopyAllFeedback() {
  window.clearTimeout(copyAllFeedbackTimer);
  elements.copyAllButton.classList.add("is-success");
  elements.copyAllLabel.textContent = t("已复制");
  copyAllFeedbackTimer = window.setTimeout(() => {
    elements.copyAllButton.classList.remove("is-success");
    elements.copyAllLabel.textContent = t("复制全部");
  }, 1600);
}

function downloadCsv() {
  if (lastResults.length === 0) {
    showToast("error", "没有可导出的数据", "请先生成或检测。");
    return;
  }

  const rows =
    currentMode === "normalize"
      ? [
          [t("序号"), t("原始邮箱"), t("提供商"), t("规范化邮箱"), t("规则"), t("分组")],
          ...lastResults.map((result, index) => [
            String(index + 1),
            result.originalEmail,
            result.provider,
            result.normalizedEmail,
            result.rules.map((rule) => t(rule)).join("; "),
            formatGroup(result.group)
          ])
        ]
      : [
          [t("序号"), t("邮箱"), t("类型"), t("标签")],
          ...lastResults.map((result, index) => [
            String(index + 1),
            result.email,
            kindLabel(result.kind),
            result.displayTag || result.tag ? t(result.displayTag || result.tag) : ""
          ])
        ];

  const csv = `\uFEFF${rows.map((row) => row.map(escapeCsv).join(",")).join("\n")}`;
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const filenameMap = {
    normalize: "email-normalization-checker.csv",
    alias: "gmail-alias-generator.csv",
    plus: "gmail-plus-addressing.csv",
    dot: "gmail-dot-trick-generator.csv"
  };
  link.href = url;
  link.download = filenameMap[currentMode];
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("success", "下载完成", "CSV 文件已生成。");
}

function splitEmailInput(value) {
  return value
    .split(/[\s,，、;；]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function splitTags(value) {
  return value
    .split(/[,，、\n]+/)
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function sanitizeTag(raw) {
  const mapped = tagLookup.get(raw);
  const source = mapped || raw;
  return source
    .replace(/^\+/, "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function escapeCsv(value) {
  return `"${String(value).replace(/"/g, '""')}"`;
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return fallbackCopy(text);
    }
  }
  return fallbackCopy(text);
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  textarea.remove();
  return ok;
}

function resolveThemeMode(mode) {
  if (mode === "system") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return mode === "light" ? "light" : "dark";
}

function applyThemeMode(mode) {
  currentThemeMode = mode === "dark" || mode === "system" ? mode : "light";
  const resolvedTheme = resolveThemeMode(currentThemeMode);
  elements.root.dataset.theme = resolvedTheme;
  elements.root.style.colorScheme = resolvedTheme;
  elements.root.style.backgroundColor = resolvedTheme === "dark" ? "#09090b" : "#fff";
  localStorage.setItem("email_variations_theme", currentThemeMode);
  updateThemeButton();
}

function updateThemeButton() {
  elements.themeToggle.setAttribute("aria-label", t("切换主题"));
  elements.themeOptions.forEach((option) => {
    option.classList.toggle("is-active", option.dataset.themeMode === currentThemeMode);
  });
}

function toggleThemeMenu() {
  const willOpen = elements.themeMenu.hidden;
  if (willOpen) {
    closeLanguageMenu();
  }
  elements.themeMenu.hidden = !willOpen;
  elements.themeToggle.setAttribute("aria-expanded", String(willOpen));
}

function closeThemeMenu() {
  elements.themeMenu.hidden = true;
  elements.themeToggle.setAttribute("aria-expanded", "false");
}

function setThemeMode(mode) {
  applyThemeMode(mode);
  closeThemeMenu();
}

function toggleLanguageMenu() {
  const willOpen = elements.languageMenu.hidden;
  if (willOpen) {
    closeThemeMenu();
  }
  elements.languageMenu.hidden = !willOpen;
  elements.languageButton.setAttribute("aria-expanded", String(willOpen));
}

function closeLanguageMenu() {
  elements.languageMenu.hidden = true;
  elements.languageButton.setAttribute("aria-expanded", "false");
}

function setLocale(locale) {
  localStorage.setItem("email_variations_locale", locale);
  applyLocale(locale);
  renderTagCloud();
  updateThemeButton();
  setMode(currentMode, { preserveResults: true });
  closeLanguageMenu();
  const selected = elements.languageOptions.find((option) => option.dataset.locale === locale);
  showToast("info", "语言已选择", selected ? selected.textContent : locale);
}

function restoreLocale() {
  const locale = localStorage.getItem("email_variations_locale") || "zh-CN";
  applyLocale(locale);
}

function showToast(type, title, description) {
  void type;
  void title;
  void description;
}

init();
