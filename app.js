"use strict";

const APP_STORE_URL = "https://apps.apple.com/app/id6786535327";

const copy = {
  ja: {
    officialDemo: "公式・無料体験版",
    eyebrow: "ようこそ、王国行政の最前線へ",
    heroTitle: "その申請、通しますか？",
    heroLead: "勇者、魔物、国王から届く理不尽な案件。あなたの判断ひとつで、世界の信頼と混乱が動きます。",
    trustOne: "登録なし",
    trustTwo: "課金なし",
    trustThree: "約1分",
    start: "窓口業務を始める",
    browserNote: "この体験版はブラウザ内だけで動作します。Web向けに操作と演出を簡略化しており、製品版とは一部異なります。",
    deskLabel: "王国役所・臨時窓口",
    shiftTitle: "本日の体験勤務",
    peace: "平和",
    hero: "勇者",
    monster: "魔物",
    villager: "村人",
    treasury: "財政",
    bureau: "役所",
    chaos: "混乱",
    decisionResult: "決裁結果",
    nextCase: "次の案件へ",
    seeResult: "勤務評価を見る",
    trialComplete: "体験勤務終了",
    finalTitle: "あなたの仮採用評価",
    finalPitch: "本編では200件以上の案件、10日間の勤務、複数の結末があなたを待っています。",
    appStore: "App Storeで続きを遊ぶ",
    restart: "もう一度体験する",
    footerText: "異世界役所 無料体験版",
    privacyTitle: "プライバシーと運営について",
    privacyBody: "このページは登録・課金・広告・アクセス解析を使用せず、ゲームの選択内容も送信しません。配信元のGitHubは、安全な配信のためアクセス元IPアドレスを記録する場合があります。お問い合わせはiOSアプリ内のフォームから受け付けています。",
    caseProgress: (current, total) => `案件 ${current} / ${total}`,
    caseNumber: (current) => `受付番号 体験-${String(current).padStart(2, "0")}`,
    ranks: {
      A: "難しい利害をまとめる判断力。王国はあなたを正規採用したがっています。",
      B: "堅実な窓口対応です。もう少し勤務すれば、立派な異世界公務員になれそうです。",
      C: "大胆な決裁でした。王国は少し揺れましたが、窓口には強い印象を残しました。",
    },
  },
  en: {
    officialDemo: "OFFICIAL FREE DEMO",
    eyebrow: "WELCOME TO THE FRONT LINE OF KINGDOM ADMINISTRATION",
    heroTitle: "Would you approve it?",
    heroLead: "Heroes, monsters, and even the King bring absurd petitions to your desk. Every ruling shifts the kingdom's trust and chaos.",
    trustOne: "No sign-up",
    trustTwo: "No payment",
    trustThree: "About 1 min",
    start: "Open the service desk",
    browserNote: "This demo runs entirely in your browser. Controls and presentation are simplified for the web and differ slightly from the full game.",
    deskLabel: "KINGDOM CITY HALL · TEMPORARY DESK",
    shiftTitle: "Today's Trial Shift",
    peace: "Peace",
    hero: "Heroes",
    monster: "Monsters",
    villager: "Villagers",
    treasury: "Funds",
    bureau: "Office",
    chaos: "Chaos",
    decisionResult: "RULING RESULT",
    nextCase: "Next petition",
    seeResult: "See evaluation",
    trialComplete: "TRIAL SHIFT COMPLETE",
    finalTitle: "Your Provisional Rating",
    finalPitch: "The full game features over 200 petitions, ten days of duty, and multiple endings shaped by your rulings.",
    appStore: "Continue on the App Store",
    restart: "Try the shift again",
    footerText: "Isekai City Hall Free Demo",
    privacyTitle: "Privacy and operation",
    privacyBody: "This page has no sign-up, payments, advertising, or analytics, and does not transmit your game choices. GitHub, the hosting provider, may log visitor IP addresses for security. Support is available through the form inside the iOS app.",
    caseProgress: (current, total) => `Petition ${current} / ${total}`,
    caseNumber: (current) => `TRIAL-${String(current).padStart(2, "0")}`,
    ranks: {
      A: "You balanced difficult interests with a steady hand. The kingdom is ready to offer you a full-time desk.",
      B: "A sound day at the counter. A little more service and you may become a fine interworld civil servant.",
      C: "Those were bold rulings. The kingdom wobbled, but your desk will not soon be forgotten.",
    },
  },
};

