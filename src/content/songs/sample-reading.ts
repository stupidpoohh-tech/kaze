import type { Song } from "../types";

/**
 * 읽기 연습용 샘플. 실제 가사가 아니라 기능 확인을 위해 직접 작성한 예문입니다.
 * 새 곡을 추가할 때 이 파일을 복사해 시작하세요(README 참고).
 */
export const sampleReading: Song = {
  id: "sample-reading",
  title: "읽기 연습용 샘플",
  album: "기능 확인용 예문",
  lines: [
    {
      id: "l01",
      tokens: [
        { id: "mado", form: "{窓|まど}", meaning: "창문" },
        { id: "wo", form: "を", meaning: "~을/를 (목적어 조사)" },
        { id: "aketa", form: "{開|あ}けた", base: "開ける", meaning: "열었다" },
        { punct: "。" },
      ],
      pronunciation: "마도오 아케타.",
      translation: "창문을 열었다.",
      grammar: [
        {
          id: "g-wo",
          triggers: ["wo"],
          target: "〜を",
          span: ["mado", "wo"],
          explanation:
            "を는 동작의 대상을 나타내는 조사로, 한국어 '을/를'에 해당합니다. 글자는 を로 쓰지만 소리는 '오'입니다.",
        },
        {
          id: "g-ta",
          triggers: ["aketa"],
          target: "〜た (과거)",
          explanation: "동사 끝을 〜た로 바꾸면 과거를 나타냅니다. 開ける(열다) → 開けた(열었다).",
        },
      ],
    },
    {
      id: "l02",
      tokens: [
        { id: "kaze", form: "{風|かぜ}", meaning: "바람" },
        { id: "ga", form: "が", meaning: "~이/가 (주어 조사)" },
        { id: "kimochiii", form: "{気|き}{持|も}ちいい", meaning: "기분 좋다, 상쾌하다" },
        { punct: "。" },
      ],
      pronunciation: "카제가 키모치 이이.",
      translation: "바람이 상쾌하다.",
      grammar: [
        {
          id: "g-kimochiii",
          triggers: ["kimochiii"],
          target: "気持ち + いい",
          explanation:
            "気持ち(기분)와 いい(좋다)가 합쳐진 표현입니다. 몸으로 느끼는 상쾌함이나 편안함을 말할 때 자주 씁니다.",
        },
      ],
    },
    {
      id: "l03",
      tokens: [
        { id: "kinou", form: "{昨日|きのう}", meaning: "어제" },
        { id: "moratta", form: "もらった", base: "もらう", meaning: "받은" },
        { id: "tegami", form: "{手|て}{紙|がみ}", meaning: "편지" },
        { id: "wo", form: "を", meaning: "~을/를 (목적어 조사)" },
        { id: "densha", form: "{電|でん}{車|しゃ}", meaning: "전철, 전차" },
        { id: "no", form: "の", meaning: "~의" },
        { id: "naka", form: "{中|なか}", meaning: "안, 속" },
        { id: "de", form: "で", meaning: "~에서 (장소)" },
        { id: "mou", form: "もう", meaning: "더 (もう一度: 한 번 더)" },
        { id: "ichido", form: "{一|いち}{度|ど}", meaning: "한 번" },
        { id: "yonda", form: "{読|よ}んだ", base: "読む", meaning: "읽었다" },
        { punct: "。" },
      ],
      pronunciation: "키노오 모랏타 테가미오 덴샤노 나카데 모오 이치도 욘다.",
      translation: "어제 받은 편지를 전철 안에서 한 번 더 읽었다.",
      grammar: [
        {
          id: "g-moratta",
          triggers: ["moratta"],
          target: "もらった手紙",
          span: ["moratta", "tegami"],
          explanation:
            "과거형 동사가 명사 바로 앞에 오면 '~한 (명사)'로 꾸며 줍니다. もらった手紙 = 받은 편지.",
        },
        {
          id: "g-no",
          triggers: ["no"],
          target: "電車の中",
          span: ["densha", "no", "naka"],
          explanation: "AのB는 'A의 B'입니다. 電車の中는 '전철(의) 안'이라는 뜻입니다.",
        },
        {
          id: "g-de",
          triggers: ["de"],
          target: "電車の中で",
          span: ["densha", "no", "naka", "de"],
          explanation: "で는 동작이 일어나는 장소 '~에서'를 나타냅니다. 읽은 곳이 전철 안이라는 뜻입니다.",
        },
        {
          id: "g-mouichido",
          triggers: ["mou", "ichido"],
          target: "もう一度",
          span: ["mou", "ichido"],
          explanation:
            "もう와 一度(한 번)를 합쳐 '한 번 더'라는 뜻이 됩니다. 여기서 もう는 '이미'가 아니라 '더'의 뜻입니다.",
        },
        {
          id: "g-nda",
          triggers: ["yonda"],
          target: "〜む → 〜んだ (과거)",
          explanation: "読む처럼 む로 끝나는 동사는 과거형이 〜んだ가 됩니다. 読む(읽다) → 読んだ(읽었다).",
        },
      ],
    },
    {
      id: "l04",
      tokens: [
        { id: "sorosoro", form: "そろそろ", meaning: "슬슬, 이제 곧" },
        { id: "ie", form: "{家|いえ}", meaning: "집" },
        { id: "ni", form: "に", meaning: "~에 (도착점)" },
        { id: "kaerou", form: "{帰|かえ}ろう", base: "帰る", meaning: "돌아가자" },
        { punct: "。" },
      ],
      pronunciation: "소로소로 이에니 카에로오.",
      translation: "슬슬 집에 돌아가자.",
      grammar: [
        {
          id: "g-ni",
          triggers: ["ni"],
          target: "家に帰る",
          span: ["ie", "ni", "kaerou"],
          explanation:
            "に는 움직임이 도착하는 곳(목적지)을 나타냅니다. 家に帰る는 '집에 돌아가다'라는 뜻입니다.",
        },
        {
          id: "g-ou",
          triggers: ["kaerou"],
          target: "〜(よ)う (의지·제안)",
          explanation:
            "帰る를 帰ろう로 바꾸면 '돌아가자'라는 제안이나 '돌아가야지'라는 결심을 나타냅니다. 여기서는 '슬슬 집에 돌아가자'는 제안입니다.",
        },
      ],
    },
    {
      // 1번 소절과 같은 문장이지만 등장 위치가 다르므로 ID를 따로 둡니다(필기도 따로 저장).
      id: "l05",
      tokens: [
        { id: "mado", form: "{窓|まど}", meaning: "창문" },
        { id: "wo", form: "を", meaning: "~을/를 (목적어 조사)" },
        { id: "aketa", form: "{開|あ}けた", base: "開ける", meaning: "열었다" },
        { punct: "。" },
      ],
      pronunciation: "마도오 아케타.",
      translation: "창문을 열었다.",
      grammar: [
        {
          id: "g-ta",
          triggers: ["aketa"],
          target: "〜た (과거)",
          explanation: "동사 끝을 〜た로 바꾸면 과거를 나타냅니다. 開ける(열다) → 開けた(열었다).",
        },
      ],
    },
  ],
};
