import type { Song } from "../types";

/** User-supplied study material; keep IDs stable for saved ink. */
export const hana: Song = {
  "id": "pre-prema-05",
  "title": "花",
  "sections": [
    {
      "startLineId": "l01",
      "title": "1절"
    },
    {
      "startLineId": "l09",
      "title": "후렴"
    },
    {
      "startLineId": "l14",
      "title": "2절"
    },
    {
      "startLineId": "l22",
      "title": "후렴"
    },
    {
      "startLineId": "l27",
      "title": "마지막 후렴"
    },
    {
      "startLineId": "l33",
      "title": "아웃트로"
    }
  ],
  "lines": [
    {
      "id": "l01",
      "tokens": [
        {
          "id": "w0",
          "form": "{枯|か}れていく",
          "meaning": "～ていく · ~해 가다"
        }
      ],
      "pronunciation": "카레테이쿠",
      "translation": "시들어 가",
      "grammar": [
        {
          "id": "g1",
          "target": "枯れていく",
          "title": "～ていく · ~해 가다",
          "explanation": "시간에 따른 변화·지속. 枯れる→枯れていく, 溶ける→溶けていく, 祈りを込めていく.",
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
          "plain": "{今|いま}この{瞬間|しゅんかん}も"
        }
      ],
      "pronunciation": "이마 코노 슌칸모",
      "translation": "지금 이 순간에도",
      "grammar": []
    },
    {
      "id": "l03",
      "tokens": [
        {
          "id": "w0",
          "form": "{咲|さ}いている",
          "meaning": "～ている · ~하고 있다"
        }
      ],
      "pronunciation": "사이테이루",
      "translation": "피어나고 있어",
      "grammar": [
        {
          "id": "g2",
          "target": "咲いている",
          "title": "～ている · ~하고 있다",
          "explanation": "진행이나 지속 상태. 咲く→咲いている. 枯れていく(변화)와 咲いている(상태)의 차이.",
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
          "id": "p0",
          "plain": "{全|すべ}ては"
        },
        {
          "id": "w1",
          "form": "{溶|と}けていく",
          "meaning": "～ていく · ~해 가다"
        }
      ],
      "pronunciation": "스베테와 토케테이쿠",
      "translation": "모든 것은 녹아들어 가",
      "grammar": [
        {
          "id": "g1",
          "target": "溶けていく",
          "title": "～ていく · ~해 가다",
          "explanation": "시간에 따른 변화·지속. 枯れる→枯れていく, 溶ける→溶けていく, 祈りを込めていく.",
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
          "plain": "{何|なに}が"
        },
        {
          "id": "w1",
          "form": "{出来|でき}るのだろうか",
          "meaning": "～のだろうか · ~하는 것일까"
        }
      ],
      "pronunciation": "나니가 데키루노다로오카",
      "translation": "무엇을 할 수 있을까",
      "grammar": [
        {
          "id": "g3",
          "target": "出来るのだろうか",
          "title": "～のだろうか · ~하는 것일까",
          "explanation": "깊은 의문. 何が出来るのだろうか. 회화형 ～んだろうか.",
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
          "plain": "{誰|だれ}を"
        },
        {
          "id": "w1",
          "form": "{生|い}きようかな",
          "meaning": "～ようかな · ~할까"
        }
      ],
      "pronunciation": "다레오 이키요오카나",
      "translation": "어떤 사람으로 살아갈까",
      "grammar": [
        {
          "id": "g4",
          "target": "生きようかな",
          "title": "～ようかな · ~할까",
          "explanation": "의지형＋かな. 生きる→生きよう→生きようかな. 食べようかな, 帰ろうかな.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l07",
      "tokens": [
        {
          "id": "p0",
          "plain": "みんな"
        },
        {
          "id": "w1",
          "form": "{儚|はかな}い",
          "meaning": "い형용사의 종결"
        }
      ],
      "pronunciation": "민나 하카나이",
      "translation": "모두 덧없어",
      "grammar": [
        {
          "id": "g5",
          "target": "儚い",
          "title": "い형용사의 종결",
          "explanation": "だ 없이 문장을 완성. 儚い, 尊い, 美しい. 정중형은 です를 붙임.",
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
          "plain": "みんな"
        },
        {
          "id": "w1",
          "form": "{尊|とうと}い",
          "meaning": "い형용사의 종결"
        }
      ],
      "pronunciation": "민나 토오토이",
      "translation": "모두 소중해",
      "grammar": [
        {
          "id": "g5",
          "target": "尊い",
          "title": "い형용사의 종결",
          "explanation": "だ 없이 문장을 완성. 儚い, 尊い, 美しい. 정중형은 です를 붙임.",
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
          "form": "しわしわに",
          "meaning": "～に · 변화 결과·상태"
        },
        {
          "id": "w1",
          "form": "{萎|しお}れた{花束|はなたば}",
          "meaning": "과거형＋명사 · ~한 명사"
        },
        {
          "id": "p2",
          "plain": " {小|こ}わきに{抱|かか}えて"
        }
      ],
      "pronunciation": "시와시와니 시오레타 하나타바 코와키니 카카에테",
      "translation": "쭈글쭈글하게 시든 꽃다발을 겨드랑이에 끼고",
      "grammar": [
        {
          "id": "g6",
          "target": "しわしわに",
          "title": "～に · 변화 결과·상태",
          "explanation": "しわしわに萎れる, 一つになる, 綺麗にする.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g7",
          "target": "萎れた花束",
          "title": "과거형＋명사 · ~한 명사",
          "explanation": "萎れた花束. 枯れた花, 咲いた花처럼 동사의 과거형이 명사를 수식.",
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
          "plain": "{永遠|えいえん}に"
        },
        {
          "id": "w1",
          "form": "{変|か}わらぬ",
          "meaning": "～ぬ · ~하지 않는"
        },
        {
          "id": "p2",
          "plain": "{輝|かがや}き "
        },
        {
          "id": "w3",
          "form": "{探|さが}してた",
          "meaning": "～ていた · ~하고 있었다"
        }
      ],
      "pronunciation": "에이엔니 카와라누 카가야키 사가시테타",
      "translation": "영원히 변하지 않는 빛을 찾아 헤맸어",
      "grammar": [
        {
          "id": "g8",
          "target": "変わらぬ",
          "title": "～ぬ · ~하지 않는",
          "explanation": "変わらない→変わらぬ. 문어적 부정 표현.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g9",
          "target": "探してた",
          "title": "～ていた · ~하고 있었다",
          "explanation": "探している→探していた→探してた. 感じていた→感じてた.",
          "triggers": [
            "w3"
          ]
        }
      ]
    },
    {
      "id": "l11",
      "tokens": [
        {
          "id": "p0",
          "plain": "{僕|ぼく}らを"
        },
        {
          "id": "w1",
          "form": "{信|しん}じてみた",
          "meaning": "～てみる · ~해 보다"
        }
      ],
      "pronunciation": "보쿠라오 신지테미타",
      "translation": "우리 자신을 한번 믿어 봤어",
      "grammar": [
        {
          "id": "g10",
          "target": "信じてみた",
          "title": "～てみる · ~해 보다",
          "explanation": "試行. 信じる→信じてみる→信じてみた. 思いを込めてみる.",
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
          "plain": "{僕|ぼく}らを"
        },
        {
          "id": "w1",
          "form": "{感|かん}じてた",
          "meaning": "～ていた · ~하고 있었다"
        }
      ],
      "pronunciation": "보쿠라오 칸지테타",
      "translation": "우리 자신을 느끼고 있었어",
      "grammar": [
        {
          "id": "g9",
          "target": "感じてた",
          "title": "～ていた · ~하고 있었다",
          "explanation": "探している→探していた→探してた. 感じていた→感じてた.",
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
          "form": "{咲|さ}かせにいくよ",
          "meaning": "～せる／させる · 사역형 / ます형 어간＋に行く · ~하러 가다"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{内|うち}なる{花|はな}",
          "meaning": "～なる＋명사 · ~한, ~인"
        },
        {
          "id": "p3",
          "plain": "を"
        }
      ],
      "pronunciation": "사카세니 이쿠요 우치나루 하나오",
      "translation": "꽃피우러 갈게, 내면의 꽃을",
      "grammar": [
        {
          "id": "g11",
          "target": "咲かせにいくよ",
          "title": "～せる／させる · 사역형",
          "explanation": "咲く→咲かせる. 花が咲く(꽃이 피다)／花を咲かせる(꽃을 피우다).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g12",
          "target": "咲かせにいくよ",
          "title": "ます형 어간＋に行く · ~하러 가다",
          "explanation": "咲かせに行く, 探しに行く, 会いに行く.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g13",
          "target": "内なる花",
          "title": "～なる＋명사 · ~한, ~인",
          "explanation": "문어적 명사 수식. 内なる花, 母なる大地, 永遠なる光.",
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
          "form": "さりげなく",
          "meaning": "～なく · ~없이"
        }
      ],
      "pronunciation": "사리게나쿠",
      "translation": "자연스럽게",
      "grammar": [
        {
          "id": "g14",
          "target": "さりげなく",
          "title": "～なく · ~없이",
          "explanation": "さりげない→さりげなく. 관용적으로 자연스럽게, 아무렇지도 않게.",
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
          "id": "p0",
          "plain": "{思|おも}いを"
        },
        {
          "id": "w1",
          "form": "{込|こ}めてみる",
          "meaning": "～てみる · ~해 보다"
        }
      ],
      "pronunciation": "오모이오 코메테미루",
      "translation": "마음을 담아 봐",
      "grammar": [
        {
          "id": "g10",
          "target": "込めてみる",
          "title": "～てみる · ~해 보다",
          "explanation": "試行. 信じる→信じてみる→信じてみた. 思いを込めてみる.",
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
          "id": "w0",
          "form": "やむを{得|え}ず",
          "meaning": "～ず · ~하지 않고"
        }
      ],
      "pronunciation": "야무오 에즈",
      "translation": "어쩔 수 없이",
      "grammar": [
        {
          "id": "g15",
          "target": "やむを得ず",
          "title": "～ず · ~하지 않고",
          "explanation": "문어적 부정 연결. やむを得ず는 어쩔 수 없이. 知らずに, 忘れずに.",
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
          "plain": "{祈|いの}りを"
        },
        {
          "id": "w1",
          "form": "{込|こ}めていく",
          "meaning": "～ていく · ~해 가다"
        }
      ],
      "pronunciation": "이노리오 코메테이쿠",
      "translation": "기도하는 마음을 담아 나아가",
      "grammar": [
        {
          "id": "g1",
          "target": "込めていく",
          "title": "～ていく · ~해 가다",
          "explanation": "시간에 따른 변화·지속. 枯れる→枯れていく, 溶ける→溶けていく, 祈りを込めていく.",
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
          "form": "いつまで",
          "meaning": "～まで · ~까지"
        },
        {
          "id": "w1",
          "form": "{迷|まよ}うんだろうか",
          "meaning": "～のだろうか · ~하는 것일까"
        }
      ],
      "pronunciation": "이츠마데 마요운다로오카",
      "translation": "언제까지 헤매게 될까",
      "grammar": [
        {
          "id": "g16",
          "target": "いつまで",
          "title": "～まで · ~까지",
          "explanation": "시간·장소의 한계. いつまで迷う, いつまでも.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g3",
          "target": "迷うんだろうか",
          "title": "～のだろうか · ~하는 것일까",
          "explanation": "깊은 의문. 何が出来るのだろうか. 회화형 ～んだろうか.",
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
          "plain": "いつかは"
        },
        {
          "id": "w1",
          "form": "{分|わ}かるよな",
          "meaning": "～よな · ~겠지, ~잖아"
        }
      ],
      "pronunciation": "이츠카와 와카루요나",
      "translation": "언젠가는 알게 되겠지",
      "grammar": [
        {
          "id": "g17",
          "target": "分かるよな",
          "title": "～よな · ~겠지, ~잖아",
          "explanation": "판단 확인이나 동의. 分かるよな, 大丈夫だよな. よね보다 다소 거친 느낌.",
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
          "id": "w0",
          "form": "{誰|だれ}もが",
          "meaning": "誰もが · 누구나"
        },
        {
          "id": "p1",
          "plain": "{一人|ひとり}"
        }
      ],
      "pronunciation": "다레모가 히토리",
      "translation": "누구나 혼자이고",
      "grammar": [
        {
          "id": "g18",
          "target": "誰もが",
          "title": "誰もが · 누구나",
          "explanation": "모든 사람을 포함. 誰もが一人, 誰もが知っている.",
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
          "plain": "{全|すべ}ては{一|ひと}つ ay"
        }
      ],
      "pronunciation": "스베테와 히토츠",
      "translation": "모든 것은 하나야",
      "grammar": []
    },
    {
      "id": "l22",
      "tokens": [
        {
          "id": "p0",
          "plain": "{色々|いろいろ}な"
        },
        {
          "id": "w1",
          "form": "{姿|すがた}や{形|かたち}",
          "meaning": "～や～ · ~이나 ~ 등"
        },
        {
          "id": "p2",
          "plain": "に"
        },
        {
          "id": "w3",
          "form": "{惑|まど}わされる",
          "meaning": "～れる／られる · 수동형"
        },
        {
          "id": "p4",
          "plain": "けど"
        }
      ],
      "pronunciation": "이로이로나 스가타야 카타치니 마도와사레루케도",
      "translation": "다양한 모습과 형태에 현혹되지만",
      "grammar": [
        {
          "id": "g19",
          "target": "姿や形",
          "title": "～や～ · ~이나 ~ 등",
          "explanation": "姿や形, 花や木, 本や雑誌. と와 달리 예시로 나열.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g20",
          "target": "惑わされる",
          "title": "～れる／られる · 수동형",
          "explanation": "惑わす→惑わされる. 姿や形に惑わされる, 心を奪われる.",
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
          "id": "p0",
          "plain": "いつの{日|ひ}か {全|すべ}てが"
        },
        {
          "id": "w1",
          "form": "かわいく{思|おも}える",
          "meaning": "～く思える · ~하게 느껴지다"
        },
        {
          "id": "p2",
          "plain": "さ"
        }
      ],
      "pronunciation": "이츠노 히카 스베테가 카와이쿠 오모에루사",
      "translation": "언젠가는 모든 것이 사랑스럽게 느껴질 거야",
      "grammar": [
        {
          "id": "g21",
          "target": "かわいく思える",
          "title": "～く思える · ~하게 느껴지다",
          "explanation": "かわいい→かわいく思える. な형용사에는 に: 不思議に思える.",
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
          "id": "p0",
          "plain": "わたしは"
        },
        {
          "id": "w1",
          "form": "{何|なに}になろうか",
          "meaning": "～になろうか · ~이 될까"
        }
      ],
      "pronunciation": "와타시와 나니니 나로오카",
      "translation": "나는 무엇이 될까",
      "grammar": [
        {
          "id": "g22",
          "target": "何になろうか",
          "title": "～になろうか · ~이 될까",
          "explanation": "なる→なろう→なろうか. 의지형＋의문 か.",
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
          "form": "どんな{色|いろ}がいいかな",
          "meaning": "どんな～がいい · 어떤 ~이 좋아"
        }
      ],
      "pronunciation": "돈나 이로가 이이카나",
      "translation": "어떤 색이 좋을까",
      "grammar": [
        {
          "id": "g23",
          "target": "どんな色がいいかな",
          "title": "どんな～がいい · 어떤 ~이 좋아",
          "explanation": "원하는 종류·특성을 묻는 표현. どんな色がいいかな, どんな服がいい？",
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
          "form": "{探|さが}しにいくよ",
          "meaning": "ます형 어간＋に行く · ~하러 가다"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{内|うち}なる{花|はな}",
          "meaning": "～なる＋명사 · ~한, ~인"
        },
        {
          "id": "p3",
          "plain": "を"
        }
      ],
      "pronunciation": "사가시니 이쿠요 우치나루 하나오",
      "translation": "찾으러 갈게, 내면의 꽃을",
      "grammar": [
        {
          "id": "g12",
          "target": "探しにいくよ",
          "title": "ます형 어간＋に行く · ~하러 가다",
          "explanation": "咲かせに行く, 探しに行く, 会いに行く.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g13",
          "target": "内なる花",
          "title": "～なる＋명사 · ~한, ~인",
          "explanation": "문어적 명사 수식. 内なる花, 母なる大地, 永遠なる光.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l27",
      "tokens": [
        {
          "id": "w0",
          "form": "しわしわに",
          "meaning": "～に · 변화 결과·상태"
        },
        {
          "id": "w1",
          "form": "{萎|しお}れた{花束|はなたば}",
          "meaning": "과거형＋명사 · ~한 명사"
        },
        {
          "id": "p2",
          "plain": " {小|こ}わきに{抱|かか}えて"
        }
      ],
      "pronunciation": "시와시와니 시오레타 하나타바 코와키니 카카에테",
      "translation": "쭈글쭈글하게 시든 꽃다발을 겨드랑이에 끼고",
      "grammar": [
        {
          "id": "g6",
          "target": "しわしわに",
          "title": "～に · 변화 결과·상태",
          "explanation": "しわしわに萎れる, 一つになる, 綺麗にする.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g7",
          "target": "萎れた花束",
          "title": "과거형＋명사 · ~한 명사",
          "explanation": "萎れた花束. 枯れた花, 咲いた花처럼 동사의 과거형이 명사를 수식.",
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
          "plain": "{永遠|えいえん}に"
        },
        {
          "id": "w1",
          "form": "{変|か}わらぬ",
          "meaning": "～ぬ · ~하지 않는"
        },
        {
          "id": "p2",
          "plain": "{輝|かがや}き "
        },
        {
          "id": "w3",
          "form": "{探|さが}してた",
          "meaning": "～ていた · ~하고 있었다"
        }
      ],
      "pronunciation": "에이엔니 카와라누 카가야키 사가시테타",
      "translation": "영원히 변하지 않는 빛을 찾아 헤맸어",
      "grammar": [
        {
          "id": "g8",
          "target": "変わらぬ",
          "title": "～ぬ · ~하지 않는",
          "explanation": "変わらない→変わらぬ. 문어적 부정 표현.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g9",
          "target": "探してた",
          "title": "～ていた · ~하고 있었다",
          "explanation": "探している→探していた→探してた. 感じていた→感じてた.",
          "triggers": [
            "w3"
          ]
        }
      ]
    },
    {
      "id": "l29",
      "tokens": [
        {
          "id": "p0",
          "plain": "{僕|ぼく}らを"
        },
        {
          "id": "w1",
          "form": "{信|しん}じてみた",
          "meaning": "～てみる · ~해 보다"
        }
      ],
      "pronunciation": "보쿠라오 신지테미타",
      "translation": "우리 자신을 한번 믿어 봤어",
      "grammar": [
        {
          "id": "g10",
          "target": "信じてみた",
          "title": "～てみる · ~해 보다",
          "explanation": "試行. 信じる→信じてみる→信じてみた. 思いを込めてみる.",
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
          "plain": "{僕|ぼく}らを"
        },
        {
          "id": "w1",
          "form": "{感|かん}じてた",
          "meaning": "～ていた · ~하고 있었다"
        }
      ],
      "pronunciation": "보쿠라오 칸지테타",
      "translation": "우리 자신을 느끼고 있었어",
      "grammar": [
        {
          "id": "g9",
          "target": "感じてた",
          "title": "～ていた · ~하고 있었다",
          "explanation": "探している→探していた→探してた. 感じていた→感じてた.",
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
          "form": "{咲|さ}かせにいくよ",
          "meaning": "～せる／させる · 사역형 / ます형 어간＋に行く · ~하러 가다"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{内|うち}なる{花|はな}",
          "meaning": "～なる＋명사 · ~한, ~인"
        },
        {
          "id": "p3",
          "plain": "を"
        }
      ],
      "pronunciation": "사카세니 이쿠요 우치나루 하나오",
      "translation": "꽃피우러 갈게, 내면의 꽃을",
      "grammar": [
        {
          "id": "g11",
          "target": "咲かせにいくよ",
          "title": "～せる／させる · 사역형",
          "explanation": "咲く→咲かせる. 花が咲く(꽃이 피다)／花を咲かせる(꽃을 피우다).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g12",
          "target": "咲かせにいくよ",
          "title": "ます형 어간＋に行く · ~하러 가다",
          "explanation": "咲かせに行く, 探しに行く, 会いに行く.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g13",
          "target": "内なる花",
          "title": "～なる＋명사 · ~한, ~인",
          "explanation": "문어적 명사 수식. 内なる花, 母なる大地, 永遠なる光.",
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
          "form": "{探|さが}しにいくよ",
          "meaning": "ます형 어간＋に行く · ~하러 가다"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{内|うち}なる{花|はな}",
          "meaning": "～なる＋명사 · ~한, ~인"
        },
        {
          "id": "p3",
          "plain": "を"
        }
      ],
      "pronunciation": "사가시니 이쿠요 우치나루 하나오",
      "translation": "찾으러 갈게, 내면의 꽃을",
      "grammar": [
        {
          "id": "g12",
          "target": "探しにいくよ",
          "title": "ます형 어간＋に行く · ~하러 가다",
          "explanation": "咲かせに行く, 探しに行く, 会いに行く.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g13",
          "target": "内なる花",
          "title": "～なる＋명사 · ~한, ~인",
          "explanation": "문어적 명사 수식. 内なる花, 母なる大地, 永遠なる光.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l33",
      "tokens": [
        {
          "id": "p0",
          "plain": "My flower's here, my flower's here"
        }
      ],
      "pronunciation": "",
      "translation": "나의 꽃은 여기에 있어, 나의 꽃은 여기에 있어",
      "grammar": []
    },
    {
      "id": "l34",
      "tokens": [
        {
          "id": "p0",
          "plain": "My flower's here, my flower's here"
        }
      ],
      "pronunciation": "",
      "translation": "나의 꽃은 여기에 있어, 나의 꽃은 여기에 있어",
      "grammar": []
    }
  ]
};
