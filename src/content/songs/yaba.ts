import type { Song } from "../types";

/** User-supplied study material; keep IDs stable for saved ink. */
export const yaba: Song = {
  "id": "lasa-04",
  "title": "やば。",
  "sections": [
    {
      "startLineId": "l01",
      "title": "1절 · 01–06"
    },
    {
      "startLineId": "l07",
      "title": "프리코러스 · 07–10"
    },
    {
      "startLineId": "l11",
      "title": "후렴 · 11–20"
    },
    {
      "startLineId": "l21",
      "title": "2절 · 21–26"
    },
    {
      "startLineId": "l27",
      "title": "프리코러스 · 27–30"
    },
    {
      "startLineId": "l31",
      "title": "후렴 반복 · 31–40"
    }
  ],
  "lines": [
    {
      "id": "l01",
      "tokens": [
        {
          "id": "w0",
          "form": "{気|き}づいてほしい",
          "meaning": "～てほしい · ~해 주었으면 좋겠다"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{認|みと}めてほしい",
          "meaning": "～てほしい · ~해 주었으면 좋겠다"
        }
      ],
      "pronunciation": "키즈이테 호시이 미토메테 호시이",
      "translation": "알아주기를 바랐어, 인정해 주기를 바랐어",
      "grammar": [
        {
          "id": "g1",
          "target": "気づいてほしい／認めてほしい",
          "title": "～てほしい · ~해 주었으면 좋겠다",
          "explanation": "다른 사람의 행동을 바랍니다. 気づく→気づいてほしい, 認める→認めてほしい, 愛する→愛してほしい. 愛したい(내가 사랑하고 싶다)와 비교하세요. 愛される는 사랑받다, 愛されたい는 사랑받고 싶다입니다.",
          "triggers": [
            "w0",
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
          "form": "それだけの{行為|こうい}",
          "meaning": "～だけの + 명사 · ~만을 위한"
        },
        {
          "id": "w1",
          "form": "だった",
          "meaning": "～だった · ~이었다"
        }
      ],
      "pronunciation": "소레다케노 코오이닷타",
      "translation": "그저 그것만을 위한 행동이었어",
      "grammar": [
        {
          "id": "g2",
          "target": "それだけの行為",
          "title": "～だけの + 명사 · ~만을 위한",
          "explanation": "それだけ(그것뿐)→それだけの行為. 명사를 꾸밀 때 の를 붙입니다.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g3",
          "target": "だった",
          "title": "～だった · ~이었다",
          "explanation": "명사·な형용사의 과거형. 行為だ→行為だった, 夢だ→夢だった.",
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
          "form": "{返|かえ}してほしい",
          "meaning": "～てほしい · ~해 주었으면 좋겠다"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{愛|あい}してほしい",
          "meaning": "～てほしい · ~해 주었으면 좋겠다"
        }
      ],
      "pronunciation": "카에시테 호시이 아이시테 호시이",
      "translation": "돌려주기를 바랐어, 사랑해 주기를 바랐어",
      "grammar": [
        {
          "id": "g1",
          "target": "返してほしい／愛してほしい",
          "title": "～てほしい · ~해 주었으면 좋겠다",
          "explanation": "다른 사람의 행동을 바랍니다. 気づく→気づいてほしい, 認める→認めてほしい, 愛する→愛してほしい. 愛したい(내가 사랑하고 싶다)와 비교하세요. 愛される는 사랑받다, 愛されたい는 사랑받고 싶다입니다.",
          "triggers": [
            "w0",
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l04",
      "tokens": [
        {
          "id": "p0",
          "plain": "そんなの"
        },
        {
          "id": "w1",
          "form": "{愛|あい}じゃなかった",
          "meaning": "～じゃなかった · ~이 아니었다"
        }
      ],
      "pronunciation": "손나노 아이쟈 나캇타",
      "translation": "그런 것은 사랑이 아니었어",
      "grammar": [
        {
          "id": "g4",
          "target": "愛じゃなかった",
          "title": "～じゃなかった · ~이 아니었다",
          "explanation": "명사·な형용사의 과거 부정. 愛だ→愛じゃない→愛じゃなかった. 정중한 표현 愛ではありませんでした.",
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
          "form": "{求|もと}めて",
          "meaning": "～て、～て · ~하고, ~하고"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{探|さが}して",
          "meaning": "～て、～て · ~하고, ~하고"
        },
        {
          "id": "p3",
          "plain": " "
        },
        {
          "id": "w4",
          "form": "{見|み}つけて",
          "meaning": "～て、～て · ~하고, ~하고"
        },
        {
          "id": "p5",
          "plain": " "
        },
        {
          "id": "w6",
          "form": "{失|うしな}ったけど",
          "meaning": "～けど · ~하지만"
        }
      ],
      "pronunciation": "모토메테 사가시테 미츠케테 우시낫타케도",
      "translation": "바라고, 찾고, 발견하고, 잃어버렸지만",
      "grammar": [
        {
          "id": "g5",
          "target": "求めて／探して／見つけて",
          "title": "～て、～て · ~하고, ~하고",
          "explanation": "여러 행동을 나열합니다. 求めて、探して、見つけて、失った.",
          "triggers": [
            "w0",
            "w2",
            "w4"
          ]
        },
        {
          "id": "g6",
          "target": "失ったけど",
          "title": "～けど · ~하지만",
          "explanation": "앞뒤 내용을 대비합니다. 失う→失った→失ったけど, 好きだけど, 行きたいけど.",
          "triggers": [
            "w6"
          ]
        }
      ]
    },
    {
      "id": "l06",
      "tokens": [
        {
          "id": "w0",
          "form": "{追|お}いかけ{続|つづ}ける",
          "meaning": "～続ける · 계속 ~하다"
        },
        {
          "id": "p1",
          "plain": " あの{絵空事|えそらごと}"
        }
      ],
      "pronunciation": "오이카케 츠즈케루 아노 에소라고토",
      "translation": "그 허황된 꿈을 계속해서 쫓아가",
      "grammar": [
        {
          "id": "g7",
          "target": "追いかけ続ける",
          "title": "～続ける · 계속 ~하다",
          "explanation": "동사 ます형 어간에 続ける. 追いかけ続ける, 考え続ける, 歩き続ける.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l07",
      "tokens": [
        {
          "id": "p0",
          "plain": "さっさと"
        },
        {
          "id": "w1",
          "form": "{行|い}こうか",
          "meaning": "의지형 + か · ~할까?"
        }
      ],
      "pronunciation": "삿사토 이코오카",
      "translation": "어서 갈까",
      "grammar": [
        {
          "id": "g8",
          "target": "行こうか",
          "title": "의지형 + か · ~할까?",
          "explanation": "行く→行こう→行こうか. 帰る→帰ろう→帰ろうか. 一緒に行こうか.",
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
          "plain": "もっと"
        },
        {
          "id": "w1",
          "form": "{遠|とお}く",
          "meaning": "～く · い형용사의 부사형"
        },
        {
          "id": "p2",
          "plain": "へ "
        },
        {
          "id": "w3",
          "form": "{高|たか}いとこまで",
          "meaning": "～く · い형용사의 부사형 / ～まで · ~까지"
        }
      ],
      "pronunciation": "못토 토오쿠에 타카이 토코마데",
      "translation": "더 멀리, 더 높은 곳까지",
      "grammar": [
        {
          "id": "g9",
          "target": "遠く／高いとこまで",
          "title": "～く · い형용사의 부사형",
          "explanation": "遠い→遠く(멀리), 高い→高く(높게). もっと遠くへ. 高いとこ는 형용사＋명사이며 とこ는 ところ의 축약입니다.",
          "triggers": [
            "w1",
            "w3"
          ]
        },
        {
          "id": "g11",
          "target": "高いとこまで",
          "title": "～まで · ~까지",
          "explanation": "시간·장소 범위를 나타냅니다. 墓まで行く, 高いところまで, 君が望むまで.",
          "triggers": [
            "w3"
          ]
        }
      ]
    },
    {
      "id": "l09",
      "tokens": [
        {
          "id": "p0",
          "plain": "その{目|め}を{覚|さ}まして "
        },
        {
          "id": "w1",
          "form": "どこまでも",
          "meaning": "～までも／～も · ~까지라도, 몇 번이고"
        }
      ],
      "pronunciation": "소노 메오 사마시테 도코마데모",
      "translation": "그 눈을 뜨고 어디까지라도",
      "grammar": [
        {
          "id": "g10",
          "target": "どこまでも",
          "title": "～までも／～も · ~까지라도, 몇 번이고",
          "explanation": "どこまで→どこまでも, いつまで→いつまでも, 何度→何度も. 범위나 횟수를 강조합니다.",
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
          "form": "どこまでも",
          "meaning": "～までも／～も · ~까지라도, 몇 번이고"
        }
      ],
      "pronunciation": "도코마데모",
      "translation": "끝없이",
      "grammar": [
        {
          "id": "g10",
          "target": "どこまでも",
          "title": "～までも／～も · ~까지라도, 몇 번이고",
          "explanation": "どこまで→どこまでも, いつまで→いつまでも, 何度→何度も. 범위나 횟수를 강조합니다.",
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
          "id": "w0",
          "form": "{何度|なんど}も{何度|なんど}も",
          "meaning": "～までも／～も · ~까지라도, 몇 번이고"
        },
        {
          "id": "w1",
          "form": "{墓|はか}まで",
          "meaning": "～まで · ~까지"
        },
        {
          "id": "p2",
          "plain": "{行|い}って"
        }
      ],
      "pronunciation": "난도모 난도모 하카마데 잇테",
      "translation": "몇 번이고 몇 번이고 무덤까지 찾아가",
      "grammar": [
        {
          "id": "g10",
          "target": "何度も何度も",
          "title": "～までも／～も · ~까지라도, 몇 번이고",
          "explanation": "どこまで→どこまでも, いつまで→いつまでも, 何度→何度も. 범위나 횟수를 강조합니다.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g11",
          "target": "墓まで",
          "title": "～まで · ~까지",
          "explanation": "시간·장소 범위를 나타냅니다. 墓まで行く, 高いところまで, 君が望むまで.",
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
          "form": "{何度|なんど}も{何度|なんど}も",
          "meaning": "～までも／～も · ~까지라도, 몇 번이고"
        },
        {
          "id": "p1",
          "plain": "その{手|て}{合|あ}わして"
        }
      ],
      "pronunciation": "난도모 난도모 소노 테 아와시테",
      "translation": "몇 번이고 몇 번이고 그 두 손을 모아",
      "grammar": [
        {
          "id": "g10",
          "target": "何度も何度も",
          "title": "～までも／～も · ~까지라도, 몇 번이고",
          "explanation": "どこまで→どこまでも, いつまで→いつまでも, 何度→何度も. 범위나 횟수를 강조합니다.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l13",
      "tokens": [
        {
          "id": "w0",
          "form": "やば",
          "meaning": "やば · やばい의 축약형"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "やば",
          "meaning": "やば · やばい의 축약형"
        },
        {
          "id": "p3",
          "plain": " "
        },
        {
          "id": "w4",
          "form": "やば",
          "meaning": "やば · やばい의 축약형"
        },
        {
          "id": "p5",
          "plain": " "
        },
        {
          "id": "w6",
          "form": "やば",
          "meaning": "やば · やばい의 축약형"
        }
      ],
      "pronunciation": "야바 야바 야바 야바",
      "translation": "큰일이야, 큰일이야, 큰일이야, 큰일이야",
      "grammar": [
        {
          "id": "g24",
          "target": "やば",
          "title": "やば · やばい의 축약형",
          "explanation": "상황에 따라 ‘큰일이야’, ‘위험해’, 또는 감탄으로 쓰이는 회화 표현입니다.",
          "triggers": [
            "w0",
            "w2",
            "w4",
            "w6"
          ]
        }
      ]
    },
    {
      "id": "l14",
      "tokens": [
        {
          "id": "w0",
          "form": "{傷付|きずつ}けないでよ",
          "meaning": "～ないでよ · ~하지 말아 줘"
        }
      ],
      "pronunciation": "키즈츠케나이데요",
      "translation": "상처 주지 말아 줘",
      "grammar": [
        {
          "id": "g12",
          "target": "傷付けないでよ",
          "title": "～ないでよ · ~하지 말아 줘",
          "explanation": "동사의 부정형＋で＋よ. 傷付けないでよ, 裏切らないでよ. 傷付く는 자동사(상처받다), 傷付ける는 타동사(상처 주다).",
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
          "form": "{裏切|うらぎ}らないでよ",
          "meaning": "～ないでよ · ~하지 말아 줘"
        }
      ],
      "pronunciation": "우라기라나이데요",
      "translation": "배신하지 말아 줘",
      "grammar": [
        {
          "id": "g12",
          "target": "裏切らないでよ",
          "title": "～ないでよ · ~하지 말아 줘",
          "explanation": "동사의 부정형＋で＋よ. 傷付けないでよ, 裏切らないでよ. 傷付く는 자동사(상처받다), 傷付ける는 타동사(상처 주다).",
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
          "id": "p0",
          "plain": "{愛|あい}した{日々|ひび}は"
        },
        {
          "id": "w1",
          "form": "{確|たし}かだっけ",
          "meaning": "～だっけ · ~였더라?"
        },
        {
          "id": "p2",
          "plain": "?"
        }
      ],
      "pronunciation": "아이시타 히비와 타시카닷케?",
      "translation": "사랑했던 날들은 정말이었던가?",
      "grammar": [
        {
          "id": "g13",
          "target": "確かだっけ",
          "title": "～だっけ · ~였더라?",
          "explanation": "기억을 되짚거나 확인합니다. 確かだっけ, 名前は何だっけ, 明日だったっけ.",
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
          "plain": "もう"
        },
        {
          "id": "w1",
          "form": "それ{以上|いじょう}",
          "meaning": "～以上 · ~이상"
        },
        {
          "id": "p2",
          "plain": "{何|なに}も"
        },
        {
          "id": "w3",
          "form": "{言|い}わないで",
          "meaning": "～ないでよ · ~하지 말아 줘"
        }
      ],
      "pronunciation": "모오 소레 이죠오 나니모 이와나이데",
      "translation": "이제 더 이상 아무 말도 하지 마",
      "grammar": [
        {
          "id": "g14",
          "target": "それ以上",
          "title": "～以上 · ~이상",
          "explanation": "기준·정도를 표시합니다. それ以上, これ以上. これ以上待てない.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g12",
          "target": "言わないで",
          "title": "～ないでよ · ~하지 말아 줘",
          "explanation": "동사의 부정형＋で＋よ. 傷付けないでよ, 裏切らないでよ. 傷付く는 자동사(상처받다), 傷付ける는 타동사(상처 주다).",
          "triggers": [
            "w3"
          ]
        }
      ]
    },
    {
      "id": "l18",
      "tokens": [
        {
          "id": "w0",
          "form": "{傷付|きずつ}けないから",
          "meaning": "～から · ~하니까, ~할 테니까"
        }
      ],
      "pronunciation": "키즈츠케나이카라",
      "translation": "상처 주지 않을 테니까",
      "grammar": [
        {
          "id": "g15",
          "target": "傷付けないから",
          "title": "～から · ~하니까, ~할 테니까",
          "explanation": "이유·약속·안심의 표현. 傷付けないから, 裏切らないから, 大丈夫だから.",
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
          "form": "{裏切|うらぎ}らないから",
          "meaning": "～から · ~하니까, ~할 테니까"
        }
      ],
      "pronunciation": "우라기라나이카라",
      "translation": "배신하지 않을 테니까",
      "grammar": [
        {
          "id": "g15",
          "target": "裏切らないから",
          "title": "～から · ~하니까, ~할 테니까",
          "explanation": "이유·약속·안심의 표현. 傷付けないから, 裏切らないから, 大丈夫だから.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l20",
      "tokens": [
        {
          "id": "p0",
          "plain": "もう もう もう もう"
        }
      ],
      "pronunciation": "모오 모오 모오 모오",
      "translation": "이제, 이제, 이제, 이제",
      "grammar": []
    },
    {
      "id": "l21",
      "tokens": [
        {
          "id": "p0",
          "plain": "{今|いま}さら"
        },
        {
          "id": "w1",
          "form": "{何|なに}{言|い}ったって",
          "meaning": "～たって · ~해도"
        }
      ],
      "pronunciation": "이마사라 나니 잇탓테",
      "translation": "이제 와서 무슨 말을 해도",
      "grammar": [
        {
          "id": "g16",
          "target": "何言ったって",
          "title": "～たって · ~해도",
          "explanation": "～ても와 유사한 회화체. 言う→言ったって, 泣いたって, 行ったって. 今さら何言ったって에서 を가 생략되어 있습니다.",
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
          "id": "p0",
          "plain": "{既|すで}には"
        },
        {
          "id": "w1",
          "form": "{手遅|ておく}れでって",
          "meaning": "～って · ~라고"
        }
      ],
      "pronunciation": "스데니와 테오쿠레뎃테",
      "translation": "이미 늦어 버렸다고",
      "grammar": [
        {
          "id": "g17",
          "target": "手遅れでって",
          "title": "～って · ~라고",
          "explanation": "인용의 회화적 조사. 手遅れだって言う, 手遅れだって言われる. 가사의 手遅れでって도 뒤의 言われない와 연결되는 인용으로 볼 수 있습니다.",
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
          "id": "w0",
          "form": "{言|い}われない",
          "meaning": "～れる／～られる · 수동형"
        },
        {
          "id": "w1",
          "form": "と{思|おも}ってた",
          "meaning": "～と思っていた · ~라고 생각하고 있었다"
        },
        {
          "id": "w2",
          "form": "でしょ",
          "meaning": "～でしょう／～でしょ · ~겠지, ~잖아"
        }
      ],
      "pronunciation": "이와레나이토 오못테타데쇼",
      "translation": "그런 말을 듣게 될 줄은 몰랐지?",
      "grammar": [
        {
          "id": "g18",
          "target": "言われない",
          "title": "～れる／～られる · 수동형",
          "explanation": "다른 사람에게 행동을 당하거나 영향을 받습니다. 言う→言われる→言われない, 繰り返す→繰り返される.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g19",
          "target": "と思ってた",
          "title": "～と思っていた · ~라고 생각하고 있었다",
          "explanation": "思う→思っている→思っていた→思ってた(축약형). 言われないと思ってた.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g20",
          "target": "でしょ",
          "title": "～でしょう／～でしょ · ~겠지, ~잖아",
          "explanation": "추측하거나 동의를 구합니다. 思ってたでしょ, 生きてたでしょ. でしょう의 회화 축약.",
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
          "plain": "{同|おな}じことが"
        },
        {
          "id": "w1",
          "form": "{何度|なんど}も",
          "meaning": "～までも／～も · ~까지라도, 몇 번이고"
        }
      ],
      "pronunciation": "오나지 코토가 난도모",
      "translation": "똑같은 일이 몇 번이고",
      "grammar": [
        {
          "id": "g10",
          "target": "何度も",
          "title": "～までも／～も · ~까지라도, 몇 번이고",
          "explanation": "どこまで→どこまでも, いつまで→いつまでも, 何度→何度も. 범위나 횟수를 강조합니다.",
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
          "id": "p0",
          "plain": "ただ"
        },
        {
          "id": "w1",
          "form": "{繰|く}り{返|かえ}される",
          "meaning": "～れる／～られる · 수동형"
        },
        {
          "id": "w2",
          "form": "だろう",
          "meaning": "～だろう · ~일 것이다"
        },
        {
          "id": "p3",
          "plain": "と"
        }
      ],
      "pronunciation": "타다 쿠리카에사레루 다로오토",
      "translation": "그저 반복될 것이라고",
      "grammar": [
        {
          "id": "g18",
          "target": "繰り返される",
          "title": "～れる／～られる · 수동형",
          "explanation": "다른 사람에게 행동을 당하거나 영향을 받습니다. 言う→言われる→言われない, 繰り返す→繰り返される.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g21",
          "target": "だろう",
          "title": "～だろう · ~일 것이다",
          "explanation": "추측을 나타냅니다. 繰り返される→繰り返されるだろう→繰り返されるだろうと思う.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l26",
      "tokens": [
        {
          "id": "p0",
          "plain": "{安|やす}い{夢|ゆめ}を"
        },
        {
          "id": "w1",
          "form": "{生|い}きてた",
          "meaning": "～ていた · ~하고 있었다"
        },
        {
          "id": "w2",
          "form": "でしょ",
          "meaning": "～でしょう／～でしょ · ~겠지, ~잖아"
        }
      ],
      "pronunciation": "야스이 유메오 이키테타데쇼",
      "translation": "값싼 꿈속에서 살아가고 있었지?",
      "grammar": [
        {
          "id": "g22",
          "target": "生きてた",
          "title": "～ていた · ~하고 있었다",
          "explanation": "과거의 지속적 행동·상태. 生きている→生きていた→生きてた(い 생략).",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g20",
          "target": "でしょ",
          "title": "～でしょう／～でしょ · ~겠지, ~잖아",
          "explanation": "추측하거나 동의를 구합니다. 思ってたでしょ, 生きてたでしょ. でしょう의 회화 축약.",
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
          "id": "p0",
          "plain": "{一緒|いっしょ}に"
        },
        {
          "id": "w1",
          "form": "{行|い}こうか",
          "meaning": "의지형 + か · ~할까?"
        }
      ],
      "pronunciation": "잇쇼니 이코오카",
      "translation": "함께 갈까",
      "grammar": [
        {
          "id": "g8",
          "target": "行こうか",
          "title": "의지형 + か · ~할까?",
          "explanation": "行く→行こう→行こうか. 帰る→帰ろう→帰ろうか. 一緒に行こうか.",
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
          "plain": "{誰|だれ}も"
        },
        {
          "id": "w1",
          "form": "{見捨|みす}てたりしない",
          "meaning": "～たりしない · ~하는 일 따위 하지 않는다"
        },
        {
          "id": "w2",
          "form": "から",
          "meaning": "～から · ~하니까, ~할 테니까"
        }
      ],
      "pronunciation": "다레모 미스테타리 시나이카라",
      "translation": "그 누구도 버려두지 않을 테니까",
      "grammar": [
        {
          "id": "g23",
          "target": "見捨てたりしない",
          "title": "～たりしない · ~하는 일 따위 하지 않는다",
          "explanation": "행동을 예로 들면서 부정합니다. 見捨てる→見捨てたりする→見捨てたりしない. 誰も見捨てたりしない.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g15",
          "target": "から",
          "title": "～から · ~하니까, ~할 테니까",
          "explanation": "이유·약속·안심의 표현. 傷付けないから, 裏切らないから, 大丈夫だから.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l29",
      "tokens": [
        {
          "id": "w0",
          "form": "{君|きみ}が{望|のぞ}むまで",
          "meaning": "～まで · ~까지"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "いつまでも",
          "meaning": "～までも／～も · ~까지라도, 몇 번이고"
        }
      ],
      "pronunciation": "키미가 노조무마데 이츠마데모",
      "translation": "네가 원하는 한 언제까지라도",
      "grammar": [
        {
          "id": "g11",
          "target": "君が望むまで",
          "title": "～まで · ~까지",
          "explanation": "시간·장소 범위를 나타냅니다. 墓まで行く, 高いところまで, 君が望むまで.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g10",
          "target": "いつまでも",
          "title": "～までも／～も · ~까지라도, 몇 번이고",
          "explanation": "どこまで→どこまでも, いつまで→いつまでも, 何度→何度も. 범위나 횟수를 강조합니다.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l30",
      "tokens": [
        {
          "id": "w0",
          "form": "いつまでも",
          "meaning": "～までも／～も · ~까지라도, 몇 번이고"
        },
        {
          "id": "p1",
          "plain": " ああ"
        }
      ],
      "pronunciation": "이츠마데모 아아",
      "translation": "언제까지라도, 아아",
      "grammar": [
        {
          "id": "g10",
          "target": "いつまでも",
          "title": "～までも／～も · ~까지라도, 몇 번이고",
          "explanation": "どこまで→どこまでも, いつまで→いつまでも, 何度→何度も. 범위나 횟수를 강조합니다.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l31",
      "tokens": [
        {
          "id": "w0",
          "form": "{何度|なんど}も{何度|なんど}も",
          "meaning": "～までも／～も · ~까지라도, 몇 번이고"
        },
        {
          "id": "w1",
          "form": "{墓|はか}まで",
          "meaning": "～まで · ~까지"
        },
        {
          "id": "p2",
          "plain": "{行|い}って"
        }
      ],
      "pronunciation": "난도모 난도모 하카마데 잇테",
      "translation": "몇 번이고 몇 번이고 무덤까지 찾아가",
      "grammar": [
        {
          "id": "g10",
          "target": "何度も何度も",
          "title": "～までも／～も · ~까지라도, 몇 번이고",
          "explanation": "どこまで→どこまでも, いつまで→いつまでも, 何度→何度も. 범위나 횟수를 강조합니다.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g11",
          "target": "墓まで",
          "title": "～まで · ~까지",
          "explanation": "시간·장소 범위를 나타냅니다. 墓まで行く, 高いところまで, 君が望むまで.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l32",
      "tokens": [
        {
          "id": "w0",
          "form": "{何度|なんど}も{何度|なんど}も",
          "meaning": "～までも／～も · ~까지라도, 몇 번이고"
        },
        {
          "id": "p1",
          "plain": "その{手|て}{合|あ}わして"
        }
      ],
      "pronunciation": "난도모 난도모 소노 테 아와시테",
      "translation": "몇 번이고 몇 번이고 그 두 손을 모아",
      "grammar": [
        {
          "id": "g10",
          "target": "何度も何度も",
          "title": "～までも／～も · ~까지라도, 몇 번이고",
          "explanation": "どこまで→どこまでも, いつまで→いつまでも, 何度→何度も. 범위나 횟수를 강조합니다.",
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
          "id": "w0",
          "form": "やば",
          "meaning": "やば · やばい의 축약형"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "やば",
          "meaning": "やば · やばい의 축약형"
        },
        {
          "id": "p3",
          "plain": " "
        },
        {
          "id": "w4",
          "form": "やば",
          "meaning": "やば · やばい의 축약형"
        },
        {
          "id": "p5",
          "plain": " "
        },
        {
          "id": "w6",
          "form": "やば",
          "meaning": "やば · やばい의 축약형"
        }
      ],
      "pronunciation": "야바 야바 야바 야바",
      "translation": "큰일이야, 큰일이야, 큰일이야, 큰일이야",
      "grammar": [
        {
          "id": "g24",
          "target": "やば",
          "title": "やば · やばい의 축약형",
          "explanation": "상황에 따라 ‘큰일이야’, ‘위험해’, 또는 감탄으로 쓰이는 회화 표현입니다.",
          "triggers": [
            "w0",
            "w2",
            "w4",
            "w6"
          ]
        }
      ]
    },
    {
      "id": "l34",
      "tokens": [
        {
          "id": "w0",
          "form": "{傷付|きずつ}けないでよ",
          "meaning": "～ないでよ · ~하지 말아 줘"
        }
      ],
      "pronunciation": "키즈츠케나이데요",
      "translation": "상처 주지 말아 줘",
      "grammar": [
        {
          "id": "g12",
          "target": "傷付けないでよ",
          "title": "～ないでよ · ~하지 말아 줘",
          "explanation": "동사의 부정형＋で＋よ. 傷付けないでよ, 裏切らないでよ. 傷付く는 자동사(상처받다), 傷付ける는 타동사(상처 주다).",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l35",
      "tokens": [
        {
          "id": "w0",
          "form": "{裏切|うらぎ}らないでよ",
          "meaning": "～ないでよ · ~하지 말아 줘"
        }
      ],
      "pronunciation": "우라기라나이데요",
      "translation": "배신하지 말아 줘",
      "grammar": [
        {
          "id": "g12",
          "target": "裏切らないでよ",
          "title": "～ないでよ · ~하지 말아 줘",
          "explanation": "동사의 부정형＋で＋よ. 傷付けないでよ, 裏切らないでよ. 傷付く는 자동사(상처받다), 傷付ける는 타동사(상처 주다).",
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
          "id": "p0",
          "plain": "{愛|あい}した{日々|ひび}は"
        },
        {
          "id": "w1",
          "form": "{確|たし}かだっけ",
          "meaning": "～だっけ · ~였더라?"
        },
        {
          "id": "p2",
          "plain": "?"
        }
      ],
      "pronunciation": "아이시타 히비와 타시카닷케?",
      "translation": "사랑했던 날들은 정말이었던가?",
      "grammar": [
        {
          "id": "g13",
          "target": "確かだっけ",
          "title": "～だっけ · ~였더라?",
          "explanation": "기억을 되짚거나 확인합니다. 確かだっけ, 名前は何だっけ, 明日だったっけ.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l37",
      "tokens": [
        {
          "id": "p0",
          "plain": "もう"
        },
        {
          "id": "w1",
          "form": "それ{以上|いじょう}",
          "meaning": "～以上 · ~이상"
        },
        {
          "id": "p2",
          "plain": "{何|なに}も"
        },
        {
          "id": "w3",
          "form": "{言|い}わないで",
          "meaning": "～ないでよ · ~하지 말아 줘"
        }
      ],
      "pronunciation": "모오 소레 이죠오 나니모 이와나이데",
      "translation": "이제 더 이상 아무 말도 하지 마",
      "grammar": [
        {
          "id": "g14",
          "target": "それ以上",
          "title": "～以上 · ~이상",
          "explanation": "기준·정도를 표시합니다. それ以上, これ以上. これ以上待てない.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g12",
          "target": "言わないで",
          "title": "～ないでよ · ~하지 말아 줘",
          "explanation": "동사의 부정형＋で＋よ. 傷付けないでよ, 裏切らないでよ. 傷付く는 자동사(상처받다), 傷付ける는 타동사(상처 주다).",
          "triggers": [
            "w3"
          ]
        }
      ]
    },
    {
      "id": "l38",
      "tokens": [
        {
          "id": "w0",
          "form": "{傷付|きずつ}けないから",
          "meaning": "～から · ~하니까, ~할 테니까"
        }
      ],
      "pronunciation": "키즈츠케나이카라",
      "translation": "상처 주지 않을 테니까",
      "grammar": [
        {
          "id": "g15",
          "target": "傷付けないから",
          "title": "～から · ~하니까, ~할 테니까",
          "explanation": "이유·약속·안심의 표현. 傷付けないから, 裏切らないから, 大丈夫だから.",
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
          "form": "{裏切|うらぎ}らないから",
          "meaning": "～から · ~하니까, ~할 테니까"
        }
      ],
      "pronunciation": "우라기라나이카라",
      "translation": "배신하지 않을 테니까",
      "grammar": [
        {
          "id": "g15",
          "target": "裏切らないから",
          "title": "～から · ~하니까, ~할 테니까",
          "explanation": "이유·약속·안심의 표현. 傷付けないから, 裏切らないから, 大丈夫だから.",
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
          "id": "p0",
          "plain": "もう もう もう もう"
        }
      ],
      "pronunciation": "모오 모오 모오 모오",
      "translation": "이제, 이제, 이제, 이제",
      "grammar": []
    }
  ]
};
