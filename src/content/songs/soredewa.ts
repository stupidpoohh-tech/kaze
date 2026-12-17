import type { Song } from "../types";

/** User-supplied study material; keep IDs stable for saved ink. */
export const soredewa: Song = {
  "id": "lasa-09",
  "title": "それでは、",
  "sections": [
    {
      "startLineId": "l01",
      "title": "1절 · 01–08"
    },
    {
      "startLineId": "l09",
      "title": "2절 · 09–16"
    },
    {
      "startLineId": "l17",
      "title": "마지막 절 · 17–24"
    }
  ],
  "lines": [
    {
      "id": "l01",
      "tokens": [
        {
          "id": "w0",
          "form": "あたたかな{日差|ひざ}し",
          "meaning": "～な + 명사 · ~한 명사"
        },
        {
          "id": "p1",
          "plain": "に"
        }
      ],
      "pronunciation": "아타타카나 히자시니",
      "translation": "따스한 햇살에",
      "grammar": [
        {
          "id": "g1",
          "target": "あたたかな日差し",
          "title": "～な + 명사 · ~한 명사",
          "explanation": "な형용사가 명사를 꾸밀 때 な를 붙입니다. あたたかな日差し, 真っ直ぐな小径. 暖かい日差し와 유사하나 あたたかな는 문학적인 느낌입니다.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l02",
      "tokens": [
        {
          "id": "w0",
          "form": "ひれ{伏|ふ}すとき",
          "meaning": "～とき · ~할 때, ~했을 때"
        }
      ],
      "pronunciation": "히레후스 토키",
      "translation": "몸을 엎드릴 때",
      "grammar": [
        {
          "id": "g2",
          "target": "ひれ伏すとき",
          "title": "～とき · ~할 때, ~했을 때",
          "explanation": "행동·상황 시점. ひれ伏すとき, 行くとき, 行ったとき, 子供のとき. 동사 보통형＋とき, 명사＋のとき.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l03",
      "tokens": [
        {
          "id": "p0",
          "plain": "あなたは"
        },
        {
          "id": "w1",
          "form": "{揺|ゆ}らめく",
          "meaning": "동사 + 명사 · ~하는 명사"
        }
      ],
      "pronunciation": "아나타와 유라메쿠",
      "translation": "당신은 흔들리는",
      "grammar": [
        {
          "id": "g3",
          "target": "揺らめく",
          "title": "동사 + 명사 · ~하는 명사",
          "explanation": "관계대명사 없이 동사가 명사를 바로 꾸밉니다. 揺らめくわたし, 待つ丘, 行き着く場所.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l04",
      "tokens": [
        {
          "id": "p0",
          "plain": "わたしを"
        },
        {
          "id": "w1",
          "form": "{導|みちび}いた",
          "meaning": "～た · 동사의 과거형"
        }
      ],
      "pronunciation": "와타시오 미치비이타",
      "translation": "나를 이끌어 주었어",
      "grammar": [
        {
          "id": "g4",
          "target": "導いた",
          "title": "～た · 동사의 과거형",
          "explanation": "완료된 행동이나 과거 상태. 導く→導いた, 口づける→口づけた. 荒んだ地, 曲がりくねった坂道처럼 명사도 수식합니다.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l05",
      "tokens": [
        {
          "id": "w0",
          "form": "なにもない{荒野|こうや}",
          "meaning": "何も～ない · 아무것도 ~하지 않는다"
        },
        {
          "id": "p1",
          "plain": "は"
        }
      ],
      "pronunciation": "나니모 나이 코오야와",
      "translation": "아무것도 없는 황야는",
      "grammar": [
        {
          "id": "g5",
          "target": "なにもない荒野",
          "title": "何も～ない · 아무것도 ~하지 않는다",
          "explanation": "何＋も＋부정. 何もない, 何もない荒野, 何も持ってない. 帰ろう의 표현과 연결됩니다.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l06",
      "tokens": [
        {
          "id": "p0",
          "plain": "このわたしは"
        }
      ],
      "pronunciation": "코노 와타시와",
      "translation": "바로 이 나는",
      "grammar": []
    },
    {
      "id": "l07",
      "tokens": [
        {
          "id": "w0",
          "form": "ありあまるほどの",
          "meaning": "～ほど · ~할 정도로, ~만큼"
        }
      ],
      "pronunciation": "아리아마루 호도노",
      "translation": "넘쳐날 정도로 풍성한",
      "grammar": [
        {
          "id": "g6",
          "target": "ありあまるほどの",
          "title": "～ほど · ~할 정도로, ~만큼",
          "explanation": "정도를 나타냅니다. ありあまるほど, 死ぬほど, 泣きたいほど. 명사를 꾸미면 ほどの(ありあまるほどの果実).",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l08",
      "tokens": [
        {
          "id": "w0",
          "form": "{果実|かじつ}に",
          "meaning": "～に · 행동의 대상"
        },
        {
          "id": "w1",
          "form": "{口|くち}づけた",
          "meaning": "～た · 동사의 과거형"
        }
      ],
      "pronunciation": "카지츠니 쿠치즈케타",
      "translation": "열매에 입을 맞추었어",
      "grammar": [
        {
          "id": "g7",
          "target": "果実に",
          "title": "～に · 행동의 대상",
          "explanation": "행동이 향하는 대상. 果実に口づける, 友達に会う, 太陽に叫ぶ. 한국어의 ‘에’, ‘에게’, ‘을·를’ 등으로 번역합니다.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g4",
          "target": "口づけた",
          "title": "～た · 동사의 과거형",
          "explanation": "완료된 행동이나 과거 상태. 導く→導いた, 口づける→口づけた. 荒んだ地, 曲がりくねった坂道처럼 명사도 수식합니다.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l09",
      "tokens": [
        {
          "id": "p0",
          "plain": "{愛|あい}が"
        },
        {
          "id": "w1",
          "form": "ただ",
          "meaning": "ただ · 그저, 오직"
        }
      ],
      "pronunciation": "아이가 타다",
      "translation": "사랑이 그저",
      "grammar": [
        {
          "id": "g8",
          "target": "ただ",
          "title": "ただ · 그저, 오직",
          "explanation": "다른 조건 없이 특정 행동·상태에 집중. 愛がただ待つ, ただ信じる, ただ歩く.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l10",
      "tokens": [
        {
          "id": "p0",
          "plain": "{大|おお}きなその{手|て}を"
        },
        {
          "id": "w1",
          "form": "{広|ひろ}げ",
          "meaning": "동사의 연용형 · ~하고, ~하며"
        },
        {
          "id": "w2",
          "form": "{待|ま}つ{丘|おか}",
          "meaning": "동사 + 명사 · ~하는 명사"
        },
        {
          "id": "p3",
          "plain": "は"
        }
      ],
      "pronunciation": "오오키나 소노 테오 히로게 마츠 오카와",
      "translation": "그 커다란 손을 펼치고 기다리는 언덕은",
      "grammar": [
        {
          "id": "g9",
          "target": "広げ",
          "title": "동사의 연용형 · ~하고, ~하며",
          "explanation": "ます형 어간으로 연결. 広げる→広げ. 手を広げ待つ는 手を広げて待つ와 같은 구조이며 시·가사에서 쓰입니다.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g3",
          "target": "待つ丘",
          "title": "동사 + 명사 · ~하는 명사",
          "explanation": "관계대명사 없이 동사가 명사를 바로 꾸밉니다. 揺らめくわたし, 待つ丘, 行き着く場所.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l11",
      "tokens": [
        {
          "id": "p0",
          "plain": "まだまだ"
        }
      ],
      "pronunciation": "마다마다",
      "translation": "아직도",
      "grammar": []
    },
    {
      "id": "l12",
      "tokens": [
        {
          "id": "p0",
          "plain": "{靄|もや}が"
        },
        {
          "id": "w1",
          "form": "{邪魔|じゃま}をするけれど",
          "meaning": "～けれど · ~하지만, ~인데"
        }
      ],
      "pronunciation": "모야가 자마오 스루케레도",
      "translation": "안개가 앞을 가로막고 있지만",
      "grammar": [
        {
          "id": "g10",
          "target": "邪魔をするけれど",
          "title": "～けれど · ~하지만, ~인데",
          "explanation": "앞뒤 대조. 邪魔をするけれど, 会いたいけれど, 難しいけれど. けれども→けれど→けど(회화적).",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l13",
      "tokens": [
        {
          "id": "p0",
          "plain": "{秋風|あきかぜ}が"
        }
      ],
      "pronunciation": "아키카제가",
      "translation": "가을바람이",
      "grammar": []
    },
    {
      "id": "l14",
      "tokens": [
        {
          "id": "w0",
          "form": "{雪|ゆき}にかき{消|け}されて",
          "meaning": "～される · 수동형"
        }
      ],
      "pronunciation": "유키니 카키케사레테",
      "translation": "눈에 뒤덮여 지워지고",
      "grammar": [
        {
          "id": "g11",
          "target": "雪にかき消されて",
          "title": "～される · 수동형",
          "explanation": "다른 대상의 영향을 받음. かき消す→かき消される→かき消されて. 雪にかき消される에서 に는 영향을 주는 대상.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l15",
      "tokens": [
        {
          "id": "w0",
          "form": "{荒|すさ}んだ",
          "meaning": "～た · 동사의 과거형"
        },
        {
          "id": "p1",
          "plain": "この{地|ち}に"
        }
      ],
      "pronunciation": "스산다 코노 치니",
      "translation": "황폐해진 이 땅에",
      "grammar": [
        {
          "id": "g4",
          "target": "荒んだ",
          "title": "～た · 동사의 과거형",
          "explanation": "완료된 행동이나 과거 상태. 導く→導いた, 口づける→口づけた. 荒んだ地, 曲がりくねった坂道처럼 명사도 수식합니다.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l16",
      "tokens": [
        {
          "id": "w0",
          "form": "もうすぐ",
          "meaning": "もうすぐ · 곧, 머지않아"
        },
        {
          "id": "p1",
          "plain": "{春|はる}が{来|く}る"
        }
      ],
      "pronunciation": "모오스구 하루가 쿠루",
      "translation": "머지않아 봄이 찾아올 거야",
      "grammar": [
        {
          "id": "g12",
          "target": "もうすぐ",
          "title": "もうすぐ · 곧, 머지않아",
          "explanation": "가까운 미래. もうすぐ春が来る, もうすぐ終わる, もうすぐ着く.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l17",
      "tokens": [
        {
          "id": "w0",
          "form": "{真|ま}っ{直|す}ぐな{小径|こみち}",
          "meaning": "～な + 명사 · ~한 명사"
        }
      ],
      "pronunciation": "맛스구나 코미치",
      "translation": "곧게 뻗은 오솔길",
      "grammar": [
        {
          "id": "g1",
          "target": "真っ直ぐな小径",
          "title": "～な + 명사 · ~한 명사",
          "explanation": "な형용사가 명사를 꾸밀 때 な를 붙입니다. あたたかな日差し, 真っ直ぐな小径. 暖かい日差し와 유사하나 あたたかな는 문학적인 느낌입니다.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l18",
      "tokens": [
        {
          "id": "w0",
          "form": "{曲|ま}がりくねった{坂道|さかみち}",
          "meaning": "～た · 동사의 과거형 / ～くねる · 구불구불하게 ~하다"
        }
      ],
      "pronunciation": "마가리쿠넷타 사카미치",
      "translation": "굽이굽이 굽은 비탈길",
      "grammar": [
        {
          "id": "g4",
          "target": "曲がりくねった坂道",
          "title": "～た · 동사의 과거형",
          "explanation": "완료된 행동이나 과거 상태. 導く→導いた, 口づける→口づけた. 荒んだ地, 曲がりくねった坂道처럼 명사도 수식합니다.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g13",
          "target": "曲がりくねった坂道",
          "title": "～くねる · 구불구불하게 ~하다",
          "explanation": "다른 동사와 결합해 여러 차례 굽은 형태. 曲がる→曲がりくねる→曲がりくねった. 曲がりくねる는 복합동사.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l19",
      "tokens": [
        {
          "id": "w0",
          "form": "いつか",
          "meaning": "いつか · 언젠가"
        },
        {
          "id": "w1",
          "form": "{行|い}き{着|つ}く",
          "meaning": "동사 + 명사 · ~하는 명사"
        }
      ],
      "pronunciation": "이츠카 이키츠쿠",
      "translation": "언젠가 다다르게 될",
      "grammar": [
        {
          "id": "g14",
          "target": "いつか",
          "title": "いつか · 언젠가",
          "explanation": "특정하지 않은 미래 시점. いつ→いつか, いつでも, いつまでも. いつか行き着く場所.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g3",
          "target": "行き着く",
          "title": "동사 + 명사 · ~하는 명사",
          "explanation": "관계대명사 없이 동사가 명사를 바로 꾸밉니다. 揺らめくわたし, 待つ丘, 行き着く場所.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l20",
      "tokens": [
        {
          "id": "p0",
          "plain": "{場所|ばしょ}は"
        },
        {
          "id": "w1",
          "form": "たった{一|ひと}つだけ",
          "meaning": "たった～だけ · 단지 ~뿐"
        }
      ],
      "pronunciation": "바쇼와 탓타 히토츠다케",
      "translation": "장소는 오직 단 한 곳뿐",
      "grammar": [
        {
          "id": "g15",
          "target": "たった一つだけ",
          "title": "たった～だけ · 단지 ~뿐",
          "explanation": "수량·대상의 제한 강조. 一つ→一つだけ→たった一つだけ. たった一人, たった一日.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l21",
      "tokens": [
        {
          "id": "w0",
          "form": "{会|あ}いに{行|い}く",
          "meaning": "ます형 어간 + に行く · ~하러 가다"
        }
      ],
      "pronunciation": "아이니 이쿠",
      "translation": "만나러 갈게",
      "grammar": [
        {
          "id": "g16",
          "target": "会いに行く",
          "title": "ます형 어간 + に行く · ~하러 가다",
          "explanation": "이동의 목적. 会う→会い＋に行く, 食べに行く, 見に行く, 遊びに行く. 会いたい, 会える, 会えない, 会いに行こう와 함께 비교하세요.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l22",
      "tokens": [
        {
          "id": "p0",
          "plain": "{幾重|いくえ}の{闇|やみ}を"
        },
        {
          "id": "w1",
          "form": "{超|こ}えて",
          "meaning": "～て · ~한 채로, ~하고"
        }
      ],
      "pronunciation": "이쿠에노 야미오 코에테",
      "translation": "겹겹의 어둠을 넘어",
      "grammar": [
        {
          "id": "g17",
          "target": "超えて",
          "title": "～て · ~한 채로, ~하고",
          "explanation": "앞선 상태를 유지하며 뒤 행동을 이어 갑니다. 闇を超えて, 微笑みを湛えて. 微笑み湛えて会いに行く.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l23",
      "tokens": [
        {
          "id": "p0",
          "plain": "{微笑|ほほえ}み"
        },
        {
          "id": "w1",
          "form": "{湛|たた}えて",
          "meaning": "～て · ~한 채로, ~하고"
        }
      ],
      "pronunciation": "호호에미 타타에테",
      "translation": "미소를 머금은 채",
      "grammar": [
        {
          "id": "g17",
          "target": "湛えて",
          "title": "～て · ~한 채로, ~하고",
          "explanation": "앞선 상태를 유지하며 뒤 행동을 이어 갑니다. 闇を超えて, 微笑みを湛えて. 微笑み湛えて会いに行く.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l24",
      "tokens": [
        {
          "id": "w0",
          "form": "それでは",
          "meaning": "それでは · 그럼, 그러면"
        },
        {
          "id": "p1",
          "plain": "、"
        },
        {
          "id": "w2",
          "form": "お{元気|げんき}で",
          "meaning": "お元気で · 잘 지내세요"
        }
      ],
      "pronunciation": "소레데와 오겐키데",
      "translation": "그럼, 부디 잘 지내세요",
      "grammar": [
        {
          "id": "g18",
          "target": "それでは",
          "title": "それでは · 그럼, 그러면",
          "explanation": "대화 마무리나 다음 행동으로 넘어갑니다. それでは、また明日, それでは、失礼します. 회화체는 それじゃ.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g19",
          "target": "お元気で",
          "title": "お元気で · 잘 지내세요",
          "explanation": "헤어질 때 평안과 건강을 바라는 정중한 인사. 元気→お元気. それでは、お元気で.",
          "triggers": [
            "w2"
          ]
        }
      ]
    }
  ]
};