const cases = [
  {
    image: "assets/hero-001.png",
    category: { ja: "勇者免許課", en: "Hero License Div." },
    title: { ja: "壺を割る勇者志望者", en: "Hero Applicant Who Breaks Pots" },
    applicant: { ja: "勇者志望者 レオン", en: "Leon, Hero Applicant" },
    body: {
      ja: "剣術試験は優秀ですが、実地試験中に村の壺を12個割りました。本人は「勇者なら当然の探索行為」と主張しています。",
      en: "His swordsmanship exam was excellent, but during the field test he broke twelve village pots. He insists this is a natural act of exploration for any hero.",
    },
    options: [
      {
        label: { ja: "正式免許を交付", en: "Issue a full license" },
        result: {
          ja: "勇者ギルドは喜びましたが、村人組合から壺保護条例の制定を求める声が上がりました。",
          en: "The Hero Guild celebrated, while the Villagers' Union immediately called for a pot protection ordinance.",
        },
        changes: { heroTrust: 8, villagerTrust: -10, bureauTrust: -3, chaos: 4 },
      },
      {
        label: { ja: "仮免許を交付", en: "Issue a provisional license" },
        result: {
          ja: "レオンは仮免勇者として登録されました。壺の扱いについて補習を受ける予定です。",
          en: "Leon was registered as a provisional hero and scheduled for remedial instruction on pot handling.",
        },
        changes: { heroTrust: 3, villagerTrust: -2, bureauTrust: 3, chaos: 1 },
      },
      {
        label: { ja: "補習を命じる", en: "Order remedial training" },
        result: {
          ja: "村人組合は対応を評価しました。レオンは「壺を割らない勇者など勇者ではない」と不満そうです。",
          en: "The villagers approved. Leon grumbled that a hero who does not break pots is no hero at all.",
        },
        changes: { heroTrust: -2, villagerTrust: 5, bureauTrust: 4 },
      },
    ],
  },
  {
    image: "assets/comp-001.png",
    category: { ja: "苦情窓口課", en: "Complaints Desk" },
    title: { ja: "スライムの待遇改善申立て", en: "Petition to Improve Slime Working Conditions" },
    applicant: { ja: "魔物労組 スライム支部", en: "Monster Labor Union, Slime Branch" },
    body: {
      ja: "スライムから「初心者用の経験値として扱われ続けるのは不当だ」との申立てが届きました。丁寧に、しかし断固とした口調です。",
      en: "The slimes have filed a polite but firm petition: being treated forever as beginner experience points is unfair.",
    },
    options: [
      {
        label: { ja: "待遇改善を検討する", en: "Review improvements to slime treatment" },
        result: {
          ja: "スライムたちは喜びましたが、勇者ギルドは「序盤の育成が滞る」と難色を示しています。",
          en: "The slimes welcomed the review, but the Hero Guild objected that early-stage training would slow down.",
        },
        changes: { monsterTrust: 8, heroTrust: -5, chaos: 1 },
      },
      {
        label: { ja: "スライム安全区域を設ける", en: "Establish slime safety zones" },
        result: {
          ja: "安全区域は好評ですが、区域外のスライムから「差がついた」と新たな声が出ています。",
          en: "The zones proved popular, but slimes outside them filed new complaints about unequal treatment.",
        },
        changes: { monsterTrust: 6, treasury: -6, bureauTrust: 2 },
      },
      {
        label: { ja: "世界仕様として説明する", en: "Explain it as a world specification" },
        result: {
          ja: "勇者側は納得しましたが、スライムは「仕様の一言で片づけるのか」と静かに憤っています。",
          en: "The heroes accepted it. The slimes are quietly furious that the issue was dismissed as a world specification.",
        },
        changes: { heroTrust: 3, monsterTrust: -6, chaos: 2 },
      },
    ],
  },
  {
    image: "assets/dun-001.png",
    category: { ja: "ダンジョン監査課", en: "Dungeon Audit Div." },
    title: { ja: "初心者ダンジョンの即死罠", en: "Instant-Death Trap in a Beginner Dungeon" },
    applicant: { ja: "ダンジョン管理協会", en: "Dungeon Management Association" },
    body: {
      ja: "「初心者向け」と申請された洞窟の、入口から三歩の地点に即死罠が設置されています。運営者は「緊張感の演出」と説明しています。",
      en: "A cave registered as beginner-friendly has an instant-death trap three steps from the entrance. The operator describes it as an exercise in tension.",
    },
    options: [
      {
        label: { ja: "営業許可を出す", en: "Grant an operating permit" },
        result: {
          ja: "緊張感は抜群ですが、初心者の入場三歩目での帰宅が相次いでいます。",
          en: "The tension is outstanding, but beginners are repeatedly returning home on their third step inside.",
        },
        changes: { heroTrust: 4, worldPeace: -4, bureauTrust: -4, chaos: 5 },
      },
      {
        label: { ja: "即死罠の撤去を命じる", en: "Order removal of the instant-death trap" },
        result: {
          ja: "罠は撤去され、安全になりました。ベテランは「歯ごたえがなくなった」と物足りなそうです。",
          en: "The trap was removed and the dungeon became safer. Veterans seem disappointed, saying it has lost its bite.",
        },
        changes: { worldPeace: 4, chaos: -3, heroTrust: -2, treasury: -2 },
      },
      {
        label: { ja: "「上級者向け」に表示変更", en: "Relabel it as for advanced adventurers" },
        result: {
          ja: "看板を書き換えるだけで解決しました。三歩目の罠はそのままですが、心構えが変わりました。",
          en: "The matter was resolved by rewriting the sign. The third-step trap remains, but expectations have changed.",
        },
        changes: { bureauTrust: -3, heroTrust: 1, chaos: 1 },
      },
    ],
  },
  {
    image: "assets/mag-001.png",
    category: { ja: "魔法事故調査課", en: "Magic Accident Div." },
    title: { ja: "雨乞いで魚が降った", en: "Fish Fell During a Rainmaking Rite" },
    applicant: { ja: "魔法省 出向担当", en: "Ministry of Magic Liaison" },
    body: {
      ja: "干ばつ対策の雨乞い儀式の結果、空から大量の魚が降り、村が混乱しています。術者は「水は来た」と主張しています。",
      en: "A rainmaking rite meant to address drought caused large quantities of fish to fall from the sky, throwing the village into confusion. The caster maintains that water did arrive.",
    },
    options: [
      {
        label: { ja: "魔法事故として認定する", en: "Recognize it as a magical accident" },
        result: {
          ja: "事故認定により補償が行われました。村人は救われましたが、魔法省は渋い顔です。",
          en: "Compensation was paid after accident recognition. The villagers were helped, though the Ministry of Magic looks displeased.",
        },
        changes: { villagerTrust: 5, treasury: -4, worldPeace: 1 },
      },
      {
        label: { ja: "地域仕様として扱う", en: "Treat it as a regional specification" },
        result: {
          ja: "「魚が降る地域」として処理されました。村では新しい漁業が始まりましたが、屋根の被害は自腹です。",
          en: "The area was processed as a region where fish fall from the sky. A new fishery began, but roof damage remains out of pocket.",
        },
        changes: { treasury: 3, villagerTrust: -5, bureauTrust: -3, chaos: 3 },
      },
      {
        label: { ja: "術者へ追加研修を命じる", en: "Order additional training for the caster" },
        result: {
          ja: "術者は研修に励んでいます。次回は「水そのもの」を狙うと意気込んでいます。",
          en: "The caster is working through training and is determined to aim for water itself next time.",
        },
        changes: { bureauTrust: 4, villagerTrust: 2, worldPeace: 1 },
      },
    ],
  },
  {
    image: "assets/king-002.png",
    category: { ja: "王国決裁課", en: "Royal Approvals Div." },
    title: { ja: "ジャガイモ法定通貨化条例", en: "Ordinance Making Potatoes Legal Tender" },
    applicant: { ja: "王室 財政諮問会議", en: "Royal Fiscal Advisory Council" },
    body: {
      ja: "国王陛下より、金貨に代えてジャガイモを法定通貨とする条例案の決裁が求められています。ただし芋は腐敗し、芽が出て勝手に増えます。",
      en: "His Majesty wants potatoes declared legal tender instead of gold. Potatoes, however, rot, sprout, and multiply on their own.",
    },
    options: [
      {
        label: { ja: "条例を承認し芋通貨を導入する", en: "Approve and introduce potato currency" },
        result: {
          ja: "畑を耕せば通貨が増える経済となり、農民が突如として大富豪になっています。",
          en: "The kingdom now has an economy where tilling fields creates money. Farmers have abruptly become magnates.",
        },
        changes: { villagerTrust: 3, treasury: -5, chaos: 4 },
      },
      {
        label: { ja: "腐らぬ乾燥芋に限定して承認", en: "Approve only non-rotting dried potatoes" },
        result: {
          ja: "硬い乾燥芋が通貨となり、腐敗問題は解決。財布が異様に重く、市場に石を投げるような音が響きます。",
          en: "Hard dried potatoes solved the rot problem. Purses are strangely heavy, and the market rings like stones are being thrown.",
        },
        changes: { villagerTrust: 3, treasury: -3, bureauTrust: 2 },
      },
      {
        label: { ja: "通貨として不安定なので却下", en: "Reject it as an unstable currency" },
        result: {
          ja: "芋通貨は見送られました。陛下は「では次は玉ねぎで」と早くも次案を練っておられます。",
          en: "Potato currency was shelved. His Majesty is already drafting a new proposal involving onions.",
        },
        changes: { treasury: 4, villagerTrust: -4, chaos: -1 },
      },
    ],
  },
];

