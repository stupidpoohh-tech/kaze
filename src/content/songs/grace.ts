import type { Song } from "../types";

/** User-supplied study material; keep IDs stable for saved ink. */
export const grace: Song = {
  "id": "pre-prema-01",
  "title": "grace",
  "sections": [
    {
      "startLineId": "l01",
      "title": "인트로"
    },
    {
      "startLineId": "l03",
      "title": "1절"
    },
    {
      "startLineId": "l15",
      "title": "후렴"
    },
    {
      "startLineId": "l24",
      "title": "2절"
    },
    {
      "startLineId": "l37",
      "title": "후렴"
    },
    {
      "startLineId": "l46",
      "title": "아웃트로"
    }
  ],
  "lines": [
    {
      "id": "l01",
      "tokens": [
        {
          "id": "p0",
          "plain": "Grace, grace, grace, grace"
        }
      ],
      "pronunciation": "",
      "translation": "은총, 은총, 은총, 은총",
      "grammar": []
    },
    {
      "id": "l02",
      "tokens": [
        {
          "id": "p0",
          "plain": "Grace, grace, grace, grace"
        }
      ],
      "pronunciation": "",
      "translation": "은총, 은총, 은총, 은총",
      "grammar": []
    },
    {
      "id": "l03",
      "tokens": [
        {
          "id": "p0",
          "plain": "{声|こえ}を{枯|か}らして {叫|さけ}ぶ"
        },
        {
          "id": "w1",
          "form": "{言葉|ことば}もなくて",
          "meaning": "～もなくて · ~조차 없어서"
        }
      ],
      "pronunciation": "코에오 카라시테 사케부 코토바모 나쿠테",
      "translation": "목소리가 쉬어 버리고, 외칠 말조차 없어서",
      "grammar": [
        {
          "id": "g1",
          "target": "言葉もなくて",
          "title": "～もなくて · ~조차 없어서",
          "explanation": "명사＋も＋なくて. 言葉がない→言葉もない→言葉もなくて. ",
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
          "plain": "{私|わたし}は"
        },
        {
          "id": "w1",
          "form": "ただ",
          "meaning": "ただ · 그저, 단지"
        },
        {
          "id": "p2",
          "plain": "{身|み}を{引|ひ}いた あの{陰|かげ}から"
        }
      ],
      "pronunciation": "와타시와 타다 미오 히이타 아노 카게카라",
      "translation": "나는 그저 그 그늘에서 물러났어",
      "grammar": [
        {
          "id": "g2",
          "target": "ただ",
          "title": "ただ · 그저, 단지",
          "explanation": "행동을 제한하거나 강조. ただ身を引いた, ただ微笑んだ, ただ見ている.",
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
          "id": "p0",
          "plain": "{息|いき}を{切|き}らして {交|か}わす"
        },
        {
          "id": "w1",
          "form": "{言葉|ことば}もなくて",
          "meaning": "～もなくて · ~조차 없어서"
        }
      ],
      "pronunciation": "이키오 키라시테 카와스 코토바모 나쿠테",
      "translation": "숨이 차오르고, 나눌 말조차 없어서",
      "grammar": [
        {
          "id": "g1",
          "target": "言葉もなくて",
          "title": "～もなくて · ~조차 없어서",
          "explanation": "명사＋も＋なくて. 言葉がない→言葉もない→言葉もなくて. ",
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
          "plain": "{私|わたし}は"
        },
        {
          "id": "w1",
          "form": "ただ",
          "meaning": "ただ · 그저, 단지"
        },
        {
          "id": "p2",
          "plain": "{微笑|ほほえ}んだ "
        },
        {
          "id": "w3",
          "form": "{静|しず}かに",
          "meaning": "な형용사＋に · ~하게"
        },
        {
          "id": "p4",
          "plain": "{目|め}を{閉|と}じた"
        }
      ],
      "pronunciation": "와타시와 타다 호호엔다 시즈카니 메오 토지타",
      "translation": "나는 그저 미소 지었어, 조용히 눈을 감았어",
      "grammar": [
        {
          "id": "g2",
          "target": "ただ",
          "title": "ただ · 그저, 단지",
          "explanation": "행동을 제한하거나 강조. ただ身を引いた, ただ微笑んだ, ただ見ている.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g3",
          "target": "静かに",
          "title": "な형용사＋に · ~하게",
          "explanation": "静か→静かに, 自由に生きる, 丁寧に話す.",
          "triggers": [
            "w3"
          ]
        }
      ]
    },
    {
      "id": "l07",
      "tokens": [
        {
          "id": "w0",
          "form": "{助|たす}けて",
          "meaning": "～て · ~해 줘"
        },
        {
          "id": "p1",
          "plain": "{神様|かみさま}"
        }
      ],
      "pronunciation": "타스케테 카미사마",
      "translation": "도와주세요, 신이시여",
      "grammar": [
        {
          "id": "g4",
          "target": "助けて",
          "title": "～て · ~해 줘",
          "explanation": "문장 끝의 て형으로 부탁. 助ける→助けて, 手伝って, 教えて.",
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
          "id": "p0",
          "plain": "{私|わたし}の{中|なか}に"
        },
        {
          "id": "w1",
          "form": "いるなら",
          "meaning": "～なら · ~이라면"
        }
      ],
      "pronunciation": "와타시노 나카니 이루나라",
      "translation": "당신이 내 안에 있다면",
      "grammar": [
        {
          "id": "g5",
          "target": "いるなら",
          "title": "～なら · ~이라면",
          "explanation": "조건이나 전제. 私の中にいるなら, 本当なら, 必要なら.",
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
          "form": "{二度|にど}と",
          "meaning": "二度と～ない · 두 번 다시 ~하지 않다"
        },
        {
          "id": "p1",
          "plain": "この{場所|ばしょ}を"
        }
      ],
      "pronunciation": "니도토 코노 바쇼오",
      "translation": "두 번 다시 이곳을",
      "grammar": [
        {
          "id": "g6",
          "target": "二度と",
          "title": "二度と～ない · 두 번 다시 ~하지 않다",
          "explanation": "二度と離れない→二度と離れないで. 二度と忘れない.",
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
          "id": "w0",
          "form": "{離|はな}れないで",
          "meaning": "二度と～ない · 두 번 다시 ~하지 않다"
        }
      ],
      "pronunciation": "하나레나이데",
      "translation": "떠나지 말아 줘",
      "grammar": [
        {
          "id": "g6",
          "target": "離れないで",
          "title": "二度と～ない · 두 번 다시 ~하지 않다",
          "explanation": "二度と離れない→二度と離れないで. 二度と忘れない.",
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
          "plain": "だけど"
        },
        {
          "id": "w1",
          "form": "{去|さ}るのは",
          "meaning": "～のは · ~하는 것은"
        },
        {
          "id": "p2",
          "plain": "いつも{私|わたし}だった"
        }
      ],
      "pronunciation": "다케도 사루노와 이츠모 와타시닷타",
      "translation": "하지만 떠나는 것은 언제나 나였어",
      "grammar": [
        {
          "id": "g7",
          "target": "去るのは",
          "title": "～のは · ~하는 것은",
          "explanation": "동사＋の(명사화)＋は. 去る→去るの→去るのは. 難しいのは～.",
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
          "plain": "あなたはいつも{側|そば}に"
        },
        {
          "id": "w1",
          "form": "いてくれた",
          "meaning": "～てくれる · 나에게 ~해 주다"
        }
      ],
      "pronunciation": "아나타와 이츠모 소바니 이테쿠레타",
      "translation": "당신은 언제나 내 곁에 있어 주었어",
      "grammar": [
        {
          "id": "g8",
          "target": "いてくれた",
          "title": "～てくれる · 나에게 ~해 주다",
          "explanation": "다른 사람의 행동이 자신에게 도움이 될 때. いる→いてくれる→いてくれた. 教えてくれる.",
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
          "id": "w0",
          "form": "ただいま",
          "meaning": "ただいま／おかえり · 다녀왔어／어서 와"
        },
        {
          "id": "p1",
          "plain": "{朝日|あさひ} "
        },
        {
          "id": "w2",
          "form": "おかえり",
          "meaning": "ただいま／おかえり · 다녀왔어／어서 와"
        },
        {
          "id": "p3",
          "plain": "{夕日|ゆうひ}"
        }
      ],
      "pronunciation": "타다이마 아사히 오카에리 유우히",
      "translation": "다녀왔어, 아침 해여. 어서 와, 저녁 해여",
      "grammar": [
        {
          "id": "g9",
          "target": "ただいま／おかえり",
          "title": "ただいま／おかえり · 다녀왔어／어서 와",
          "explanation": "귀가 인사. 정중한 형태는 おかえりなさい. 여기서는 아침 해와 저녁 해에게 건네는 말.",
          "triggers": [
            "w0",
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l14",
      "tokens": [
        {
          "id": "p0",
          "plain": "やっと{共|とも}に "
        },
        {
          "id": "w1",
          "form": "{廻|まわ}り{始|はじ}める",
          "meaning": "～始める · ~하기 시작하다"
        }
      ],
      "pronunciation": "얏토 토모니 마와리하지메루",
      "translation": "마침내 함께 돌기 시작해",
      "grammar": [
        {
          "id": "g10",
          "target": "廻り始める",
          "title": "～始める · ~하기 시작하다",
          "explanation": "ます형 어간＋始める. 廻る→廻り始める, 輝く→輝き始めた, 勉強し始める.",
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
          "id": "p0",
          "plain": "あたしに"
        },
        {
          "id": "w1",
          "form": "{会|あ}えて{良|よ}かった",
          "meaning": "～てよかった · ~해서 다행이다"
        }
      ],
      "pronunciation": "아타시니 아에테 요캇타",
      "translation": "나 자신을 만날 수 있어서 다행이야",
      "grammar": [
        {
          "id": "g11",
          "target": "会えて良かった",
          "title": "～てよかった · ~해서 다행이다",
          "explanation": "안도·기쁨. 会う→会える→会えてよかった. 来てよかった, 話せてよかった. ",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l16",
      "tokens": [
        {
          "id": "p0",
          "plain": "やっと"
        },
        {
          "id": "w1",
          "form": "{自由|じゆう}になった",
          "meaning": "～になる · ~이 되다, ~해지다"
        }
      ],
      "pronunciation": "얏토 지유우니 낫타",
      "translation": "마침내 자유로워졌어",
      "grammar": [
        {
          "id": "g12",
          "target": "自由になった",
          "title": "～になる · ~이 되다, ~해지다",
          "explanation": "상태 변화. 自由になる→自由になった, 明日になる, 一つになる.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l17",
      "tokens": [
        {
          "id": "p0",
          "plain": "{涙|なみだ}も"
        },
        {
          "id": "w1",
          "form": "{輝|かがや}き{始|はじ}めた",
          "meaning": "～始める · ~하기 시작하다"
        }
      ],
      "pronunciation": "나미다모 카가야키 하지메타",
      "translation": "눈물마저 빛나기 시작했어",
      "grammar": [
        {
          "id": "g10",
          "target": "輝き始めた",
          "title": "～始める · ~하기 시작하다",
          "explanation": "ます형 어간＋始める. 廻る→廻り始める, 輝く→輝き始めた, 勉強し始める.",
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
          "form": "{明日|あした}になれば",
          "meaning": "～になる · ~이 되다, ~해지다 / ～ば · ~하면"
        },
        {
          "id": "p1",
          "plain": " さよなら"
        }
      ],
      "pronunciation": "아시타니 나레바 사요나라",
      "translation": "내일이 되면 작별 인사를",
      "grammar": [
        {
          "id": "g12",
          "target": "明日になれば",
          "title": "～になる · ~이 되다, ~해지다",
          "explanation": "상태 변화. 自由になる→自由になった, 明日になる, 一つになる.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g13",
          "target": "明日になれば",
          "title": "～ば · ~하면",
          "explanation": "조건형. なる→なれば, 行けば, 会えば, 分かれば.",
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
          "id": "p0",
          "plain": "ああ{儚|はかな}い{世界|せかい}だ"
        }
      ],
      "pronunciation": "아아 하카나이 세카이다",
      "translation": "아, 덧없는 세상이구나",
      "grammar": []
    },
    {
      "id": "l20",
      "tokens": [
        {
          "id": "w0",
          "form": "{何|なに}があろうとも",
          "meaning": "～あろうとも · ~이 있더라도"
        }
      ],
      "pronunciation": "나니가 아로오토모",
      "translation": "무슨 일이 있더라도",
      "grammar": [
        {
          "id": "g14",
          "target": "何があろうとも",
          "title": "～あろうとも · ~이 있더라도",
          "explanation": "ある→あろう→あろうとも. 何があっても와 의미가 비슷한 문어적 표현.",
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
          "plain": "{全|すべ}てあなたのGrace"
        }
      ],
      "pronunciation": "스베테 아나타노",
      "translation": "모든 것은 당신의 은총",
      "grammar": []
    },
    {
      "id": "l22",
      "tokens": [
        {
          "id": "p0",
          "plain": "Grace, grace, grace, grace"
        }
      ],
      "pronunciation": "",
      "translation": "은총, 은총, 은총, 은총",
      "grammar": []
    },
    {
      "id": "l23",
      "tokens": [
        {
          "id": "p0",
          "plain": "Grace, grace, grace, grace"
        }
      ],
      "pronunciation": "",
      "translation": "은총, 은총, 은총, 은총",
      "grammar": []
    },
    {
      "id": "l24",
      "tokens": [
        {
          "id": "p0",
          "plain": "{息|いき}も"
        },
        {
          "id": "w1",
          "form": "できずに",
          "meaning": "～ずに · ~하지 않고"
        },
        {
          "id": "p2",
          "plain": " "
        },
        {
          "id": "w3",
          "form": "{怯|おび}えた{日々|ひび}",
          "meaning": "과거형＋명사 · ~했던 명사"
        },
        {
          "id": "p4",
          "plain": "は{遙|はる}か"
        }
      ],
      "pronunciation": "이키모 데키즈니 오비에타 히비와 하루카",
      "translation": "숨조차 쉬지 못하고 두려워했던 날들은 머나먼",
      "grammar": [
        {
          "id": "g15",
          "target": "できずに",
          "title": "～ずに · ~하지 않고",
          "explanation": "できる→できない→できずに. 何も言わずに.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g16",
          "target": "怯えた日々",
          "title": "과거형＋명사 · ~했던 명사",
          "explanation": "怯えた日々, 過ごした時間, 歩いてきた道. 동사의 과거형이 명사를 수식.",
          "triggers": [
            "w3"
          ]
        }
      ]
    },
    {
      "id": "l25",
      "tokens": [
        {
          "id": "p0",
          "plain": "{彼方|かなた}の{空|そら}へ{飛|と}ばした {今|いま}や{無敵|むてき}"
        }
      ],
      "pronunciation": "카나타노 소라에 토바시타 이마야 무테키",
      "translation": "저편의 하늘로 날려 보냈어, 이제는 무적이야",
      "grammar": []
    },
    {
      "id": "l26",
      "tokens": [
        {
          "id": "p0",
          "plain": "あなたはわたし わたしはあなた"
        }
      ],
      "pronunciation": "아나타와 와타시 와타시와 아나타",
      "translation": "당신은 나, 나는 당신",
      "grammar": []
    },
    {
      "id": "l27",
      "tokens": [
        {
          "id": "p0",
          "plain": "みんな{同|おな}じ"
        },
        {
          "id": "w1",
          "form": "と{気付|きづ}いた{時|とき}から",
          "meaning": "～と気付く · ~라는 것을 깨닫다 / ～時から · ~한 순간부터"
        }
      ],
      "pronunciation": "민나 오나지토 키즈이타 토키카라",
      "translation": "모두가 같다는 것을 깨달은 순간부터",
      "grammar": [
        {
          "id": "g17",
          "target": "と気付いた時から",
          "title": "～と気付く · ~라는 것을 깨닫다",
          "explanation": "인용 조사 と로 깨달은 내용을 연결. みんな同じと気付く, 間違っていたと気付く.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g18",
          "target": "と気付いた時から",
          "title": "～時から · ~한 순간부터",
          "explanation": "동사 과거형＋時＋から. 気付いた時から, 出会った時から.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l28",
      "tokens": [
        {
          "id": "p0",
          "plain": "{僕|ぼく}らはみな"
        },
        {
          "id": "w1",
          "form": "{等|ひと}しく",
          "meaning": "い형용사＋く · ~하게"
        },
        {
          "id": "p2",
          "plain": "{光|ひか}ってる"
        }
      ],
      "pronunciation": "보쿠라와 미나 히토시쿠 히캇테루",
      "translation": "우리는 모두 평등하게 빛나고 있어",
      "grammar": [
        {
          "id": "g19",
          "target": "等しく",
          "title": "い형용사＋く · ~하게",
          "explanation": "等しい→等しく, 優しく話す, 強く生きる.",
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
          "plain": "{何|なに}が"
        },
        {
          "id": "w1",
          "form": "{出来|でき}るかな",
          "meaning": "～かな · ~일까"
        }
      ],
      "pronunciation": "나니가 데키루카나",
      "translation": "무엇을 할 수 있을까",
      "grammar": [
        {
          "id": "g20",
          "target": "出来るかな",
          "title": "～かな · ~일까",
          "explanation": "혼잣말이나 불확실한 생각. 何が出来るかな, 大丈夫かな.",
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
          "plain": "{愛|あい}に"
        },
        {
          "id": "w1",
          "form": "{従|したが}うのならば",
          "meaning": "～のならば · ~하는 것이라면"
        }
      ],
      "pronunciation": "아이니 시타가우노나라바",
      "translation": "사랑을 따라 살아간다면",
      "grammar": [
        {
          "id": "g21",
          "target": "従うのならば",
          "title": "～のならば · ~하는 것이라면",
          "explanation": "조건을 강조하는 문어체. 従うなら, 従うのなら, 従うのならば.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l31",
      "tokens": [
        {
          "id": "w0",
          "form": "{出来|でき}ないことなど",
          "meaning": "～など～ない · ~따위는 없다"
        }
      ],
      "pronunciation": "데키나이 코토나도",
      "translation": "할 수 없는 일 따위는",
      "grammar": [
        {
          "id": "g22",
          "target": "出来ないことなど",
          "title": "～など～ない · ~따위는 없다",
          "explanation": "出来ないことなど何もない. 대상을 강조하면서 부정. 失うものなどない.",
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
          "id": "w0",
          "form": "{何|なに}もないさ",
          "meaning": "～など～ない · ~따위는 없다"
        }
      ],
      "pronunciation": "나니모 나이사",
      "translation": "아무것도 없어",
      "grammar": [
        {
          "id": "g22",
          "target": "何もないさ",
          "title": "～など～ない · ~따위는 없다",
          "explanation": "出来ないことなど何もない. 대상을 강조하면서 부정. 失うものなどない.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l33",
      "tokens": [
        {
          "id": "p0",
          "plain": "{外|そと}の{世界|せかい}にずっと{探|さが}してた"
        }
      ],
      "pronunciation": "소토노 세카이니 즛토 사가시테타",
      "translation": "바깥세상에서 줄곧 찾아 헤매던",
      "grammar": []
    },
    {
      "id": "l34",
      "tokens": [
        {
          "id": "p0",
          "plain": "{真実|しんじつ}はいつもこの{胸|むね}の{中|なか}"
        }
      ],
      "pronunciation": "신지츠와 이츠모 코노 무네노 나카",
      "translation": "진실은 언제나 이 가슴속에 있었어",
      "grammar": []
    },
    {
      "id": "l35",
      "tokens": [
        {
          "id": "w0",
          "form": "{待|ま}たせてごめん",
          "meaning": "～させて · ~하게 해서"
        },
        {
          "id": "p1",
          "plain": " いつもありがと"
        }
      ],
      "pronunciation": "마타세테 고멘 이츠모 아리가토",
      "translation": "기다리게 해서 미안해, 언제나 고마워",
      "grammar": [
        {
          "id": "g23",
          "target": "待たせてごめん",
          "title": "～させて · ~하게 해서",
          "explanation": "待つ→待たせる→待たせてごめん. 心配させてごめん. 사역형의 연결형.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l36",
      "tokens": [
        {
          "id": "w0",
          "form": "{会|あ}いに{行|い}くよ",
          "meaning": "～に行く · ~하러 가다"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{一|ひと}つになろう",
          "meaning": "～になろう · ~이 되자"
        }
      ],
      "pronunciation": "아이니 이쿠요 히토츠니 나로오",
      "translation": "만나러 갈게, 하나가 되자",
      "grammar": [
        {
          "id": "g24",
          "target": "会いに行くよ",
          "title": "～に行く · ~하러 가다",
          "explanation": "ます형 어간＋に行く. 会いに行く, 食べに行く, 買いに行く.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g25",
          "target": "一つになろう",
          "title": "～になろう · ~이 되자",
          "explanation": "なる의 의지형. 一つになる→一つになろう, 自由になろう.",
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
          "id": "p0",
          "plain": "あたしに"
        },
        {
          "id": "w1",
          "form": "{会|あ}えて{良|よ}かった",
          "meaning": "～てよかった · ~해서 다행이다"
        }
      ],
      "pronunciation": "아타시니 아에테 요캇타",
      "translation": "나 자신을 만날 수 있어서 다행이야",
      "grammar": [
        {
          "id": "g11",
          "target": "会えて良かった",
          "title": "～てよかった · ~해서 다행이다",
          "explanation": "안도·기쁨. 会う→会える→会えてよかった. 来てよかった, 話せてよかった. ",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l38",
      "tokens": [
        {
          "id": "p0",
          "plain": "やっと"
        },
        {
          "id": "w1",
          "form": "{自由|じゆう}になった",
          "meaning": "～になる · ~이 되다, ~해지다"
        }
      ],
      "pronunciation": "얏토 지유우니 낫타",
      "translation": "마침내 자유로워졌어",
      "grammar": [
        {
          "id": "g12",
          "target": "自由になった",
          "title": "～になる · ~이 되다, ~해지다",
          "explanation": "상태 변화. 自由になる→自由になった, 明日になる, 一つになる.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l39",
      "tokens": [
        {
          "id": "p0",
          "plain": "{涙|なみだ}も"
        },
        {
          "id": "w1",
          "form": "{輝|かがや}き{始|はじ}めた",
          "meaning": "～始める · ~하기 시작하다"
        }
      ],
      "pronunciation": "나미다모 카가야키 하지메타",
      "translation": "눈물마저 빛나기 시작했어",
      "grammar": [
        {
          "id": "g10",
          "target": "輝き始めた",
          "title": "～始める · ~하기 시작하다",
          "explanation": "ます형 어간＋始める. 廻る→廻り始める, 輝く→輝き始めた, 勉強し始める.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l40",
      "tokens": [
        {
          "id": "w0",
          "form": "{明日|あした}になれば",
          "meaning": "～になる · ~이 되다, ~해지다 / ～ば · ~하면"
        },
        {
          "id": "p1",
          "plain": " さよなら"
        }
      ],
      "pronunciation": "아시타니 나레바 사요나라",
      "translation": "내일이 되면 작별 인사를",
      "grammar": [
        {
          "id": "g12",
          "target": "明日になれば",
          "title": "～になる · ~이 되다, ~해지다",
          "explanation": "상태 변화. 自由になる→自由になった, 明日になる, 一つになる.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g13",
          "target": "明日になれば",
          "title": "～ば · ~하면",
          "explanation": "조건형. なる→なれば, 行けば, 会えば, 分かれば.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l41",
      "tokens": [
        {
          "id": "p0",
          "plain": "ああ{儚|はかな}い{世界|せかい}だ"
        }
      ],
      "pronunciation": "아아 하카나이 세카이다",
      "translation": "아, 덧없는 세상이구나",
      "grammar": []
    },
    {
      "id": "l42",
      "tokens": [
        {
          "id": "w0",
          "form": "{何|なに}があろうとも",
          "meaning": "～あろうとも · ~이 있더라도"
        }
      ],
      "pronunciation": "나니가 아로오토모",
      "translation": "무슨 일이 있더라도",
      "grammar": [
        {
          "id": "g14",
          "target": "何があろうとも",
          "title": "～あろうとも · ~이 있더라도",
          "explanation": "ある→あろう→あろうとも. 何があっても와 의미가 비슷한 문어적 표현.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l43",
      "tokens": [
        {
          "id": "p0",
          "plain": "{全|すべ}てあなたのGrace"
        }
      ],
      "pronunciation": "스베테 아나타노",
      "translation": "모든 것은 당신의 은총",
      "grammar": []
    },
    {
      "id": "l44",
      "tokens": [
        {
          "id": "w0",
          "form": "{何|なに}があろうとも",
          "meaning": "～あろうとも · ~이 있더라도"
        }
      ],
      "pronunciation": "나니가 아로오토모",
      "translation": "무슨 일이 있더라도",
      "grammar": [
        {
          "id": "g14",
          "target": "何があろうとも",
          "title": "～あろうとも · ~이 있더라도",
          "explanation": "ある→あろう→あろうとも. 何があっても와 의미가 비슷한 문어적 표현.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l45",
      "tokens": [
        {
          "id": "p0",
          "plain": "{全|すべ}てあたしのGrace"
        }
      ],
      "pronunciation": "스베테 아타시노",
      "translation": "모든 것은 나 자신의 은총",
      "grammar": []
    },
    {
      "id": "l46",
      "tokens": [
        {
          "id": "p0",
          "plain": "Grace, grace, grace, grace"
        }
      ],
      "pronunciation": "",
      "translation": "은총, 은총, 은총, 은총",
      "grammar": []
    },
    {
      "id": "l47",
      "tokens": [
        {
          "id": "p0",
          "plain": "Grace, grace, grace, grace"
        }
      ],
      "pronunciation": "",
      "translation": "은총, 은총, 은총, 은총",
      "grammar": []
    }
  ]
};
