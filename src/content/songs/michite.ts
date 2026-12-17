import type { Song } from "../types";

/** User-supplied study material; keep IDs stable for saved ink. */
export const michite: Song = {
  "id": "pre-prema-06",
  "title": "満ちてゆく",
  "sections": [
    {
      "startLineId": "l01",
      "title": "1절"
    },
    {
      "startLineId": "l10",
      "title": "후렴"
    },
    {
      "startLineId": "l15",
      "title": "2절"
    },
    {
      "startLineId": "l23",
      "title": "후렴"
    },
    {
      "startLineId": "l27",
      "title": "브리지"
    },
    {
      "startLineId": "l31",
      "title": "마지막 후렴"
    }
  ],
  "lines": [
    {
      "id": "l01",
      "tokens": [
        {
          "id": "w0",
          "form": "{走|はし}り{出|だ}した",
          "meaning": "～出す · ~하기 시작하다"
        },
        {
          "id": "p1",
          "plain": "{午後|ごご}も"
        }
      ],
      "pronunciation": "하시리다시타 고고모",
      "translation": "달리기 시작했던 오후도",
      "grammar": [
        {
          "id": "g1",
          "target": "走り出した",
          "title": "～出す · ~하기 시작하다",
          "explanation": "ます형 어간＋出す. 走る→走り出す, 泣き出す, 叫び出す.",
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
          "form": "{重|かさ}ね{合|あ}う",
          "meaning": "～合う · 서로 ~하다"
        },
        {
          "id": "p1",
          "plain": "{日々|ひび}も"
        }
      ],
      "pronunciation": "카사네아우 히비모",
      "translation": "서로 함께 쌓아 가는 나날도",
      "grammar": [
        {
          "id": "g2",
          "target": "重ね合う",
          "title": "～合う · 서로 ~하다",
          "explanation": "ます형 어간＋合う. 重ね合う, 笑い合う, 助け合う, 愛し合う.",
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
          "id": "w0",
          "form": "{避|さ}けがたく",
          "meaning": "～がたい · ~하기 어렵다"
        },
        {
          "id": "p1",
          "plain": "{全|すべ}て{終|お}わりが{来|く}る"
        }
      ],
      "pronunciation": "사케가타쿠 스베테 오와리가 쿠루",
      "translation": "피할 수 없이 모든 것에 끝이 찾아와",
      "grammar": [
        {
          "id": "g3",
          "target": "避けがたく",
          "title": "～がたい · ~하기 어렵다",
          "explanation": "避ける→避けがたい→避けがたく. 耐え難い, 信じがたい.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l04",
      "tokens": [
        {
          "id": "w0",
          "form": "あの{日|ひ}のきらめきも",
          "meaning": "～も～も · ~도 ~도"
        }
      ],
      "pronunciation": "아노 히노 키라메키모",
      "translation": "그날의 반짝임도",
      "grammar": [
        {
          "id": "g4",
          "target": "あの日のきらめきも",
          "title": "～も～も · ~도 ~도",
          "explanation": "여러 대상을 함께 나열. あれもこれも, 晴れてゆく空も荒れてゆく空も.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l05",
      "tokens": [
        {
          "id": "w0",
          "form": "{淡|あわ}いときめきも",
          "meaning": "～も～も · ~도 ~도"
        }
      ],
      "pronunciation": "아와이 토키메키모",
      "translation": "아련한 설렘도",
      "grammar": [
        {
          "id": "g4",
          "target": "淡いときめきも",
          "title": "～も～も · ~도 ~도",
          "explanation": "여러 대상을 함께 나열. あれもこれも, 晴れてゆく空も荒れてゆく空も.",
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
          "id": "w0",
          "form": "あれもこれも",
          "meaning": "～も～も · ~도 ~도"
        },
        {
          "id": "p1",
          "plain": "どこか"
        },
        {
          "id": "w2",
          "form": "{置|お}いてくる",
          "meaning": "～てくる · ~하고 오다, ~해 오다"
        }
      ],
      "pronunciation": "아레모 코레모 도코카 오이테쿠루",
      "translation": "이것도 저것도 어딘가에 두고 오게 돼",
      "grammar": [
        {
          "id": "g4",
          "target": "あれもこれも",
          "title": "～も～も · ~도 ~도",
          "explanation": "여러 대상을 함께 나열. あれもこれも, 晴れてゆく空も荒れてゆく空も.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g5",
          "target": "置いてくる",
          "title": "～てくる · ~하고 오다, ~해 오다",
          "explanation": "置く→置いてくる, 買ってくる, 持ってくる. 生きてきた는 과거부터 이어진 행동.",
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
          "form": "それで{良|よ}かったと",
          "meaning": "～でよかった · ~여서 다행이다 / ～と · ~라고"
        }
      ],
      "pronunciation": "소레데 요캇타토",
      "translation": "그렇게 해서 다행이었다고",
      "grammar": [
        {
          "id": "g6",
          "target": "それで良かったと",
          "title": "～でよかった · ~여서 다행이다",
          "explanation": "それでよかった, これでよかった, 無事でよかった. 동사 뒤에는 ～てよかった.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g7",
          "target": "それで良かったと",
          "title": "～と · ~라고",
          "explanation": "인용 조사. それで良かったと, 仕方がないねと.",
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
          "form": "これで{良|よ}かったと",
          "meaning": "～でよかった · ~여서 다행이다 / ～と · ~라고"
        }
      ],
      "pronunciation": "코레데 요캇타토",
      "translation": "이렇게 해서 다행이었다고",
      "grammar": [
        {
          "id": "g6",
          "target": "これで良かったと",
          "title": "～でよかった · ~여서 다행이다",
          "explanation": "それでよかった, これでよかった, 無事でよかった. 동사 뒤에는 ～てよかった.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g7",
          "target": "これで良かったと",
          "title": "～と · ~라고",
          "explanation": "인용 조사. それで良かったと, 仕方がないねと.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l09",
      "tokens": [
        {
          "id": "p0",
          "plain": "{健|すこ}やかに"
        },
        {
          "id": "w1",
          "form": "{笑|わら}い{合|あ}える{日|ひ}まで",
          "meaning": "～合う · 서로 ~하다 / 5단 동사 가능형 · ~할 수 있다 / ～日まで · ~하는 날까지"
        }
      ],
      "pronunciation": "스코야카니 와라이아에루 히마데",
      "translation": "평온하게 함께 웃을 수 있는 날까지",
      "grammar": [
        {
          "id": "g2",
          "target": "笑い合える日まで",
          "title": "～合う · 서로 ~하다",
          "explanation": "ます형 어간＋合う. 重ね合う, 笑い合う, 助け合う, 愛し合う.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g8",
          "target": "笑い合える日まで",
          "title": "5단 동사 가능형 · ~할 수 있다",
          "explanation": "笑う→笑える, 笑い合う→笑い合える, 歩ける, 話せる.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g9",
          "target": "笑い合える日まで",
          "title": "～日まで · ~하는 날까지",
          "explanation": "笑い合える日まで, 会える日まで. 동사가 日를 직접 수식.",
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
          "form": "{明|あ}けてゆく{空|そら}も{暮|く}れてゆく{空|そら}も",
          "meaning": "～も～も · ~도 ~도 / ～てゆく · ~해 가다 / 동사＋명사 · ~하는 명사"
        }
      ],
      "pronunciation": "아케테유쿠 소라모 쿠레테유쿠 소라모",
      "translation": "밝아 오는 하늘도 저물어 가는 하늘도",
      "grammar": [
        {
          "id": "g4",
          "target": "明けてゆく空も暮れてゆく空も",
          "title": "～も～も · ~도 ~도",
          "explanation": "여러 대상을 함께 나열. あれもこれも, 晴れてゆく空も荒れてゆく空も.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g10",
          "target": "明けてゆく空も暮れてゆく空も",
          "title": "～てゆく · ~해 가다",
          "explanation": "明けてゆく, 暮れてゆく, 晴れてゆく, 満ちてゆく. ～ていく와 비슷하고 문학적인 표현.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g11",
          "target": "明けてゆく空も暮れてゆく空も",
          "title": "동사＋명사 · ~하는 명사",
          "explanation": "明けてゆく空, 暮れてゆく空, 変わりゆくもの, 無くなる喜び.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l11",
      "tokens": [
        {
          "id": "p0",
          "plain": "{僕|ぼく}らは"
        },
        {
          "id": "w1",
          "form": "{超|こ}えてゆく",
          "meaning": "～てゆく · ~해 가다"
        },
        {
          "id": "p2",
          "plain": " ah"
        }
      ],
      "pronunciation": "보쿠라와 코에테유쿠",
      "translation": "우리는 넘어갈 거야",
      "grammar": [
        {
          "id": "g10",
          "target": "超えてゆく",
          "title": "～てゆく · ~해 가다",
          "explanation": "明けてゆく, 暮れてゆく, 晴れてゆく, 満ちてゆく. ～ていく와 비슷하고 문학적인 표현.",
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
          "id": "w0",
          "form": "{変|か}わりゆくもの",
          "meaning": "～てゆく · ~해 가다 / 동사＋명사 · ~하는 명사"
        },
        {
          "id": "p1",
          "plain": "は"
        },
        {
          "id": "w2",
          "form": "{仕方|しかた}がないねと",
          "meaning": "～と · ~라고 / 仕方がない · 어쩔 수 없다"
        }
      ],
      "pronunciation": "카와리유쿠 모노와 시카타가 나이네토",
      "translation": "변해 가는 것은 어쩔 수 없다고",
      "grammar": [
        {
          "id": "g10",
          "target": "変わりゆくもの",
          "title": "～てゆく · ~해 가다",
          "explanation": "明けてゆく, 暮れてゆく, 晴れてゆく, 満ちてゆく. ～ていく와 비슷하고 문학적인 표현.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g11",
          "target": "変わりゆくもの",
          "title": "동사＋명사 · ~하는 명사",
          "explanation": "明けてゆく空, 暮れてゆく空, 変わりゆくもの, 無くなる喜び.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g7",
          "target": "仕方がないねと",
          "title": "～と · ~라고",
          "explanation": "인용 조사. それで良かったと, 仕方がないねと.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g12",
          "target": "仕方がないねと",
          "title": "仕方がない · 어쩔 수 없다",
          "explanation": "상황을 바꾸기 어려움. 회화형 仕方ない, しょうがない.",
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
          "id": "p0",
          "plain": "{手|て}を{放|はな}す "
        },
        {
          "id": "w1",
          "form": "{軽|かる}くなる",
          "meaning": "～くなる · ~해지다"
        },
        {
          "id": "p2",
          "plain": " "
        },
        {
          "id": "w3",
          "form": "{満|み}ちてゆく",
          "meaning": "～てゆく · ~해 가다"
        }
      ],
      "pronunciation": "테오 하나스 카루쿠 나루 미치테유쿠",
      "translation": "손을 놓아, 가벼워져, 충만해져 가",
      "grammar": [
        {
          "id": "g13",
          "target": "軽くなる",
          "title": "～くなる · ~해지다",
          "explanation": "い형용사 상태 변화. 軽い→軽くなる, 強くなる, 明るくなる.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g10",
          "target": "満ちてゆく",
          "title": "～てゆく · ~해 가다",
          "explanation": "明けてゆく, 暮れてゆく, 晴れてゆく, 満ちてゆく. ～ていく와 비슷하고 문학적인 표현.",
          "triggers": [
            "w3"
          ]
        }
      ]
    },
    {
      "id": "l14",
      "tokens": [
        {
          "id": "w0",
          "form": "{満|み}ちてゆく",
          "meaning": "～てゆく · ~해 가다"
        }
      ],
      "pronunciation": "미치테유쿠",
      "translation": "충만해져 가",
      "grammar": [
        {
          "id": "g10",
          "target": "満ちてゆく",
          "title": "～てゆく · ~해 가다",
          "explanation": "明けてゆく, 暮れてゆく, 晴れてゆく, 満ちてゆく. ～ていく와 비슷하고 문학적인 표현.",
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
          "form": "{手|て}にした{瞬間|しゅんかん}に",
          "meaning": "～た瞬間に · ~한 순간에"
        }
      ],
      "pronunciation": "테니 시타 슌칸니",
      "translation": "손에 넣은 순간에",
      "grammar": [
        {
          "id": "g14",
          "target": "手にした瞬間に",
          "title": "～た瞬間に · ~한 순간에",
          "explanation": "手にする→手にした瞬間に, 見た瞬間に, 会った瞬間に.",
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
          "form": "{無|な}くなる{喜|よろこ}び",
          "meaning": "동사＋명사 · ~하는 명사"
        }
      ],
      "pronunciation": "나쿠나루 요로코비",
      "translation": "사라져 버리는 기쁨",
      "grammar": [
        {
          "id": "g11",
          "target": "無くなる喜び",
          "title": "동사＋명사 · ~하는 명사",
          "explanation": "明けてゆく空, 暮れてゆく空, 変わりゆくもの, 無くなる喜び.",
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
          "form": "そんなものばかり",
          "meaning": "～ばかり · ~만"
        },
        {
          "id": "w1",
          "form": "{追|お}いかけては",
          "meaning": "～ては · ~하고는"
        }
      ],
      "pronunciation": "손나 모노바카리 오이카케테와",
      "translation": "그런 것들만 계속 쫓아다니며",
      "grammar": [
        {
          "id": "g15",
          "target": "そんなものばかり",
          "title": "～ばかり · ~만",
          "explanation": "특정 대상에 치우침. そんなものばかり追いかける.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g16",
          "target": "追いかけては",
          "title": "～ては · ~하고는",
          "explanation": "반복 행동과 결과. 追いかけては, 買っては捨てる, 咲いては枯れる.",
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
          "form": "{無駄|むだ}にしてた",
          "meaning": "～にする · ~하게 만들다"
        },
        {
          "id": "p1",
          "plain": "\""
        },
        {
          "id": "w2",
          "form": "{愛|あい}\"という{言葉|ことば}",
          "meaning": "～という＋명사 · ~라는 명사"
        }
      ],
      "pronunciation": "무다니 시테타 아이토이우 코토바",
      "translation": "헛되이 사용했던 ‘사랑’이라는 말",
      "grammar": [
        {
          "id": "g17",
          "target": "無駄にしてた",
          "title": "～にする · ~하게 만들다",
          "explanation": "無駄にする→無駄にしていた→無駄にしてた. 의도적으로 상태를 변화시킴.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g18",
          "target": "愛\"という言葉",
          "title": "～という＋명사 · ~라는 명사",
          "explanation": "대상의 이름이나 내용을 설명. 愛という言葉, 幸福というもの, 人生という旅.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l19",
      "tokens": [
        {
          "id": "w0",
          "form": "{今|いま}なら",
          "meaning": "～なら · ~이라면"
        },
        {
          "id": "p1",
          "plain": "{本当|ほんとう}の{意味|いみ}が"
        },
        {
          "id": "w2",
          "form": "{分|わ}かるのかな",
          "meaning": "～のかな · ~일까"
        }
      ],
      "pronunciation": "이마나라 혼토오노 이미가 와카루노카나",
      "translation": "지금이라면 진정한 의미를 알 수 있을까",
      "grammar": [
        {
          "id": "g19",
          "target": "今なら",
          "title": "～なら · ~이라면",
          "explanation": "조건·전제. 今なら分かる, あなたなら出来る.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g20",
          "target": "分かるのかな",
          "title": "～のかな · ~일까",
          "explanation": "상황에 관한 의문이나 추측. 分かるのかな, どうなるのかな.",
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
          "form": "{愛|あい}される{為|ため}に",
          "meaning": "～ために · ~하기 위해"
        }
      ],
      "pronunciation": "아이사레루 타메니",
      "translation": "사랑받기 위해",
      "grammar": [
        {
          "id": "g21",
          "target": "愛される為に",
          "title": "～ために · ~하기 위해",
          "explanation": "목적. 愛する→愛される→愛されるために. 生きるために, 学ぶために.",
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
          "id": "w0",
          "form": "{愛|あい}すのは",
          "meaning": "～のは · ~하는 것은"
        },
        {
          "id": "p1",
          "plain": "{悲劇|ひげき}"
        }
      ],
      "pronunciation": "아이스노와 히게키",
      "translation": "사랑하는 것은 비극",
      "grammar": [
        {
          "id": "g22",
          "target": "愛すのは",
          "title": "～のは · ~하는 것은",
          "explanation": "명사화 の＋주제 は. 愛す→愛すの→愛すのは. ",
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
          "plain": "カラカラな{心|こころ}にお{恵|めぐ}みを"
        }
      ],
      "pronunciation": "카라카라나 코코로니 오메구미오",
      "translation": "메마른 마음에 은총을",
      "grammar": []
    },
    {
      "id": "l23",
      "tokens": [
        {
          "id": "w0",
          "form": "{晴|は}れてゆく{空|そら}も{荒|あ}れてゆく{空|そら}も",
          "meaning": "～も～も · ~도 ~도 / ～てゆく · ~해 가다 / 동사＋명사 · ~하는 명사"
        }
      ],
      "pronunciation": "하레테유쿠 소라모 아레테유쿠 소라모",
      "translation": "맑아 가는 하늘도 거칠어지는 하늘도",
      "grammar": [
        {
          "id": "g4",
          "target": "晴れてゆく空も荒れてゆく空も",
          "title": "～も～も · ~도 ~도",
          "explanation": "여러 대상을 함께 나열. あれもこれも, 晴れてゆく空も荒れてゆく空も.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g10",
          "target": "晴れてゆく空も荒れてゆく空も",
          "title": "～てゆく · ~해 가다",
          "explanation": "明けてゆく, 暮れてゆく, 晴れてゆく, 満ちてゆく. ～ていく와 비슷하고 문학적인 표현.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g11",
          "target": "晴れてゆく空も荒れてゆく空も",
          "title": "동사＋명사 · ~하는 명사",
          "explanation": "明けてゆく空, 暮れてゆく空, 変わりゆくもの, 無くなる喜び.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l24",
      "tokens": [
        {
          "id": "p0",
          "plain": "{僕|ぼく}らは"
        },
        {
          "id": "w1",
          "form": "{愛|め}でてゆく",
          "meaning": "～てゆく · ~해 가다"
        },
        {
          "id": "p2",
          "plain": " ah"
        }
      ],
      "pronunciation": "보쿠라와 메데테유쿠",
      "translation": "우리는 사랑하며 나아갈 거야",
      "grammar": [
        {
          "id": "g10",
          "target": "愛でてゆく",
          "title": "～てゆく · ~해 가다",
          "explanation": "明けてゆく, 暮れてゆく, 晴れてゆく, 満ちてゆく. ～ていく와 비슷하고 문학적인 표현.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l25",
      "tokens": [
        {
          "id": "w0",
          "form": "{何|なに}もないけれど",
          "meaning": "～けれど · ~하지만"
        },
        {
          "id": "p1",
          "plain": "{全|すべ}て{差|さ}し{出|だ}すよ"
        }
      ],
      "pronunciation": "나니모 나이케레도 스베테 사시다스요",
      "translation": "아무것도 없지만 모든 것을 내어줄게",
      "grammar": [
        {
          "id": "g23",
          "target": "何もないけれど",
          "title": "～けれど · ~하지만",
          "explanation": "상반되는 상황 연결. 何もないけれど全て差し出すよ.",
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
          "id": "p0",
          "plain": "{手|て}を{放|はな}す "
        },
        {
          "id": "w1",
          "form": "{軽|かる}くなる",
          "meaning": "～くなる · ~해지다"
        },
        {
          "id": "p2",
          "plain": " "
        },
        {
          "id": "w3",
          "form": "{満|み}ちてゆく",
          "meaning": "～てゆく · ~해 가다"
        },
        {
          "id": "p4",
          "plain": " oh"
        }
      ],
      "pronunciation": "테오 하나스 카루쿠 나루 미치테유쿠",
      "translation": "손을 놓아, 가벼워져, 충만해져 가",
      "grammar": [
        {
          "id": "g13",
          "target": "軽くなる",
          "title": "～くなる · ~해지다",
          "explanation": "い형용사 상태 변화. 軽い→軽くなる, 強くなる, 明るくなる.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g10",
          "target": "満ちてゆく",
          "title": "～てゆく · ~해 가다",
          "explanation": "明けてゆく, 暮れてゆく, 晴れてゆく, 満ちてゆく. ～ていく와 비슷하고 문학적인 표현.",
          "triggers": [
            "w3"
          ]
        }
      ]
    },
    {
      "id": "l27",
      "tokens": [
        {
          "id": "p0",
          "plain": "{開|あ}け{放|はな}つ{胸|むね}の{光|ひかり}"
        }
      ],
      "pronunciation": "아케하나츠 무네노 히카리",
      "translation": "활짝 열어젖힌 가슴속의 빛",
      "grammar": []
    },
    {
      "id": "l28",
      "tokens": [
        {
          "id": "p0",
          "plain": "{闇|やみ}を"
        },
        {
          "id": "w1",
          "form": "{照|て}らし",
          "meaning": "연용형 · ~하고"
        },
        {
          "id": "p2",
          "plain": "{道|みち}を{示|しめ}す"
        }
      ],
      "pronunciation": "야미오 테라시 미치오 시메스",
      "translation": "어둠을 비추고 길을 보여 줘",
      "grammar": [
        {
          "id": "g24",
          "target": "照らし",
          "title": "연용형 · ~하고",
          "explanation": "照らす→照らし. 闇を照らし道を示す=闇を照らして道を示す.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l29",
      "tokens": [
        {
          "id": "p0",
          "plain": "やがて"
        },
        {
          "id": "w1",
          "form": "{生死|せいし}を{超|こ}えて",
          "meaning": "～を超えて · ~을 넘어서"
        },
        {
          "id": "p2",
          "plain": "{繋|つな}がる"
        }
      ],
      "pronunciation": "야가테 세이시오 코에테 츠나가루",
      "translation": "마침내 삶과 죽음을 넘어 하나로 이어져",
      "grammar": [
        {
          "id": "g25",
          "target": "生死を超えて",
          "title": "～を超えて · ~을 넘어서",
          "explanation": "생사나 시간·공간적 한계를 넘음. 生死を超えて, 時代を超えて, 国境を超えて.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l30",
      "tokens": [
        {
          "id": "p0",
          "plain": "{共|とも}に{手|て}を{放|はな}す "
        },
        {
          "id": "w1",
          "form": "{軽|かる}くなる",
          "meaning": "～くなる · ~해지다"
        },
        {
          "id": "p2",
          "plain": " "
        },
        {
          "id": "w3",
          "form": "{満|み}ちてゆく",
          "meaning": "～てゆく · ~해 가다"
        }
      ],
      "pronunciation": "토모니 테오 하나스 카루쿠 나루 미치테유쿠",
      "translation": "함께 손을 놓아, 가벼워져, 충만해져 가",
      "grammar": [
        {
          "id": "g13",
          "target": "軽くなる",
          "title": "～くなる · ~해지다",
          "explanation": "い형용사 상태 변화. 軽い→軽くなる, 強くなる, 明るくなる.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g10",
          "target": "満ちてゆく",
          "title": "～てゆく · ~해 가다",
          "explanation": "明けてゆく, 暮れてゆく, 晴れてゆく, 満ちてゆく. ～ていく와 비슷하고 문학적인 표현.",
          "triggers": [
            "w3"
          ]
        }
      ]
    },
    {
      "id": "l31",
      "tokens": [
        {
          "id": "w0",
          "form": "{晴|は}れてゆく{空|そら}も{荒|あ}れてゆく{空|そら}も",
          "meaning": "～も～も · ~도 ~도 / ～てゆく · ~해 가다 / 동사＋명사 · ~하는 명사"
        }
      ],
      "pronunciation": "하레테유쿠 소라모 아레테유쿠 소라모",
      "translation": "맑아 가는 하늘도 거칠어지는 하늘도",
      "grammar": [
        {
          "id": "g4",
          "target": "晴れてゆく空も荒れてゆく空も",
          "title": "～も～も · ~도 ~도",
          "explanation": "여러 대상을 함께 나열. あれもこれも, 晴れてゆく空も荒れてゆく空も.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g10",
          "target": "晴れてゆく空も荒れてゆく空も",
          "title": "～てゆく · ~해 가다",
          "explanation": "明けてゆく, 暮れてゆく, 晴れてゆく, 満ちてゆく. ～ていく와 비슷하고 문학적인 표현.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g11",
          "target": "晴れてゆく空も荒れてゆく空も",
          "title": "동사＋명사 · ~하는 명사",
          "explanation": "明けてゆく空, 暮れてゆく空, 変わりゆくもの, 無くなる喜び.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l32",
      "tokens": [
        {
          "id": "p0",
          "plain": "{僕|ぼく}らは"
        },
        {
          "id": "w1",
          "form": "{愛|め}でてゆく",
          "meaning": "～てゆく · ~해 가다"
        },
        {
          "id": "p2",
          "plain": " ah"
        }
      ],
      "pronunciation": "보쿠라와 메데테유쿠",
      "translation": "우리는 사랑하며 나아갈 거야",
      "grammar": [
        {
          "id": "g10",
          "target": "愛でてゆく",
          "title": "～てゆく · ~해 가다",
          "explanation": "明けてゆく, 暮れてゆく, 晴れてゆく, 満ちてゆく. ～ていく와 비슷하고 문학적인 표현.",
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
          "form": "{何|なに}もないけれど",
          "meaning": "～けれど · ~하지만"
        },
        {
          "id": "p1",
          "plain": "{全|すべ}て{差|さ}し{出|だ}すよ"
        }
      ],
      "pronunciation": "나니모 나이케레도 스베테 사시다스요",
      "translation": "아무것도 없지만 모든 것을 내어줄게",
      "grammar": [
        {
          "id": "g23",
          "target": "何もないけれど",
          "title": "～けれど · ~하지만",
          "explanation": "상반되는 상황 연결. 何もないけれど全て差し出すよ.",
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
          "plain": "{手|て}を{放|はな}す "
        },
        {
          "id": "w1",
          "form": "{軽|かる}くなる",
          "meaning": "～くなる · ~해지다"
        },
        {
          "id": "p2",
          "plain": " "
        },
        {
          "id": "w3",
          "form": "{満|み}ちてゆく",
          "meaning": "～てゆく · ~해 가다"
        }
      ],
      "pronunciation": "테오 하나스 카루쿠 나루 미치테유쿠",
      "translation": "손을 놓아, 가벼워져, 충만해져 가",
      "grammar": [
        {
          "id": "g13",
          "target": "軽くなる",
          "title": "～くなる · ~해지다",
          "explanation": "い형용사 상태 변화. 軽い→軽くなる, 強くなる, 明るくなる.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g10",
          "target": "満ちてゆく",
          "title": "～てゆく · ~해 가다",
          "explanation": "明けてゆく, 暮れてゆく, 晴れてゆく, 満ちてゆく. ～ていく와 비슷하고 문학적인 표현.",
          "triggers": [
            "w3"
          ]
        }
      ]
    }
  ]
};