const statKeys = ["worldPeace", "heroTrust", "monsterTrust", "villagerTrust", "treasury", "bureauTrust", "chaos"];
const statNames = {
  worldPeace: { ja: "平和", en: "Peace" },
  heroTrust: { ja: "勇者", en: "Heroes" },
  monsterTrust: { ja: "魔物", en: "Monsters" },
  villagerTrust: { ja: "村人", en: "Villagers" },
  treasury: { ja: "財政", en: "Funds" },
  bureauTrust: { ja: "役所", en: "Office" },
  chaos: { ja: "混乱", en: "Chaos" },
};

let language = navigator.language.toLowerCase().startsWith("ja") ? "ja" : "en";
let currentCase = 0;
let stats = createInitialStats();
let answered = false;
let selectedOptionIndex = null;
let transitioning = false;

const CASE_TRANSITION_DELAY_MS = 260;
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

const elements = {
  intro: document.querySelector("#intro"),
  demo: document.querySelector("#demo"),
  final: document.querySelector("#final"),
  languageButton: document.querySelector("#languageButton"),
  startButton: document.querySelector("#startButton"),
  nextButton: document.querySelector("#nextButton"),
  restartButton: document.querySelector("#restartButton"),
  progressLabel: document.querySelector("#progressLabel"),
  progressBar: document.querySelector("#progressBar"),
  caseCard: document.querySelector("#caseCard"),
  caseCategory: document.querySelector("#caseCategory"),
  caseNumber: document.querySelector("#caseNumber"),
  caseImage: document.querySelector("#caseImage"),
  caseApplicant: document.querySelector("#caseApplicant"),
  caseTitle: document.querySelector("#caseTitle"),
  caseBody: document.querySelector("#caseBody"),
  options: document.querySelector("#options"),
  resultPanel: document.querySelector("#resultPanel"),
  resultText: document.querySelector("#resultText"),
  resultChanges: document.querySelector("#resultChanges"),
  rankLetter: document.querySelector("#rankLetter"),
  finalMessage: document.querySelector("#finalMessage"),
  stampSound: document.querySelector("#stampSound"),
  pageSound: document.querySelector("#pageSound"),
};

