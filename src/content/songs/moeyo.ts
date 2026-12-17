import type { Song } from "../types";

/** User-supplied study material; keep IDs stable for saved ink. */
export const moeyo: Song = {
  "id": "lasa-05",
  "title": "燃えよ",
  "sections": [
    {
      "startLineId": "l01",
      "title": "1절 · 01–08"
    },
    {
      "startLineId": "l09",
      "title": "후렴 · 09–15"
    },
    {
      "startLineId": "l16",
      "title": "2절 · 16–19"
    },
    {
      "startLineId": "l20",
      "title": "후렴 반복 · 20–26"
    },
    {
      "startLineId": "l27",
      "title": "브리지 · 27–32"
    },
    {
      "startLineId": "l33",
      "title": "마지막 후렴 · 33–40"
    }
  ],
  "lines": [
    {
      "id": "l01",
      "tokens": [
        {
          "id": "w0",
          "form": "しょげた{顔|かお}",
          "meaning": "동사의 과거형 + 명사 · ~한 명사"
        },
        {
          "id": "p1",
          "plain": "をひっさげて"
        }
      ],
      "pronunciation": "쇼게타 카오오 힛사게테",
      "translation": "풀이 죽은 얼굴을 하고",
      "grammar": [
        {
          "id": "g1",
          "target": "しょげた顔",
          "title": "동사의 과거형 + 명사 · ~한 명사",
          "explanation": "동사가 명사를 직접 수식합니다. しょげる→しょげた→しょげた顔(풀이 죽은 얼굴). 疲れた人, 笑った顔.",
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
          "id": "p0",
          "plain": "{石|いし}ころを{蹴|け}っ{飛|と}ばして"
        }
      ],
      "pronunciation": "이시코로오 켓토바시테",
      "translation": "작은 돌멩이를 걷어차며",
      "grammar": []
    },
    {
      "id": "l03",
      "tokens": [
        {
          "id": "p0",
          "plain": "{太陽|たいよう}が"
        },
        {
          "id": "w1",
          "form": "{泣|な}いてる",
          "meaning": "～ている · ~하고 있다"
        },
        {
          "id": "p2",
          "plain": "よ"
        }
      ],
      "pronunciation": "타이요오가 나이테루요",
      "translation": "태양이 울고 있어",
      "grammar": [
        {
          "id": "g2",
          "target": "泣いてる",
          "title": "～ている · ~하고 있다",
          "explanation": "진행·상태의 지속. 泣く→泣いている→泣いてる(い 생략). 太陽が泣いてるよ.",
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
          "plain": "ほら"
        },
        {
          "id": "w1",
          "form": "{見上|みあ}げてみて",
          "meaning": "～てみる · 한번 ~해 보다"
        }
      ],
      "pronunciation": "호라 미아게테 미테",
      "translation": "자, 한번 올려다봐",
      "grammar": [
        {
          "id": "g3",
          "target": "見上げてみて",
          "title": "～てみる · 한번 ~해 보다",
          "explanation": "시험 삼아 행동합니다. 見る→見てみる, 見上げる→見上げてみる→見上げてみて. 食べてみる, 使ってみる, 話してみる. 見てほしい(봐 주었으면 좋겠다)와 비교하세요.",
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
          "form": "ほんとは",
          "meaning": "주요 회화체와 생략"
        },
        {
          "id": "w1",
          "form": "{君|きみ}の{中|なか}で",
          "meaning": "～の中で · ~안에서"
        }
      ],
      "pronunciation": "혼토와 키미노 나카데",
      "translation": "사실은 네 안에서",
      "grammar": [
        {
          "id": "g21",
          "target": "ほんとは",
          "title": "주요 회화체와 생략",
          "explanation": "ほんとは＝本当は, 泣いてる＝泣いている, ええ＝いい, かもね＝かもしれないね, マジで＝本当に, この風のって＝この風に乗って.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g4",
          "target": "君の中で",
          "title": "～の中で · ~안에서",
          "explanation": "행동이나 상태가 발생하는 범위. 君の中で, 家の中で, 心の中で. 君の中でくすぶる光.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l06",
      "tokens": [
        {
          "id": "p0",
          "plain": "くすぶる{熱|あつ}い{光|ひかり}"
        }
      ],
      "pronunciation": "쿠스부루 아츠이 히카리",
      "translation": "아직 타오르지 못한 뜨거운 빛",
      "grammar": []
    },
    {
      "id": "l07",
      "tokens": [
        {
          "id": "p0",
          "plain": "{太陽|たいよう}に"
        },
        {
          "id": "w1",
          "form": "{叫|さけ}ぼうよ",
          "meaning": "의지형 + よ · ~하자"
        }
      ],
      "pronunciation": "타이요오니 사케보오요",
      "translation": "태양을 향해 외쳐 보자",
      "grammar": [
        {
          "id": "g5",
          "target": "叫ぼうよ",
          "title": "의지형 + よ · ~하자",
          "explanation": "의지나 제안을 나타냅니다. 叫ぶ→叫ぼう→叫ぼうよ. 行こうよ, 帰ろうよ, 話そうよ. 行こうか(갈까?), 行ってみよう(한번 가 보자)와 비교하세요.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l08",
      "tokens": [
        {
          "id": "p0",
          "plain": "ほら"
        },
        {
          "id": "w1",
          "form": "{見上|みあ}げてみて",
          "meaning": "～てみる · 한번 ~해 보다"
        }
      ],
      "pronunciation": "호라 미아게테 미테",
      "translation": "자, 한번 올려다봐",
      "grammar": [
        {
          "id": "g3",
          "target": "見上げてみて",
          "title": "～てみる · 한번 ~해 보다",
          "explanation": "시험 삼아 행동합니다. 見る→見てみる, 見上げる→見上げてみる→見上げてみて. 食べてみる, 使ってみる, 話してみる. 見てほしい(봐 주었으면 좋겠다)와 비교하세요.",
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
          "form": "{燃|も}えよ",
          "meaning": "～よ · 문어적 명령형"
        }
      ],
      "pronunciation": "모에요",
      "translation": "타올라라",
      "grammar": [
        {
          "id": "g6",
          "target": "燃えよ",
          "title": "～よ · 문어적 명령형",
          "explanation": "1단 동사는 る를 빼고 ろ 또는 よ를 붙입니다. 燃える→燃えろ／燃えよ, 見る→見ろ／見よ, 生きる→生きろ／生きよ. よ형은 문어적·장엄한 느낌을 줍니다.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l10",
      "tokens": [
        {
          "id": "p0",
          "plain": "あの{空|そら}に"
        },
        {
          "id": "w1",
          "form": "{燃|も}えよ",
          "meaning": "～よ · 문어적 명령형"
        }
      ],
      "pronunciation": "아노 소라니 모에요",
      "translation": "저 하늘을 향해 타올라라",
      "grammar": [
        {
          "id": "g6",
          "target": "燃えよ",
          "title": "～よ · 문어적 명령형",
          "explanation": "1단 동사는 る를 빼고 ろ 또는 よ를 붙입니다. 燃える→燃えろ／燃えよ, 見る→見ろ／見よ, 生きる→生きろ／生きよ. よ형은 문어적·장엄한 느낌을 줍니다.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l11",
      "tokens": [
        {
          "id": "w0",
          "form": "{明日|あした}なんか",
          "meaning": "～なんか · ~따위, ~같은 것"
        },
        {
          "id": "p1",
          "plain": "{来|く}る"
        },
        {
          "id": "w2",
          "form": "と{思|おも}わずに",
          "meaning": "～と思う · ~라고 생각하다 / ～ずに · ~하지 않고"
        },
        {
          "id": "w3",
          "form": "{燃|も}えよ",
          "meaning": "～よ · 문어적 명령형"
        }
      ],
      "pronunciation": "아시타난카 쿠루토 오모와즈니 모에요",
      "translation": "내일 따위가 올 거라고 생각하지 말고 타올라라",
      "grammar": [
        {
          "id": "g7",
          "target": "明日なんか",
          "title": "～なんか · ~따위, ~같은 것",
          "explanation": "대상을 대수롭지 않게 여기거나 강조합니다. 明日なんか. など, なんて와 유사한 회화 표현.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g8",
          "target": "と思わずに",
          "title": "～と思う · ~라고 생각하다",
          "explanation": "생각을 と로 연결합니다. 明日が来る→明日が来ると思う, 来ないと思う, 難しいと思う.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g9",
          "target": "と思わずに",
          "title": "～ずに · ~하지 않고",
          "explanation": "부정 표현. 思う→思わない→思わずに, 食べずに, 見ずに, 考えずに.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g6",
          "target": "燃えよ",
          "title": "～よ · 문어적 명령형",
          "explanation": "1단 동사는 る를 빼고 ろ 또는 よ를 붙입니다. 燃える→燃えろ／燃えよ, 見る→見ろ／見よ, 生きる→生きろ／生きよ. よ형은 문어적·장엄한 느낌을 줍니다.",
          "triggers": [
            "w3"
          ]
        }
      ]
    },
    {
      "id": "l12",
      "tokens": [
        {
          "id": "w0",
          "form": "クールなフリ",
          "meaning": "～ふり · ~하는 척"
        },
        {
          "id": "p1",
          "plain": " もう"
        },
        {
          "id": "w2",
          "form": "ええ",
          "meaning": "주요 회화체와 생략"
        },
        {
          "id": "p3",
          "plain": "よ"
        }
      ],
      "pronunciation": "쿠우루나 후리 모오 에에요",
      "translation": "쿨한 척은 이제 그만해도 돼",
      "grammar": [
        {
          "id": "g10",
          "target": "クールなフリ",
          "title": "～ふり · ~하는 척",
          "explanation": "실제와 다른 상태를 가장합니다. クールなふり, 知らないふり, 寝たふり. ～ふりをする(척하다).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g21",
          "target": "ええ",
          "title": "주요 회화체와 생략",
          "explanation": "ほんとは＝本当は, 泣いてる＝泣いている, ええ＝いい, かもね＝かもしれないね, マジで＝本当に, この風のって＝この風に乗って.",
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
          "form": "{強|つよ}がりも",
          "meaning": "～も · ~도"
        },
        {
          "id": "p1",
          "plain": " もう"
        },
        {
          "id": "w2",
          "form": "ええ",
          "meaning": "주요 회화체와 생략"
        },
        {
          "id": "p3",
          "plain": "よ"
        }
      ],
      "pronunciation": "츠요가리모 모오 에에요",
      "translation": "강한 척하는 것도 이제 그만해도 돼",
      "grammar": [
        {
          "id": "g11",
          "target": "強がりも",
          "title": "～も · ~도",
          "explanation": "동일하거나 추가적인 대상을 포함합니다. 強がりも. クールなフリも、強がりも.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g21",
          "target": "ええ",
          "title": "주요 회화체와 생략",
          "explanation": "ほんとは＝本当は, 泣いてる＝泣いている, ええ＝いい, かもね＝かもしれないね, マジで＝本当に, この風のって＝この風に乗って.",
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
          "form": "{汗|あせ}かいてもええよ",
          "meaning": "～てもいい · ~해도 된다, ~해도 괜찮다"
        }
      ],
      "pronunciation": "아세 카이테모 에에요",
      "translation": "땀을 흘려도 괜찮아",
      "grammar": [
        {
          "id": "g12",
          "target": "汗かいてもええよ",
          "title": "～てもいい · ~해도 된다, ~해도 괜찮다",
          "explanation": "て형＋もいい로 행동을 허용합니다. 汗をかく→汗をかいてもいい, 恥をかく→恥をかいてもいい. ええ＝いい이며 가사는 を를 생략했습니다. 食べてもいい？, 座ってもいい？, 入ってもいい？.",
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
          "form": "{恥|はじ}かいてもええよ",
          "meaning": "～てもいい · ~해도 된다, ~해도 괜찮다"
        }
      ],
      "pronunciation": "하지 카이테모 에에요",
      "translation": "망신을 당해도 괜찮아",
      "grammar": [
        {
          "id": "g12",
          "target": "恥かいてもええよ",
          "title": "～てもいい · ~해도 된다, ~해도 괜찮다",
          "explanation": "て형＋もいい로 행동을 허용합니다. 汗をかく→汗をかいてもいい, 恥をかく→恥をかいてもいい. ええ＝いい이며 가사는 を를 생략했습니다. 食べてもいい？, 座ってもいい？, 入ってもいい？.",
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
          "form": "{簡単|かんたん}じゃないかもね",
          "meaning": "～かも · ～かもしれない의 축약형"
        }
      ],
      "pronunciation": "칸탄쟈 나이카모네",
      "translation": "간단하지는 않을지도 몰라",
      "grammar": [
        {
          "id": "g13",
          "target": "簡単じゃないかもね",
          "title": "～かも · ～かもしれない의 축약형",
          "explanation": "가능성을 나타냅니다. 簡単じゃない→簡単じゃないかもしれない→簡単じゃないかも. 雨が降るかも, 大丈夫かも.",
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
          "id": "p0",
          "plain": "でも"
        },
        {
          "id": "w1",
          "form": "{難|むずか}しくはない",
          "meaning": "～くはない · ~하지는 않다"
        }
      ],
      "pronunciation": "데모 무즈카시쿠와 나이",
      "translation": "하지만 어려운 건 아니야",
      "grammar": [
        {
          "id": "g14",
          "target": "難しくはない",
          "title": "～くはない · ~하지는 않다",
          "explanation": "い형용사의 부정에 は를 넣어 대비·강조합니다. 難しい→難しくない→難しくはない. 帰ろう의 怖くはない와 같습니다.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l18",
      "tokens": [
        {
          "id": "w0",
          "form": "{迷|まよ}いながら",
          "meaning": "～ながら · ~하면서"
        },
        {
          "id": "w1",
          "form": "{探|さが}すの",
          "meaning": "～の · 설명을 나타내는 표현"
        }
      ],
      "pronunciation": "마요이나가라 사가스노",
      "translation": "헤매면서 찾아가는 거야",
      "grammar": [
        {
          "id": "g15",
          "target": "迷いながら",
          "title": "～ながら · ~하면서",
          "explanation": "두 행동이 동시에 이루어짐을 나타냅니다. 동사 ます형 어간＋ながら. 迷いながら探す, 歩きながら話す, 音楽を聴きながら勉強する.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g16",
          "target": "探すの",
          "title": "～の · 설명을 나타내는 표현",
          "explanation": "문장 끝에서 생각이나 상황을 설명합니다. 探す→探すの. 질문 억양이면 ‘찾는 거야?’가 될 수 있습니다.",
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
          "id": "p0",
          "plain": "それはみんな{同|おな}じ"
        }
      ],
      "pronunciation": "소레와 민나 오나지",
      "translation": "그건 모두가 마찬가지야",
      "grammar": []
    },
    {
      "id": "l20",
      "tokens": [
        {
          "id": "w0",
          "form": "{燃|も}えよ",
          "meaning": "～よ · 문어적 명령형"
        }
      ],
      "pronunciation": "모에요",
      "translation": "타올라라",
      "grammar": [
        {
          "id": "g6",
          "target": "燃えよ",
          "title": "～よ · 문어적 명령형",
          "explanation": "1단 동사는 る를 빼고 ろ 또는 よ를 붙입니다. 燃える→燃えろ／燃えよ, 見る→見ろ／見よ, 生きる→生きろ／生きよ. よ형은 문어적·장엄한 느낌을 줍니다.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l21",
      "tokens": [
        {
          "id": "p0",
          "plain": "あの{空|そら}に"
        },
        {
          "id": "w1",
          "form": "{燃|も}えよ",
          "meaning": "～よ · 문어적 명령형"
        }
      ],
      "pronunciation": "아노 소라니 모에요",
      "translation": "저 하늘을 향해 타올라라",
      "grammar": [
        {
          "id": "g6",
          "target": "燃えよ",
          "title": "～よ · 문어적 명령형",
          "explanation": "1단 동사는 る를 빼고 ろ 또는 よ를 붙입니다. 燃える→燃えろ／燃えよ, 見る→見ろ／見よ, 生きる→生きろ／生きよ. よ형은 문어적·장엄한 느낌을 줍니다.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l22",
      "tokens": [
        {
          "id": "w0",
          "form": "{明日|あした}なんか",
          "meaning": "～なんか · ~따위, ~같은 것"
        },
        {
          "id": "p1",
          "plain": "{来|く}る"
        },
        {
          "id": "w2",
          "form": "と{思|おも}わずに",
          "meaning": "～と思う · ~라고 생각하다 / ～ずに · ~하지 않고"
        },
        {
          "id": "w3",
          "form": "{燃|も}えよ",
          "meaning": "～よ · 문어적 명령형"
        }
      ],
      "pronunciation": "아시타난카 쿠루토 오모와즈니 모에요",
      "translation": "내일 따위가 올 거라고 생각하지 말고 타올라라",
      "grammar": [
        {
          "id": "g7",
          "target": "明日なんか",
          "title": "～なんか · ~따위, ~같은 것",
          "explanation": "대상을 대수롭지 않게 여기거나 강조합니다. 明日なんか. など, なんて와 유사한 회화 표현.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g8",
          "target": "と思わずに",
          "title": "～と思う · ~라고 생각하다",
          "explanation": "생각을 と로 연결합니다. 明日が来る→明日が来ると思う, 来ないと思う, 難しいと思う.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g9",
          "target": "と思わずに",
          "title": "～ずに · ~하지 않고",
          "explanation": "부정 표현. 思う→思わない→思わずに, 食べずに, 見ずに, 考えずに.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g6",
          "target": "燃えよ",
          "title": "～よ · 문어적 명령형",
          "explanation": "1단 동사는 る를 빼고 ろ 또는 よ를 붙입니다. 燃える→燃えろ／燃えよ, 見る→見ろ／見よ, 生きる→生きろ／生きよ. よ형은 문어적·장엄한 느낌을 줍니다.",
          "triggers": [
            "w3"
          ]
        }
      ]
    },
    {
      "id": "l23",
      "tokens": [
        {
          "id": "w0",
          "form": "クールなフリ",
          "meaning": "～ふり · ~하는 척"
        },
        {
          "id": "p1",
          "plain": " もう"
        },
        {
          "id": "w2",
          "form": "ええ",
          "meaning": "주요 회화체와 생략"
        },
        {
          "id": "p3",
          "plain": "よ"
        }
      ],
      "pronunciation": "쿠우루나 후리 모오 에에요",
      "translation": "쿨한 척은 이제 그만해도 돼",
      "grammar": [
        {
          "id": "g10",
          "target": "クールなフリ",
          "title": "～ふり · ~하는 척",
          "explanation": "실제와 다른 상태를 가장합니다. クールなふり, 知らないふり, 寝たふり. ～ふりをする(척하다).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g21",
          "target": "ええ",
          "title": "주요 회화체와 생략",
          "explanation": "ほんとは＝本当は, 泣いてる＝泣いている, ええ＝いい, かもね＝かもしれないね, マジで＝本当に, この風のって＝この風に乗って.",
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
          "id": "w0",
          "form": "{強|つよ}がりも",
          "meaning": "～も · ~도"
        },
        {
          "id": "p1",
          "plain": " もう"
        },
        {
          "id": "w2",
          "form": "ええ",
          "meaning": "주요 회화체와 생략"
        },
        {
          "id": "p3",
          "plain": "よ"
        }
      ],
      "pronunciation": "츠요가리모 모오 에에요",
      "translation": "강한 척하는 것도 이제 그만해도 돼",
      "grammar": [
        {
          "id": "g11",
          "target": "強がりも",
          "title": "～も · ~도",
          "explanation": "동일하거나 추가적인 대상을 포함합니다. 強がりも. クールなフリも、強がりも.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g21",
          "target": "ええ",
          "title": "주요 회화체와 생략",
          "explanation": "ほんとは＝本当は, 泣いてる＝泣いている, ええ＝いい, かもね＝かもしれないね, マジで＝本当に, この風のって＝この風に乗って.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l25",
      "tokens": [
        {
          "id": "w0",
          "form": "{汗|あせ}かいてもええよ",
          "meaning": "～てもいい · ~해도 된다, ~해도 괜찮다"
        }
      ],
      "pronunciation": "아세 카이테모 에에요",
      "translation": "땀을 흘려도 괜찮아",
      "grammar": [
        {
          "id": "g12",
          "target": "汗かいてもええよ",
          "title": "～てもいい · ~해도 된다, ~해도 괜찮다",
          "explanation": "て형＋もいい로 행동을 허용합니다. 汗をかく→汗をかいてもいい, 恥をかく→恥をかいてもいい. ええ＝いい이며 가사는 を를 생략했습니다. 食べてもいい？, 座ってもいい？, 入ってもいい？.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l26",
      "tokens": [
        {
          "id": "w0",
          "form": "{恥|はじ}かいてもええよ",
          "meaning": "～てもいい · ~해도 된다, ~해도 괜찮다"
        }
      ],
      "pronunciation": "하지 카이테모 에에요",
      "translation": "망신을 당해도 괜찮아",
      "grammar": [
        {
          "id": "g12",
          "target": "恥かいてもええよ",
          "title": "～てもいい · ~해도 된다, ~해도 괜찮다",
          "explanation": "て형＋もいい로 행동을 허용합니다. 汗をかく→汗をかいてもいい, 恥をかく→恥をかいてもいい. ええ＝いい이며 가사는 を를 생략했습니다. 食べてもいい？, 座ってもいい？, 入ってもいい？.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l27",
      "tokens": [
        {
          "id": "p0",
          "plain": "{確|たし}かなものには Keep, hold on"
        }
      ],
      "pronunciation": "타시카나 모노니와 킵, 홀드 온",
      "translation": "확실한 것은 꽉 붙들고 있어",
      "grammar": []
    },
    {
      "id": "l28",
      "tokens": [
        {
          "id": "w0",
          "form": "なら",
          "meaning": "～なら · ~라면, 그렇다면"
        },
        {
          "id": "p1",
          "plain": "{明日|あした}のことなど No, no baby"
        }
      ],
      "pronunciation": "나라 아시타노 코토나도 노 노 베이비",
      "translation": "그렇다면 내일 일 따위는 생각하지 마, 베이비",
      "grammar": [
        {
          "id": "g17",
          "target": "なら",
          "title": "～なら · ~라면, 그렇다면",
          "explanation": "앞에서 말한 내용을 전제로 조건을 표현합니다. 行くなら, 必要なら, それなら. 가사의 なら는 앞 소절을 이어받습니다.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l29",
      "tokens": [
        {
          "id": "w0",
          "form": "{今日|きょう}だけ",
          "meaning": "～だけ · ~만"
        },
        {
          "id": "p1",
          "plain": "{見|み}つめて Please stay strong"
        }
      ],
      "pronunciation": "쿄오다케 미츠메테 플리즈 스테이 스트롱",
      "translation": "오늘만을 바라보며 굳건하게 있어 줘",
      "grammar": [
        {
          "id": "g18",
          "target": "今日だけ",
          "title": "～だけ · ~만",
          "explanation": "대상이나 범위를 한정합니다. 今日だけ, 自分だけ, 少しだけ.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l30",
      "tokens": [
        {
          "id": "p0",
          "plain": "{毎日|まいにち}が Birthday, we are babies"
        }
      ],
      "pronunciation": "마이니치가 버스데이, 위 아 베이비즈",
      "translation": "매일이 생일이고, 우리는 매일 새로 태어나는 아기들이야",
      "grammar": []
    },
    {
      "id": "l31",
      "tokens": [
        {
          "id": "p0",
          "plain": "あぁ "
        },
        {
          "id": "w1",
          "form": "マジで",
          "meaning": "주요 회화체와 생략"
        },
        {
          "id": "w2",
          "form": "{何|なに}も{怖|こわ}くない",
          "meaning": "何も～ない · 아무것도 ~하지 않는다"
        }
      ],
      "pronunciation": "아아 마지데 나니모 코와쿠나이",
      "translation": "아, 정말 아무것도 두렵지 않아",
      "grammar": [
        {
          "id": "g21",
          "target": "マジで",
          "title": "주요 회화체와 생략",
          "explanation": "ほんとは＝本当は, 泣いてる＝泣いている, ええ＝いい, かもね＝かもしれないね, マジで＝本当に, この風のって＝この風に乗って.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g19",
          "target": "何も怖くない",
          "title": "何も～ない · 아무것도 ~하지 않는다",
          "explanation": "의문사＋も＋부정. 何も怖くない, 何も知らない, 何もいらない.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l32",
      "tokens": [
        {
          "id": "w0",
          "form": "この{風|かぜ}のって",
          "meaning": "주요 회화체와 생략"
        },
        {
          "id": "w1",
          "form": "{進|すす}め",
          "meaning": "5단 동사의 명령형 · ~해라"
        },
        {
          "id": "p2",
          "plain": "{先|さき}へ"
        }
      ],
      "pronunciation": "코노 카제 놋테 스스메 사키에",
      "translation": "이 바람을 타고 앞으로 나아가",
      "grammar": [
        {
          "id": "g21",
          "target": "この風のって",
          "title": "주요 회화체와 생략",
          "explanation": "ほんとは＝本当は, 泣いてる＝泣いている, ええ＝いい, かもね＝かもしれないね, マジで＝本当に, この風のって＝この風に乗って.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g20",
          "target": "進め",
          "title": "5단 동사의 명령형 · ~해라",
          "explanation": "마지막 글자를 え단으로 바꿉니다. 進む→進め, 帰る→帰れ, 踊る→踊れ, 行く→行け.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l33",
      "tokens": [
        {
          "id": "w0",
          "form": "{燃|も}えよ",
          "meaning": "～よ · 문어적 명령형"
        }
      ],
      "pronunciation": "모에요",
      "translation": "타올라라",
      "grammar": [
        {
          "id": "g6",
          "target": "燃えよ",
          "title": "～よ · 문어적 명령형",
          "explanation": "1단 동사는 る를 빼고 ろ 또는 よ를 붙입니다. 燃える→燃えろ／燃えよ, 見る→見ろ／見よ, 生きる→生きろ／生きよ. よ형은 문어적·장엄한 느낌을 줍니다.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l34",
      "tokens": [
        {
          "id": "p0",
          "plain": "あの{空|そら}に"
        },
        {
          "id": "w1",
          "form": "{燃|も}えよ",
          "meaning": "～よ · 문어적 명령형"
        }
      ],
      "pronunciation": "아노 소라니 모에요",
      "translation": "저 하늘을 향해 타올라라",
      "grammar": [
        {
          "id": "g6",
          "target": "燃えよ",
          "title": "～よ · 문어적 명령형",
          "explanation": "1단 동사는 る를 빼고 ろ 또는 よ를 붙입니다. 燃える→燃えろ／燃えよ, 見る→見ろ／見よ, 生きる→生きろ／生きよ. よ형은 문어적·장엄한 느낌을 줍니다.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l35",
      "tokens": [
        {
          "id": "w0",
          "form": "{明日|あした}なんか",
          "meaning": "～なんか · ~따위, ~같은 것"
        },
        {
          "id": "p1",
          "plain": "{来|く}る"
        },
        {
          "id": "w2",
          "form": "と{思|おも}わずに",
          "meaning": "～と思う · ~라고 생각하다 / ～ずに · ~하지 않고"
        },
        {
          "id": "w3",
          "form": "{燃|も}えよ",
          "meaning": "～よ · 문어적 명령형"
        }
      ],
      "pronunciation": "아시타난카 쿠루토 오모와즈니 모에요",
      "translation": "내일 따위가 올 거라고 생각하지 말고 타올라라",
      "grammar": [
        {
          "id": "g7",
          "target": "明日なんか",
          "title": "～なんか · ~따위, ~같은 것",
          "explanation": "대상을 대수롭지 않게 여기거나 강조합니다. 明日なんか. など, なんて와 유사한 회화 표현.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g8",
          "target": "と思わずに",
          "title": "～と思う · ~라고 생각하다",
          "explanation": "생각을 と로 연결합니다. 明日が来る→明日が来ると思う, 来ないと思う, 難しいと思う.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g9",
          "target": "と思わずに",
          "title": "～ずに · ~하지 않고",
          "explanation": "부정 표현. 思う→思わない→思わずに, 食べずに, 見ずに, 考えずに.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g6",
          "target": "燃えよ",
          "title": "～よ · 문어적 명령형",
          "explanation": "1단 동사는 る를 빼고 ろ 또는 よ를 붙입니다. 燃える→燃えろ／燃えよ, 見る→見ろ／見よ, 生きる→生きろ／生きよ. よ형은 문어적·장엄한 느낌을 줍니다.",
          "triggers": [
            "w3"
          ]
        }
      ]
    },
    {
      "id": "l36",
      "tokens": [
        {
          "id": "w0",
          "form": "クールなフリ",
          "meaning": "～ふり · ~하는 척"
        },
        {
          "id": "p1",
          "plain": " もう"
        },
        {
          "id": "w2",
          "form": "ええ",
          "meaning": "주요 회화체와 생략"
        },
        {
          "id": "p3",
          "plain": "よ"
        }
      ],
      "pronunciation": "쿠우루나 후리 모오 에에요",
      "translation": "쿨한 척은 이제 그만해도 돼",
      "grammar": [
        {
          "id": "g10",
          "target": "クールなフリ",
          "title": "～ふり · ~하는 척",
          "explanation": "실제와 다른 상태를 가장합니다. クールなふり, 知らないふり, 寝たふり. ～ふりをする(척하다).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g21",
          "target": "ええ",
          "title": "주요 회화체와 생략",
          "explanation": "ほんとは＝本当は, 泣いてる＝泣いている, ええ＝いい, かもね＝かもしれないね, マジで＝本当に, この風のって＝この風に乗って.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l37",
      "tokens": [
        {
          "id": "w0",
          "form": "{強|つよ}がりも",
          "meaning": "～も · ~도"
        },
        {
          "id": "p1",
          "plain": " もう"
        },
        {
          "id": "w2",
          "form": "ええ",
          "meaning": "주요 회화체와 생략"
        },
        {
          "id": "p3",
          "plain": "よ"
        }
      ],
      "pronunciation": "츠요가리모 모오 에에요",
      "translation": "강한 척하는 것도 이제 그만해도 돼",
      "grammar": [
        {
          "id": "g11",
          "target": "強がりも",
          "title": "～も · ~도",
          "explanation": "동일하거나 추가적인 대상을 포함합니다. 強がりも. クールなフリも、強がりも.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g21",
          "target": "ええ",
          "title": "주요 회화체와 생략",
          "explanation": "ほんとは＝本当は, 泣いてる＝泣いている, ええ＝いい, かもね＝かもしれないね, マジで＝本当に, この風のって＝この風に乗って.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l38",
      "tokens": [
        {
          "id": "w0",
          "form": "{汗|あせ}かいてもええよ",
          "meaning": "～てもいい · ~해도 된다, ~해도 괜찮다"
        }
      ],
      "pronunciation": "아세 카이테모 에에요",
      "translation": "땀을 흘려도 괜찮아",
      "grammar": [
        {
          "id": "g12",
          "target": "汗かいてもええよ",
          "title": "～てもいい · ~해도 된다, ~해도 괜찮다",
          "explanation": "て형＋もいい로 행동을 허용합니다. 汗をかく→汗をかいてもいい, 恥をかく→恥をかいてもいい. ええ＝いい이며 가사는 を를 생략했습니다. 食べてもいい？, 座ってもいい？, 入ってもいい？.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l39",
      "tokens": [
        {
          "id": "w0",
          "form": "{恥|はじ}かいてもええよ",
          "meaning": "～てもいい · ~해도 된다, ~해도 괜찮다"
        }
      ],
      "pronunciation": "하지 카이테모 에에요",
      "translation": "망신을 당해도 괜찮아",
      "grammar": [
        {
          "id": "g12",
          "target": "恥かいてもええよ",
          "title": "～てもいい · ~해도 된다, ~해도 괜찮다",
          "explanation": "て형＋もいい로 행동을 허용합니다. 汗をかく→汗をかいてもいい, 恥をかく→恥をかいてもいい. ええ＝いい이며 가사는 を를 생략했습니다. 食べてもいい？, 座ってもいい？, 入ってもいい？.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l40",
      "tokens": [
        {
          "id": "w0",
          "form": "{燃|も}えよ",
          "meaning": "～よ · 문어적 명령형"
        }
      ],
      "pronunciation": "모에요",
      "translation": "타올라라",
      "grammar": [
        {
          "id": "g6",
          "target": "燃えよ",
          "title": "～よ · 문어적 명령형",
          "explanation": "1단 동사는 る를 빼고 ろ 또는 よ를 붙입니다. 燃える→燃えろ／燃えよ, 見る→見ろ／見よ, 生きる→生きろ／生きよ. よ형은 문어적·장엄한 느낌을 줍니다.",
          "triggers": [
            "w0"
          ]
        }
      ]
    }
  ]
};
