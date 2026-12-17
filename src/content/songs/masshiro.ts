import type { Song } from "../types";

/** User-supplied study material; keep IDs stable for saved ink. */
export const masshiro: Song = {
  "id": "pre-prema-07",
  "title": "真っ白",
  "sections": [
    {
      "startLineId": "l01",
      "title": "1절"
    },
    {
      "startLineId": "l05",
      "title": "프리코러스"
    },
    {
      "startLineId": "l09",
      "title": "후렴"
    },
    {
      "startLineId": "l13",
      "title": "1절 반복"
    },
    {
      "startLineId": "l17",
      "title": "반복"
    },
    {
      "startLineId": "l21",
      "title": "아웃트로"
    }
  ],
  "lines": [
    {
      "id": "l01",
      "tokens": [
        {
          "id": "w0",
          "form": "{真|ま}っ{白|しろ}な",
          "meaning": "真っ～／真～ · 완전히, 아주 ~한 / ～な＋명사 · ~한 명사"
        },
        {
          "id": "p1",
          "plain": "{心|こころ}に"
        },
        {
          "id": "w2",
          "form": "{惹|ひ}かれ",
          "meaning": "～に～れる／られる · 수동형 / 연용형 · ~하고, ~되어"
        }
      ],
      "pronunciation": "맛시로나 코코로니 히카레",
      "translation": "새하얀 마음에 이끌려",
      "grammar": [
        {
          "id": "g1",
          "target": "真っ白な",
          "title": "真っ～／真～ · 완전히, 아주 ~한",
          "explanation": "강조 접두어. 白→真っ白, 黒→真っ黒, 赤→真っ赤, 新しい→真新しい(まあたらしい).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g2",
          "target": "真っ白な",
          "title": "～な＋명사 · ~한 명사",
          "explanation": "な형용사가 명사를 수식. 真っ白な心, 真っ黒なところ. い형용사는 真新しい風처럼 な 없이 수식.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g3",
          "target": "惹かれ",
          "title": "～に～れる／られる · 수동형",
          "explanation": "惹く→惹かれる, 抱く→抱かれる, ぶち抜く→ぶち抜かれる. 영향을 주는 대상에 に.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g4",
          "target": "惹かれ",
          "title": "연용형 · ~하고, ~되어",
          "explanation": "惹かれる→惹かれ, ぶち抜かれる→ぶち抜かれ. 회화에서는 惹かれて 등 て형 사용.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l02",
      "tokens": [
        {
          "id": "w0",
          "form": "{真実|しんじつ}を",
          "meaning": "～を＋이동 동사 · ~을, ~속을"
        },
        {
          "id": "w1",
          "form": "さまよえば",
          "meaning": "～を＋이동 동사 · ~을, ~속을 / ～ば · ~하면"
        }
      ],
      "pronunciation": "신지츠오 사마요에바",
      "translation": "진실 속을 헤매다 보면",
      "grammar": [
        {
          "id": "g5",
          "target": "真実を／さまよえば",
          "title": "～を＋이동 동사 · ~을, ~속을",
          "explanation": "真実をさまよう, 街を歩く, 空を飛ぶ. 이동 경로를 표시.",
          "triggers": [
            "w0",
            "w1"
          ]
        },
        {
          "id": "g6",
          "target": "さまよえば",
          "title": "～ば · ~하면",
          "explanation": "さまよう→さまよえば, 行けば, 見れば.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l03",
      "tokens": [
        {
          "id": "w0",
          "form": "{真|ま}っ{黒|くろ}な",
          "meaning": "真っ～／真～ · 완전히, 아주 ~한 / ～な＋명사 · ~한 명사"
        },
        {
          "id": "p1",
          "plain": "ところは"
        },
        {
          "id": "w2",
          "form": "ぶち{抜|ぬ}かれ",
          "meaning": "～に～れる／られる · 수동형 / 연용형 · ~하고, ~되어"
        }
      ],
      "pronunciation": "맛쿠로나 토코로와 부치누카레",
      "translation": "새까만 부분은 뚫려 버리고",
      "grammar": [
        {
          "id": "g1",
          "target": "真っ黒な",
          "title": "真っ～／真～ · 완전히, 아주 ~한",
          "explanation": "강조 접두어. 白→真っ白, 黒→真っ黒, 赤→真っ赤, 新しい→真新しい(まあたらしい).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g2",
          "target": "真っ黒な",
          "title": "～な＋명사 · ~한 명사",
          "explanation": "な형용사가 명사를 수식. 真っ白な心, 真っ黒なところ. い형용사는 真新しい風처럼 な 없이 수식.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g3",
          "target": "ぶち抜かれ",
          "title": "～に～れる／られる · 수동형",
          "explanation": "惹く→惹かれる, 抱く→抱かれる, ぶち抜く→ぶち抜かれる. 영향을 주는 대상에 に.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g4",
          "target": "ぶち抜かれ",
          "title": "연용형 · ~하고, ~되어",
          "explanation": "惹かれる→惹かれ, ぶち抜かれる→ぶち抜かれ. 회화에서는 惹かれて 등 て형 사용.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l04",
      "tokens": [
        {
          "id": "w0",
          "form": "{真|ま}{新|あたら}しい",
          "meaning": "真っ～／真～ · 완전히, 아주 ~한"
        },
        {
          "id": "p1",
          "plain": "{風|かぜ}にまた"
        },
        {
          "id": "w2",
          "form": "{抱|だ}かれた",
          "meaning": "～に～れる／られる · 수동형"
        }
      ],
      "pronunciation": "마아타라시이 카제니 마타 다카레타",
      "translation": "완전히 새로운 바람에 다시 안겼어",
      "grammar": [
        {
          "id": "g1",
          "target": "真新しい",
          "title": "真っ～／真～ · 완전히, 아주 ~한",
          "explanation": "강조 접두어. 白→真っ白, 黒→真っ黒, 赤→真っ赤, 新しい→真新しい(まあたらしい).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g3",
          "target": "抱かれた",
          "title": "～に～れる／られる · 수동형",
          "explanation": "惹く→惹かれる, 抱く→抱かれる, ぶち抜く→ぶち抜かれる. 영향을 주는 대상에 に.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l05",
      "tokens": [
        {
          "id": "w0",
          "form": "{好|す}きだよ",
          "meaning": "～だよ · ~이야"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{好|す}きだけど",
          "meaning": "～だけど · ~이지만"
        }
      ],
      "pronunciation": "스키다요 스키다케도",
      "translation": "좋아해, 좋아하지만",
      "grammar": [
        {
          "id": "g7",
          "target": "好きだよ",
          "title": "～だよ · ~이야",
          "explanation": "사실·감정 전달. 好きだよ, 大丈夫だよ. 好き는 な형용사.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g8",
          "target": "好きだけど",
          "title": "～だけど · ~이지만",
          "explanation": "명사·な형용사＋だけど, 동사·い형용사＋けど. 好きだけど, 会いたいけど.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l06",
      "tokens": [
        {
          "id": "w0",
          "form": "{離|はな}れなくちゃ",
          "meaning": "～なくちゃ · ~해야 한다"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{置|お}いてかなきゃ",
          "meaning": "～なきゃ · ~해야 한다 / ～ていく · ~하고 가다"
        }
      ],
      "pronunciation": "하나레나쿠챠 오이테카나캬",
      "translation": "떠나야 해, 두고 가야 해",
      "grammar": [
        {
          "id": "g9",
          "target": "離れなくちゃ",
          "title": "～なくちゃ · ~해야 한다",
          "explanation": "離れなくてはならない→離れなくちゃ. 行かなくちゃ, 勉強しなくちゃ.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g10",
          "target": "置いてかなきゃ",
          "title": "～なきゃ · ~해야 한다",
          "explanation": "行かなければならない→行かなきゃ. 置いていかなきゃ→置いてかなきゃ.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g11",
          "target": "置いてかなきゃ",
          "title": "～ていく · ~하고 가다",
          "explanation": "置く→置いていく(두고 가다), 連れていく, 持っていく. 置いてくる는 두고 오다.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l07",
      "tokens": [
        {
          "id": "w0",
          "form": "{好|す}きだよ",
          "meaning": "～だよ · ~이야"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{知|し}らんけど",
          "meaning": "知らんけど · 잘 모르겠지만"
        }
      ],
      "pronunciation": "스키다요 시란케도",
      "translation": "좋아해, 잘 모르겠지만",
      "grammar": [
        {
          "id": "g7",
          "target": "好きだよ",
          "title": "～だよ · ~이야",
          "explanation": "사실·감정 전달. 好きだよ, 大丈夫だよ. 好き는 な형용사.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g12",
          "target": "知らんけど",
          "title": "知らんけど · 잘 모르겠지만",
          "explanation": "知らないけど의 방언 표현. 확신이 없거나 말의 무게를 줄임.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l08",
      "tokens": [
        {
          "id": "p0",
          "plain": "{私|わたし}たちもう "
        },
        {
          "id": "w1",
          "form": "そんな{頃|ころ}",
          "meaning": "そんな＋명사 · 그런 ~"
        },
        {
          "id": "p2",
          "plain": "よ"
        }
      ],
      "pronunciation": "와타시타치 모오 손나 코로요",
      "translation": "우리는 이제 그럴 때가 된 거야",
      "grammar": [
        {
          "id": "g13",
          "target": "そんな頃",
          "title": "そんな＋명사 · 그런 ~",
          "explanation": "そんな頃, そんな話, そんな人. こんな, そんな, あんな, どんな.",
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
          "id": "w0",
          "form": "{先|さき}に",
          "meaning": "先に · 먼저, 앞으로"
        },
        {
          "id": "w1",
          "form": "さよならするわ",
          "meaning": "～わ · 문장 끝 조사"
        }
      ],
      "pronunciation": "사키니 사요나라 스루와",
      "translation": "내가 먼저 작별을 고할게",
      "grammar": [
        {
          "id": "g14",
          "target": "先に",
          "title": "先に · 먼저, 앞으로",
          "explanation": "先にさよならする, 先に行く, 先に進む.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g15",
          "target": "さよならするわ",
          "title": "～わ · 문장 끝 조사",
          "explanation": "의사 전달. さよならするわ, もう行くわ, 分かったわ. 억양·지역별 뉘앙스 차이.",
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
          "id": "w0",
          "form": "{悪|わる}いのは",
          "meaning": "～のは · ~한 것은"
        },
        {
          "id": "p1",
          "plain": "そうよいつも"
        },
        {
          "id": "w2",
          "form": "{私|わたし}でいい",
          "meaning": "～でいい · ~이면 된다, ~여도 괜찮다"
        },
        {
          "id": "p3",
          "plain": "の"
        }
      ],
      "pronunciation": "와루이노와 소오요 이츠모 와타시데 이이노",
      "translation": "그래, 잘못한 사람은 언제나 나여도 괜찮아",
      "grammar": [
        {
          "id": "g16",
          "target": "悪いのは",
          "title": "～のは · ~한 것은",
          "explanation": "명사화 の＋は. 悪いのは私, 大切なのは心.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g17",
          "target": "私でいい",
          "title": "～でいい · ~이면 된다, ~여도 괜찮다",
          "explanation": "私でいい, それでいい. 私がいい는 선호를 적극적으로 표현.",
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
          "id": "w0",
          "form": "{先|さき}に",
          "meaning": "先に · 먼저, 앞으로"
        },
        {
          "id": "w1",
          "form": "{進|すす}まなければ",
          "meaning": "～なければ · ~하지 않으면"
        }
      ],
      "pronunciation": "사키니 스스마나케레바",
      "translation": "앞으로 나아가지 않으면",
      "grammar": [
        {
          "id": "g14",
          "target": "先に",
          "title": "先に · 먼저, 앞으로",
          "explanation": "先にさよならする, 先に行く, 先に進む.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g18",
          "target": "進まなければ",
          "title": "～なければ · ~하지 않으면",
          "explanation": "進む→進まない→進まなければ. 뒤에 ならない가 붙으면 의무.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l12",
      "tokens": [
        {
          "id": "p0",
          "plain": "ゴール"
        },
        {
          "id": "w1",
          "form": "できぬ",
          "meaning": "～ぬ · ~하지 않는, ~할 수 없는"
        },
        {
          "id": "w2",
          "form": "ゲームなのよ",
          "meaning": "～なのよ · ~인 거야"
        }
      ],
      "pronunciation": "고오루 데키누 게에무나노요",
      "translation": "결승점에 도달할 수 없는 게임이야",
      "grammar": [
        {
          "id": "g19",
          "target": "できぬ",
          "title": "～ぬ · ~하지 않는, ~할 수 없는",
          "explanation": "出来ない→出来ぬ. 문어적 부정. 変わらぬ, 見えぬ.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g20",
          "target": "ゲームなのよ",
          "title": "～なのよ · ~인 거야",
          "explanation": "명사·な형용사 뒤에서 설명·강조. ゲームだ→ゲームなの→ゲームなのよ.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l13",
      "tokens": [
        {
          "id": "w0",
          "form": "{真|ま}っ{白|しろ}な",
          "meaning": "真っ～／真～ · 완전히, 아주 ~한 / ～な＋명사 · ~한 명사"
        },
        {
          "id": "p1",
          "plain": "{心|こころ}に"
        },
        {
          "id": "w2",
          "form": "{惹|ひ}かれ",
          "meaning": "～に～れる／られる · 수동형 / 연용형 · ~하고, ~되어"
        }
      ],
      "pronunciation": "맛시로나 코코로니 히카레",
      "translation": "새하얀 마음에 이끌려",
      "grammar": [
        {
          "id": "g1",
          "target": "真っ白な",
          "title": "真っ～／真～ · 완전히, 아주 ~한",
          "explanation": "강조 접두어. 白→真っ白, 黒→真っ黒, 赤→真っ赤, 新しい→真新しい(まあたらしい).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g2",
          "target": "真っ白な",
          "title": "～な＋명사 · ~한 명사",
          "explanation": "な형용사가 명사를 수식. 真っ白な心, 真っ黒なところ. い형용사는 真新しい風처럼 な 없이 수식.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g3",
          "target": "惹かれ",
          "title": "～に～れる／られる · 수동형",
          "explanation": "惹く→惹かれる, 抱く→抱かれる, ぶち抜く→ぶち抜かれる. 영향을 주는 대상에 に.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g4",
          "target": "惹かれ",
          "title": "연용형 · ~하고, ~되어",
          "explanation": "惹かれる→惹かれ, ぶち抜かれる→ぶち抜かれ. 회화에서는 惹かれて 등 て형 사용.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l14",
      "tokens": [
        {
          "id": "w0",
          "form": "{真実|しんじつ}を",
          "meaning": "～を＋이동 동사 · ~을, ~속을"
        },
        {
          "id": "w1",
          "form": "さまよえば",
          "meaning": "～を＋이동 동사 · ~을, ~속을 / ～ば · ~하면"
        }
      ],
      "pronunciation": "신지츠오 사마요에바",
      "translation": "진실 속을 헤매다 보면",
      "grammar": [
        {
          "id": "g5",
          "target": "真実を／さまよえば",
          "title": "～を＋이동 동사 · ~을, ~속을",
          "explanation": "真実をさまよう, 街を歩く, 空を飛ぶ. 이동 경로를 표시.",
          "triggers": [
            "w0",
            "w1"
          ]
        },
        {
          "id": "g6",
          "target": "さまよえば",
          "title": "～ば · ~하면",
          "explanation": "さまよう→さまよえば, 行けば, 見れば.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l15",
      "tokens": [
        {
          "id": "w0",
          "form": "{真|ま}っ{黒|くろ}な",
          "meaning": "真っ～／真～ · 완전히, 아주 ~한 / ～な＋명사 · ~한 명사"
        },
        {
          "id": "p1",
          "plain": "ところは"
        },
        {
          "id": "w2",
          "form": "ぶち{抜|ぬ}かれ",
          "meaning": "～に～れる／られる · 수동형 / 연용형 · ~하고, ~되어"
        }
      ],
      "pronunciation": "맛쿠로나 토코로와 부치누카레",
      "translation": "새까만 부분은 뚫려 버리고",
      "grammar": [
        {
          "id": "g1",
          "target": "真っ黒な",
          "title": "真っ～／真～ · 완전히, 아주 ~한",
          "explanation": "강조 접두어. 白→真っ白, 黒→真っ黒, 赤→真っ赤, 新しい→真新しい(まあたらしい).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g2",
          "target": "真っ黒な",
          "title": "～な＋명사 · ~한 명사",
          "explanation": "な형용사가 명사를 수식. 真っ白な心, 真っ黒なところ. い형용사는 真新しい風처럼 な 없이 수식.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g3",
          "target": "ぶち抜かれ",
          "title": "～に～れる／られる · 수동형",
          "explanation": "惹く→惹かれる, 抱く→抱かれる, ぶち抜く→ぶち抜かれる. 영향을 주는 대상에 に.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g4",
          "target": "ぶち抜かれ",
          "title": "연용형 · ~하고, ~되어",
          "explanation": "惹かれる→惹かれ, ぶち抜かれる→ぶち抜かれ. 회화에서는 惹かれて 등 て형 사용.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l16",
      "tokens": [
        {
          "id": "w0",
          "form": "{真|ま}{新|あたら}しい",
          "meaning": "真っ～／真～ · 완전히, 아주 ~한"
        },
        {
          "id": "p1",
          "plain": "{風|かぜ}にまた"
        },
        {
          "id": "w2",
          "form": "{抱|だ}かれた",
          "meaning": "～に～れる／られる · 수동형"
        }
      ],
      "pronunciation": "마아타라시이 카제니 마타 다카레타",
      "translation": "완전히 새로운 바람에 다시 안겼어",
      "grammar": [
        {
          "id": "g1",
          "target": "真新しい",
          "title": "真っ～／真～ · 완전히, 아주 ~한",
          "explanation": "강조 접두어. 白→真っ白, 黒→真っ黒, 赤→真っ赤, 新しい→真新しい(まあたらしい).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g3",
          "target": "抱かれた",
          "title": "～に～れる／られる · 수동형",
          "explanation": "惹く→惹かれる, 抱く→抱かれる, ぶち抜く→ぶち抜かれる. 영향을 주는 대상에 に.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l17",
      "tokens": [
        {
          "id": "w0",
          "form": "{真|ま}っ{白|しろ}な",
          "meaning": "真っ～／真～ · 완전히, 아주 ~한 / ～な＋명사 · ~한 명사"
        },
        {
          "id": "p1",
          "plain": "{心|こころ}に"
        },
        {
          "id": "w2",
          "form": "{惹|ひ}かれ",
          "meaning": "～に～れる／られる · 수동형 / 연용형 · ~하고, ~되어"
        }
      ],
      "pronunciation": "맛시로나 코코로니 히카레",
      "translation": "새하얀 마음에 이끌려",
      "grammar": [
        {
          "id": "g1",
          "target": "真っ白な",
          "title": "真っ～／真～ · 완전히, 아주 ~한",
          "explanation": "강조 접두어. 白→真っ白, 黒→真っ黒, 赤→真っ赤, 新しい→真新しい(まあたらしい).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g2",
          "target": "真っ白な",
          "title": "～な＋명사 · ~한 명사",
          "explanation": "な형용사가 명사를 수식. 真っ白な心, 真っ黒なところ. い형용사는 真新しい風처럼 な 없이 수식.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g3",
          "target": "惹かれ",
          "title": "～に～れる／られる · 수동형",
          "explanation": "惹く→惹かれる, 抱く→抱かれる, ぶち抜く→ぶち抜かれる. 영향을 주는 대상에 に.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g4",
          "target": "惹かれ",
          "title": "연용형 · ~하고, ~되어",
          "explanation": "惹かれる→惹かれ, ぶち抜かれる→ぶち抜かれ. 회화에서는 惹かれて 등 て형 사용.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l18",
      "tokens": [
        {
          "id": "w0",
          "form": "{真実|しんじつ}を",
          "meaning": "～を＋이동 동사 · ~을, ~속을"
        },
        {
          "id": "w1",
          "form": "さまよえば",
          "meaning": "～を＋이동 동사 · ~을, ~속을 / ～ば · ~하면"
        }
      ],
      "pronunciation": "신지츠오 사마요에바",
      "translation": "진실 속을 헤매다 보면",
      "grammar": [
        {
          "id": "g5",
          "target": "真実を／さまよえば",
          "title": "～を＋이동 동사 · ~을, ~속을",
          "explanation": "真実をさまよう, 街を歩く, 空を飛ぶ. 이동 경로를 표시.",
          "triggers": [
            "w0",
            "w1"
          ]
        },
        {
          "id": "g6",
          "target": "さまよえば",
          "title": "～ば · ~하면",
          "explanation": "さまよう→さまよえば, 行けば, 見れば.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l19",
      "tokens": [
        {
          "id": "w0",
          "form": "{真|ま}っ{黒|くろ}な",
          "meaning": "真っ～／真～ · 완전히, 아주 ~한 / ～な＋명사 · ~한 명사"
        },
        {
          "id": "p1",
          "plain": "ところは"
        },
        {
          "id": "w2",
          "form": "ぶち{抜|ぬ}かれ",
          "meaning": "～に～れる／られる · 수동형 / 연용형 · ~하고, ~되어"
        }
      ],
      "pronunciation": "맛쿠로나 토코로와 부치누카레",
      "translation": "새까만 부분은 뚫려 버리고",
      "grammar": [
        {
          "id": "g1",
          "target": "真っ黒な",
          "title": "真っ～／真～ · 완전히, 아주 ~한",
          "explanation": "강조 접두어. 白→真っ白, 黒→真っ黒, 赤→真っ赤, 新しい→真新しい(まあたらしい).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g2",
          "target": "真っ黒な",
          "title": "～な＋명사 · ~한 명사",
          "explanation": "な형용사가 명사를 수식. 真っ白な心, 真っ黒なところ. い형용사는 真新しい風처럼 な 없이 수식.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g3",
          "target": "ぶち抜かれ",
          "title": "～に～れる／られる · 수동형",
          "explanation": "惹く→惹かれる, 抱く→抱かれる, ぶち抜く→ぶち抜かれる. 영향을 주는 대상에 に.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g4",
          "target": "ぶち抜かれ",
          "title": "연용형 · ~하고, ~되어",
          "explanation": "惹かれる→惹かれ, ぶち抜かれる→ぶち抜かれ. 회화에서는 惹かれて 등 て형 사용.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l20",
      "tokens": [
        {
          "id": "w0",
          "form": "{真|ま}{新|あたら}しい",
          "meaning": "真っ～／真～ · 완전히, 아주 ~한"
        },
        {
          "id": "p1",
          "plain": "{風|かぜ}にまた"
        },
        {
          "id": "w2",
          "form": "{抱|だ}かれた",
          "meaning": "～に～れる／られる · 수동형"
        }
      ],
      "pronunciation": "마아타라시이 카제니 마타 다카레타",
      "translation": "완전히 새로운 바람에 다시 안겼어",
      "grammar": [
        {
          "id": "g1",
          "target": "真新しい",
          "title": "真っ～／真～ · 완전히, 아주 ~한",
          "explanation": "강조 접두어. 白→真っ白, 黒→真っ黒, 赤→真っ赤, 新しい→真新しい(まあたらしい).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g3",
          "target": "抱かれた",
          "title": "～に～れる／られる · 수동형",
          "explanation": "惹く→惹かれる, 抱く→抱かれる, ぶち抜く→ぶち抜かれる. 영향을 주는 대상에 に.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l21",
      "tokens": [
        {
          "id": "w0",
          "form": "{好|す}きだよ",
          "meaning": "～だよ · ~이야"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{好|す}きだけど",
          "meaning": "～だけど · ~이지만"
        }
      ],
      "pronunciation": "스키다요 스키다케도",
      "translation": "좋아해, 좋아하지만",
      "grammar": [
        {
          "id": "g7",
          "target": "好きだよ",
          "title": "～だよ · ~이야",
          "explanation": "사실·감정 전달. 好きだよ, 大丈夫だよ. 好き는 な형용사.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g8",
          "target": "好きだけど",
          "title": "～だけど · ~이지만",
          "explanation": "명사·な형용사＋だけど, 동사·い형용사＋けど. 好きだけど, 会いたいけど.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l22",
      "tokens": [
        {
          "id": "w0",
          "form": "{離|はな}れなくちゃ",
          "meaning": "～なくちゃ · ~해야 한다"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{置|お}いてかなきゃ",
          "meaning": "～なきゃ · ~해야 한다 / ～ていく · ~하고 가다"
        }
      ],
      "pronunciation": "하나레나쿠챠 오이테카나캬",
      "translation": "떠나야 해, 두고 가야 해",
      "grammar": [
        {
          "id": "g9",
          "target": "離れなくちゃ",
          "title": "～なくちゃ · ~해야 한다",
          "explanation": "離れなくてはならない→離れなくちゃ. 行かなくちゃ, 勉強しなくちゃ.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g10",
          "target": "置いてかなきゃ",
          "title": "～なきゃ · ~해야 한다",
          "explanation": "行かなければならない→行かなきゃ. 置いていかなきゃ→置いてかなきゃ.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g11",
          "target": "置いてかなきゃ",
          "title": "～ていく · ~하고 가다",
          "explanation": "置く→置いていく(두고 가다), 連れていく, 持っていく. 置いてくる는 두고 오다.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l23",
      "tokens": [
        {
          "id": "w0",
          "form": "{好|す}きだよ",
          "meaning": "～だよ · ~이야"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{知|し}らんけど",
          "meaning": "知らんけど · 잘 모르겠지만"
        }
      ],
      "pronunciation": "스키다요 시란케도",
      "translation": "좋아해, 잘 모르겠지만",
      "grammar": [
        {
          "id": "g7",
          "target": "好きだよ",
          "title": "～だよ · ~이야",
          "explanation": "사실·감정 전달. 好きだよ, 大丈夫だよ. 好き는 な형용사.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g12",
          "target": "知らんけど",
          "title": "知らんけど · 잘 모르겠지만",
          "explanation": "知らないけど의 방언 표현. 확신이 없거나 말의 무게를 줄임.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l24",
      "tokens": [
        {
          "id": "p0",
          "plain": "{私|わたし}たちもう "
        },
        {
          "id": "w1",
          "form": "そんな{頃|ころ}",
          "meaning": "そんな＋명사 · 그런 ~"
        },
        {
          "id": "p2",
          "plain": "よ"
        }
      ],
      "pronunciation": "와타시타치 모오 손나 코로요",
      "translation": "우리는 이제 그럴 때가 된 거야",
      "grammar": [
        {
          "id": "g13",
          "target": "そんな頃",
          "title": "そんな＋명사 · 그런 ~",
          "explanation": "そんな頃, そんな話, そんな人. こんな, そんな, あんな, どんな.",
          "triggers": [
            "w1"
          ]
        }
      ]
    }
  ]
};