function transitionDelay() {
  return motionPreference.matches ? 0 : CASE_TRANSITION_DELAY_MS;
}

function playAudio(audio) {
  audio.currentTime = 0;
  void audio.play().catch(() => {});
}

function animateIn(element, className) {
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
  element.addEventListener("animationend", () => element.classList.remove(className), { once: true });
}

function createInitialStats() {
  return {
    worldPeace: 50,
    heroTrust: 50,
    monsterTrust: 50,
    villagerTrust: 50,
    treasury: 50,
    bureauTrust: 50,
    chaos: 20,
  };
}

function localize(value) {
  return value[language];
}

function applyLanguage() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (typeof copy[language][key] === "string") node.textContent = copy[language][key];
  });
  elements.languageButton.textContent = language === "ja" ? "EN" : "日本語";
  elements.languageButton.setAttribute("aria-label", language === "ja" ? "Switch to English" : "日本語に切り替える");
  document.title = language === "ja" ? "異世界役所｜無料窓口体験" : "Isekai City Hall | Free Desk Trial";
  document.querySelector(".app-store-button").href = APP_STORE_URL;
  if (!elements.demo.hidden) renderCase(false);
  if (!elements.final.hidden) renderFinal();
}

function renderStats(changedKeys = []) {
  statKeys.forEach((key) => {
    const number = document.querySelector(`#stat-${key}`);
    number.textContent = String(stats[key]);
    const parent = number.parentElement;
    parent.classList.remove("stat--pulse");
    if (changedKeys.includes(key)) {
      void parent.offsetWidth;
      parent.classList.add("stat--pulse");
    }
  });
}

function renderCase(resetSelection = true) {
  const item = cases[currentCase];
  if (resetSelection) {
    answered = false;
    selectedOptionIndex = null;
  }
  elements.progressLabel.textContent = copy[language].caseProgress(currentCase + 1, cases.length);
  elements.progressBar.style.width = `${((currentCase + 1) / cases.length) * 100}%`;
  elements.caseCategory.textContent = localize(item.category);
  elements.caseNumber.textContent = copy[language].caseNumber(currentCase + 1);
  elements.caseImage.src = item.image;
  elements.caseImage.alt = localize(item.title);
  elements.caseApplicant.textContent = localize(item.applicant);
  elements.caseTitle.textContent = localize(item.title);
  elements.caseBody.textContent = localize(item.body);
  elements.options.replaceChildren();
  elements.resultPanel.hidden = true;
  elements.nextButton.querySelector("[data-i18n]").textContent =
    currentCase === cases.length - 1 ? copy[language].seeResult : copy[language].nextCase;

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-button";
    button.textContent = localize(option.label);
    button.addEventListener("click", () => chooseOption(index, button));
    if (answered) button.disabled = true;
    if (selectedOptionIndex === index) button.classList.add("option-button--selected");
    elements.options.append(button);
  });

  if (selectedOptionIndex !== null) {
    displayResult(item.options[selectedOptionIndex], false);
  }
}

function chooseOption(index, selectedButton) {
  if (answered) return;
  answered = true;
  selectedOptionIndex = index;
  const option = cases[currentCase].options[index];
  const changedKeys = Object.keys(option.changes);

  elements.options.querySelectorAll("button").forEach((button) => {
    button.disabled = true;
  });
  selectedButton.classList.add("option-button--selected");

  changedKeys.forEach((key) => {
    stats[key] = Math.max(0, Math.min(100, stats[key] + option.changes[key]));
  });
  renderStats(changedKeys);

  displayResult(option, true);
}

function displayResult(option, playSound) {
  elements.resultText.textContent = localize(option.result);
  elements.resultChanges.replaceChildren();
  Object.keys(option.changes).forEach((key) => {
    const change = option.changes[key];
    const chip = document.createElement("span");
    chip.className = `change-chip${change < 0 ? " change-chip--down" : ""}`;
    chip.textContent = `${statNames[key][language]} ${change > 0 ? "+" : ""}${change}`;
    elements.resultChanges.append(chip);
  });
  elements.resultPanel.hidden = false;

  if (playSound) {
    playAudio(elements.stampSound);
    elements.resultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    elements.nextButton.focus({ preventScroll: true });
  }
}

function calculateRank() {
  const trustAverage = (stats.heroTrust + stats.monsterTrust + stats.villagerTrust + stats.bureauTrust) / 4;
  const score = trustAverage + stats.treasury * 0.2 + stats.worldPeace * 0.2 - stats.chaos * 0.35;
  if (score >= 65) return "A";
  if (score >= 61) return "B";
  return "C";
}

function renderFinal() {
  const rank = calculateRank();
  elements.rankLetter.textContent = rank;
  elements.finalMessage.textContent = copy[language].ranks[rank];
}

function startDemo() {
  if (transitioning) return;
  transitioning = true;
  const previousView = elements.intro.hidden ? elements.final : elements.intro;
  previousView.classList.add("view--leaving");
  playAudio(elements.pageSound);

  window.setTimeout(() => {
    previousView.classList.remove("view--leaving");
    currentCase = 0;
    stats = createInitialStats();
    elements.intro.hidden = true;
    elements.final.hidden = true;
    elements.demo.hidden = false;
    renderStats();
    renderCase();
    elements.nextButton.disabled = false;
    animateIn(elements.caseCard, "case-card--entering");
    elements.demo.scrollIntoView({ behavior: "smooth", block: "start" });
    document.querySelector("#demoTitle").focus?.();
    transitioning = false;
  }, transitionDelay());
}

function next() {
  if (!answered || transitioning) return;
  transitioning = true;
  elements.nextButton.disabled = true;
  elements.caseCard.classList.add("case-card--leaving");
  playAudio(elements.pageSound);

  window.setTimeout(() => {
    elements.caseCard.classList.remove("case-card--leaving");
    if (currentCase < cases.length - 1) {
      currentCase += 1;
      renderCase();
      elements.nextButton.disabled = false;
      animateIn(elements.caseCard, "case-card--entering");
      document.querySelector("#caseCard").scrollIntoView({ behavior: "smooth", block: "start" });
      transitioning = false;
      return;
    }
    elements.demo.hidden = true;
    elements.final.hidden = false;
    renderFinal();
    animateIn(elements.final, "view--entering");
    elements.final.scrollIntoView({ behavior: "smooth", block: "start" });
    transitioning = false;
  }, transitionDelay());
}

elements.languageButton.addEventListener("click", () => {
  language = language === "ja" ? "en" : "ja";
  applyLanguage();
});
elements.startButton.addEventListener("click", startDemo);
elements.nextButton.addEventListener("click", next);
elements.restartButton.addEventListener("click", startDemo);

applyLanguage();
