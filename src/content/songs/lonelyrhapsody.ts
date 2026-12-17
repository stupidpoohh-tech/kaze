import type { Song } from "../types";

/** User-supplied study material; keep IDs stable for saved ink. */
export const lonelyrhapsody: Song = {
  "id": "lasa-08",
  "title": "ロンリーラプソディ",
  "sections": [
    {
      "startLineId": "l01",
      "title": "1절 · 01–09"
    },
    {
      "startLineId": "l10",
      "title": "프리코러스 · 10–14"
    },
    {
      "startLineId": "l15",
      "title": "후렴 · 15–22"
    },
    {
      "startLineId": "l23",
      "title": "2절 · 23–30"
    },
    {
      "startLineId": "l31",
      "title": "후렴 · 31–38"
    },
    {
      "startLineId": "l39",
      "title": "아웃트로 · 39–42"
    }
  ],
  "lines": [
    {
      "id": "l01",
      "tokens": [
        {
          "id": "w0",
          "form": "{探|さが}しても",
          "meaning": "～ても · ~해도, ~하더라도"
        },
        {
          "id": "p1",
          "plain": " {寄|よ}り{添|そ}う"
        },
        {
          "id": "w2",
          "form": "{肩|かた}はなく",
          "meaning": "～なく · ~이 없고, ~하지 않고"
        }
      ],
      "pronunciation": "사가시테모 요리소우 카타와 나쿠",
      "translation": "아무리 찾아도 기댈 어깨는 없고",
      "grammar": [
        {
          "id": "g1",
          "target": "探しても",
          "title": "～ても · ~해도, ~하더라도",
          "explanation": "조건과 상관없이 결과가 유지됩니다. 探す→探して→探しても, 見つめる→見つめても. 探しても見つからない.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g2",
          "target": "肩はなく",
          "title": "～なく · ~이 없고, ~하지 않고",
          "explanation": "부정형을 문장 연결에 씁니다. 肩がない→肩がなく. 寄り添う肩はなく. 회화에서는 ～なくて로도 연결합니다.",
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
          "id": "p0",
          "plain": "ただ{単|たん}に "
        },
        {
          "id": "w1",
          "form": "{飲|の}まれてく",
          "meaning": "～れる／～られる · 수동형 / ～ていく · ~해 나가다"
        }
      ],
      "pronunciation": "타다 탄니 노마레테쿠",
      "translation": "그저 휩쓸려 들어가",
      "grammar": [
        {
          "id": "g3",
          "target": "飲まれてく",
          "title": "～れる／～られる · 수동형",
          "explanation": "다른 대상의 영향을 받습니다. 飲む→飲まれる. 人波に飲まれる는 인파에 휩쓸리다.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g4",
          "target": "飲まれてく",
          "title": "～ていく · ~해 나가다",
          "explanation": "시간의 흐름에 따른 진행·변화. 飲まれていく→飲まれてく(축약), 溶けていく→溶けてゆく(문학적 표현).",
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
          "id": "p0",
          "plain": "{空|から}っぽな{人波|ひとなみ}に "
        },
        {
          "id": "w1",
          "form": "{溶|と}けてゆく",
          "meaning": "～ていく · ~해 나가다"
        }
      ],
      "pronunciation": "카랏포나 히토나미니 토케테유쿠",
      "translation": "텅 빈 인파 속으로 녹아들어 가",
      "grammar": [
        {
          "id": "g4",
          "target": "溶けてゆく",
          "title": "～ていく · ~해 나가다",
          "explanation": "시간의 흐름에 따른 진행·변화. 飲まれていく→飲まれてく(축약), 溶けていく→溶けてゆく(문학적 표현).",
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
          "id": "w0",
          "form": "{見|み}つめても",
          "meaning": "～ても · ~해도, ~하더라도"
        },
        {
          "id": "p1",
          "plain": " みんな"
        },
        {
          "id": "w2",
          "form": "おんなじ",
          "meaning": "おんなじ · 同じ의 회화형"
        },
        {
          "id": "p3",
          "plain": "{顔|かお}"
        }
      ],
      "pronunciation": "미츠메테모 민나 온나지 카오",
      "translation": "아무리 바라봐도 모두 똑같은 얼굴",
      "grammar": [
        {
          "id": "g1",
          "target": "見つめても",
          "title": "～ても · ~해도, ~하더라도",
          "explanation": "조건과 상관없이 결과가 유지됩니다. 探す→探して→探しても, 見つめる→見つめても. 探しても見つからない.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g24",
          "target": "おんなじ",
          "title": "おんなじ · 同じ의 회화형",
          "explanation": "‘같다, 똑같다’는 뜻입니다.",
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
          "form": "{私|わたし}もそう",
          "meaning": "～もそう · ~도 그렇다"
        },
        {
          "id": "p1",
          "plain": " {入|い}れ{物|もの}が"
        }
      ],
      "pronunciation": "와타시모 소오 이레모노가",
      "translation": "나도 마찬가지야, 겉모습이",
      "grammar": [
        {
          "id": "g5",
          "target": "私もそう",
          "title": "～もそう · ~도 그렇다",
          "explanation": "같은 상황을 다른 대상에게 적용합니다. 私もそう, あなたもそう, みんなそう.",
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
          "plain": "ぱっと{見|み}"
        },
        {
          "id": "w1",
          "form": "ちがうだけ",
          "meaning": "～だけ · ~뿐, ~만"
        },
        {
          "id": "p2",
          "plain": " "
        },
        {
          "id": "w3",
          "form": "{溶|と}けてゆく",
          "meaning": "～ていく · ~해 나가다"
        }
      ],
      "pronunciation": "팟토미 치가우다케 토케테유쿠",
      "translation": "언뜻 보기에 다를 뿐, 녹아들어 가",
      "grammar": [
        {
          "id": "g6",
          "target": "ちがうだけ",
          "title": "～だけ · ~뿐, ~만",
          "explanation": "한정합니다. 違うだけ, ぱっと見ちがうだけ(언뜻 보기에 다를 뿐).",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g4",
          "target": "溶けてゆく",
          "title": "～ていく · ~해 나가다",
          "explanation": "시간의 흐름에 따른 진행·변화. 飲まれていく→飲まれてく(축약), 溶けていく→溶けてゆく(문학적 표현).",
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
          "form": "{溶|と}けてゆく",
          "meaning": "～ていく · ~해 나가다"
        }
      ],
      "pronunciation": "토케테유쿠",
      "translation": "녹아들어 가",
      "grammar": [
        {
          "id": "g4",
          "target": "溶けてゆく",
          "title": "～ていく · ~해 나가다",
          "explanation": "시간의 흐름에 따른 진행·변화. 飲まれていく→飲まれてく(축약), 溶けていく→溶けてゆく(문학적 표현).",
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
          "form": "{溶|と}けてゆく",
          "meaning": "～ていく · ~해 나가다"
        }
      ],
      "pronunciation": "토케테유쿠",
      "translation": "녹아들어 가",
      "grammar": [
        {
          "id": "g4",
          "target": "溶けてゆく",
          "title": "～ていく · ~해 나가다",
          "explanation": "시간의 흐름에 따른 진행·변화. 飲まれていく→飲まれてく(축약), 溶けていく→溶けてゆく(문학적 표현).",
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
          "plain": "{目|め}を{覚|さ}ます"
        }
      ],
      "pronunciation": "메오 사마스",
      "translation": "눈을 떠",
      "grammar": []
    },
    {
      "id": "l10",
      "tokens": [
        {
          "id": "w0",
          "form": "{孤独|こどく}なんて",
          "meaning": "～なんて · ~따위, ~같은 것"
        },
        {
          "id": "p1",
          "plain": "{幻想|げんそう}"
        }
      ],
      "pronunciation": "코도쿠난테 겐소오",
      "translation": "고독 따위는 환상",
      "grammar": [
        {
          "id": "g7",
          "target": "孤独なんて",
          "title": "～なんて · ~따위, ~같은 것",
          "explanation": "대상을 대수롭지 않게 여기거나 평가합니다. 孤独なんて幻想, 孤独なんてゲーム, 心配なんていらない.",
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
          "form": "{気|き}にしなきゃいい",
          "meaning": "～なきゃいい · ~하지 않으면 된다"
        },
        {
          "id": "p1",
          "plain": "の"
        }
      ],
      "pronunciation": "키니 시나캬 이이노",
      "translation": "신경 쓰지 않으면 되는 거야",
      "grammar": [
        {
          "id": "g8",
          "target": "気にしなきゃいい",
          "title": "～なきゃいい · ~하지 않으면 된다",
          "explanation": "～なければいい의 축약. 気にしない→気にしなければいい→気にしなきゃいい. 気にしなきゃいけない는 ‘신경 써야 한다’로 뜻이 반대입니다.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l12",
      "tokens": [
        {
          "id": "p0",
          "plain": "みんな{同|おな}じ{星|ほし}"
        }
      ],
      "pronunciation": "민나 오나지 호시",
      "translation": "우리 모두 같은 별",
      "grammar": []
    },
    {
      "id": "l13",
      "tokens": [
        {
          "id": "p0",
          "plain": "みんな{同|おな}じ{呼吸|こきゅう}"
        }
      ],
      "pronunciation": "민나 오나지 코큐우",
      "translation": "우리 모두 같은 숨결",
      "grammar": []
    },
    {
      "id": "l14",
      "tokens": [
        {
          "id": "p0",
          "plain": "すーはー"
        }
      ],
      "pronunciation": "스으 하아",
      "translation": "숨을 들이쉬고 내쉬고",
      "grammar": []
    },
    {
      "id": "l15",
      "tokens": [
        {
          "id": "w0",
          "form": "{何|なに}をしたの",
          "meaning": "～の？ · ~하는 거야?"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{何|なに}もしてない",
          "meaning": "何も～ない · 아무것도 ~하지 않는다 / ～てない · ～ていない의 축약형"
        },
        {
          "id": "p3",
          "plain": "よ"
        }
      ],
      "pronunciation": "나니오 시타노 나니모 시테나이요",
      "translation": "무엇을 했어? 아무것도 하지 않았어",
      "grammar": [
        {
          "id": "g9",
          "target": "何をしたの",
          "title": "～の？ · ~하는 거야?",
          "explanation": "이유·상황을 묻는 회화 의문. 何をしたの？, 何してるの？, なんで泣いてるの？, 何が悲しいの？",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g11",
          "target": "何もしてない",
          "title": "何も～ない · 아무것도 ~하지 않는다",
          "explanation": "何＋も＋부정. 何もしてない, 何も違わない, 何も分からない.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g12",
          "target": "何もしてない",
          "title": "～てない · ～ていない의 축약형",
          "explanation": "진행·상태를 부정합니다. している→していない→してない. 覚えてない도 같은 구조.",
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
          "form": "{君|きみ}は{誰|だれ}なの",
          "meaning": "～なの？ · ~인 거야?"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{僕|ぼく}は{僕|ぼく}だよ",
          "meaning": "～だよ · ~이야, ~라고"
        }
      ],
      "pronunciation": "키미와 다레나노 보쿠와 보쿠다요",
      "translation": "너는 누구야? 나는 나야",
      "grammar": [
        {
          "id": "g10",
          "target": "君は誰なの",
          "title": "～なの？ · ~인 거야?",
          "explanation": "명사·な형용사 뒤에서 설명형 질문. 君は誰なの？, 本当なの？, 元気なの？. 동사·い형용사는 の를 직접 붙입니다.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g13",
          "target": "僕は僕だよ",
          "title": "～だよ · ~이야, ~라고",
          "explanation": "명사나 な형용사 뒤에 사실 전달·강조. 僕は僕だよ, 僕は君だよ, 本当だよ.",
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
          "form": "あなたもそう",
          "meaning": "～もそう · ~도 그렇다"
        },
        {
          "id": "w1",
          "form": "でしょ",
          "meaning": "～でしょ · ~잖아, ~겠지?"
        },
        {
          "id": "p2",
          "plain": "?"
        }
      ],
      "pronunciation": "아나타모 소오데쇼?",
      "translation": "당신도 그렇잖아?",
      "grammar": [
        {
          "id": "g5",
          "target": "あなたもそう",
          "title": "～もそう · ~도 그렇다",
          "explanation": "같은 상황을 다른 대상에게 적용합니다. 私もそう, あなたもそう, みんなそう.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g14",
          "target": "でしょ",
          "title": "～でしょ · ~잖아, ~겠지?",
          "explanation": "상대에게 동의나 확인을 구합니다. でしょう의 축약. あなたもそうでしょ, みんな一人でしょ, みんな一つでしょ.",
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
          "form": "なんで",
          "meaning": "なんで／なぜ · 왜"
        },
        {
          "id": "w1",
          "form": "{泣|な}いてるの",
          "meaning": "～の？ · ~하는 거야? / ～てる · ～ている의 축약형"
        },
        {
          "id": "p2",
          "plain": " "
        },
        {
          "id": "w3",
          "form": "{何|なに}が{悲|かな}しいの",
          "meaning": "～の？ · ~하는 거야?"
        }
      ],
      "pronunciation": "난데 나이테루노 나니가 카나시이노",
      "translation": "왜 울고 있어? 무엇이 슬픈 거야?",
      "grammar": [
        {
          "id": "g16",
          "target": "なんで",
          "title": "なんで／なぜ · 왜",
          "explanation": "이유를 묻습니다. なんで는 일상 회화, なぜ는 상대적으로 중립적·문어적. どうして도 유사합니다.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g9",
          "target": "泣いてるの／何が悲しいの",
          "title": "～の？ · ~하는 거야?",
          "explanation": "이유·상황을 묻는 회화 의문. 何をしたの？, 何してるの？, なんで泣いてるの？, 何が悲しいの？",
          "triggers": [
            "w1",
            "w3"
          ]
        },
        {
          "id": "g15",
          "target": "泣いてるの",
          "title": "～てる · ～ている의 축약형",
          "explanation": "진행이나 지속. 泣いている→泣いてる, 何をしている→何してる(を와 い 생략).",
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
          "plain": "もう{分|わ}からないよ"
        }
      ],
      "pronunciation": "모오 와카라나이요",
      "translation": "이제는 모르겠어",
      "grammar": []
    },
    {
      "id": "l20",
      "tokens": [
        {
          "id": "p0",
          "plain": "あ〜あ"
        }
      ],
      "pronunciation": "아아",
      "translation": "아아",
      "grammar": []
    },
    {
      "id": "l21",
      "tokens": [
        {
          "id": "p0",
          "plain": "ため{息|いき}は{過|す}ぎ{去|さ}り"
        }
      ],
      "pronunciation": "타메이키와 스기사리",
      "translation": "한숨은 지나가고",
      "grammar": []
    },
    {
      "id": "l22",
      "tokens": [
        {
          "id": "p0",
          "plain": "もう"
        },
        {
          "id": "w1",
          "form": "{歌|うた}えない",
          "meaning": "5단 동사의 가능형 부정 · ~할 수 없다"
        },
        {
          "id": "p2",
          "plain": " ロンリーラプソディ"
        }
      ],
      "pronunciation": "모오 우타에나이 론리이 라푸소디",
      "translation": "이제는 부를 수 없는 고독의 광시곡",
      "grammar": [
        {
          "id": "g17",
          "target": "歌えない",
          "title": "5단 동사의 가능형 부정 · ~할 수 없다",
          "explanation": "歌う→歌える→歌えない, 行く→行ける→行けない. もう歌えない.",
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
          "plain": "ここはどこ みんな"
        },
        {
          "id": "w1",
          "form": "{何|なに}してるの",
          "meaning": "～の？ · ~하는 거야? / ～てる · ～ている의 축약형"
        }
      ],
      "pronunciation": "코코와 도코 민나 나니 시테루노",
      "translation": "여기는 어디야? 모두 무엇을 하고 있어?",
      "grammar": [
        {
          "id": "g9",
          "target": "何してるの",
          "title": "～の？ · ~하는 거야?",
          "explanation": "이유·상황을 묻는 회화 의문. 何をしたの？, 何してるの？, なんで泣いてるの？, 何が悲しいの？",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g15",
          "target": "何してるの",
          "title": "～てる · ～ている의 축약형",
          "explanation": "진행이나 지속. 泣いている→泣いてる, 何をしている→何してる(を와 い 생략).",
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
          "plain": "{同|おな}じ{時|とき} "
        },
        {
          "id": "w1",
          "form": "{生|い}きてても",
          "meaning": "～ていても · ~하고 있어도"
        }
      ],
      "pronunciation": "오나지 토키 이키테테모",
      "translation": "같은 시간을 살아가고 있어도",
      "grammar": [
        {
          "id": "g18",
          "target": "生きてても",
          "title": "～ていても · ~하고 있어도",
          "explanation": "～ている＋～ても. 生きる→生きている→生きていても→生きてても. 同じ時を生きてても.",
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
          "form": "なぜ",
          "meaning": "なんで／なぜ · 왜"
        },
        {
          "id": "w1",
          "form": "{誰|だれ}もいないの",
          "meaning": "～の？ · ~하는 거야? / 誰も～ない · 아무도 ~하지 않는다"
        },
        {
          "id": "p2",
          "plain": " "
        },
        {
          "id": "w3",
          "form": "{泣|な}いてやろう",
          "meaning": "～てやろう · ~해 버리겠다"
        }
      ],
      "pronunciation": "나제 다레모 이나이노 나이테야로오",
      "translation": "왜 아무도 없는 걸까? 실컷 울어 버리자",
      "grammar": [
        {
          "id": "g16",
          "target": "なぜ",
          "title": "なんで／なぜ · 왜",
          "explanation": "이유를 묻습니다. なんで는 일상 회화, なぜ는 상대적으로 중립적·문어적. どうして도 유사합니다.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g9",
          "target": "誰もいないの",
          "title": "～の？ · ~하는 거야?",
          "explanation": "이유·상황을 묻는 회화 의문. 何をしたの？, 何してるの？, なんで泣いてるの？, 何が悲しいの？",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g19",
          "target": "誰もいないの",
          "title": "誰も～ない · 아무도 ~하지 않는다",
          "explanation": "誰＋も＋부정. 誰もいない, 誰も知らない, 誰も来ない. 何も～ない는 ‘아무것도 ~하지 않는다’.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g20",
          "target": "泣いてやろう",
          "title": "～てやろう · ~해 버리겠다",
          "explanation": "강한 의지나 결심. 泣く→泣いてやろう, 笑う→笑ってやろう. 笑ったろう는 웃어 버리겠다는 방언·구어 표현으로 해석할 수 있습니다.",
          "triggers": [
            "w3"
          ]
        }
      ]
    },
    {
      "id": "l26",
      "tokens": [
        {
          "id": "w0",
          "form": "{笑|わら}ったろう",
          "meaning": "～てやろう · ~해 버리겠다"
        }
      ],
      "pronunciation": "와랏타로오",
      "translation": "실컷 웃어 버리자",
      "grammar": [
        {
          "id": "g20",
          "target": "笑ったろう",
          "title": "～てやろう · ~해 버리겠다",
          "explanation": "강한 의지나 결심. 泣く→泣いてやろう, 笑う→笑ってやろう. 笑ったろう는 웃어 버리겠다는 방언·구어 표현으로 해석할 수 있습니다.",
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
          "id": "w0",
          "form": "{孤独|こどく}なんて",
          "meaning": "～なんて · ~따위, ~같은 것"
        },
        {
          "id": "p1",
          "plain": "ゲーム"
        }
      ],
      "pronunciation": "코도쿠난테 게에무",
      "translation": "고독 따위는 게임",
      "grammar": [
        {
          "id": "g7",
          "target": "孤独なんて",
          "title": "～なんて · ~따위, ~같은 것",
          "explanation": "대상을 대수롭지 않게 여기거나 평가합니다. 孤独なんて幻想, 孤独なんてゲーム, 心配なんていらない.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l28",
      "tokens": [
        {
          "id": "w0",
          "form": "{楽|たの}しめばいい",
          "meaning": "～ばいい · ~하면 된다"
        },
        {
          "id": "p1",
          "plain": "の"
        }
      ],
      "pronunciation": "타노시메바 이이노",
      "translation": "그저 즐기면 되는 거야",
      "grammar": [
        {
          "id": "g21",
          "target": "楽しめばいい",
          "title": "～ばいい · ~하면 된다",
          "explanation": "조건형＋いい로 해결책·조언. 楽しむ→楽しめば→楽しめばいい, 行けばいい, 聞けばいい, 休めばいい. 楽しんでもいい는 허락입니다.",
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
          "id": "p0",
          "plain": "みんな"
        },
        {
          "id": "w1",
          "form": "{一人|ひとり}でしょ",
          "meaning": "～でしょ · ~잖아, ~겠지?"
        }
      ],
      "pronunciation": "민나 히토리데쇼",
      "translation": "모두 혼자잖아",
      "grammar": [
        {
          "id": "g14",
          "target": "一人でしょ",
          "title": "～でしょ · ~잖아, ~겠지?",
          "explanation": "상대에게 동의나 확인을 구합니다. でしょう의 축약. あなたもそうでしょ, みんな一人でしょ, みんな一つでしょ.",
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
          "plain": "みんな"
        },
        {
          "id": "w1",
          "form": "{一|ひと}つでしょ",
          "meaning": "～でしょ · ~잖아, ~겠지?"
        }
      ],
      "pronunciation": "민나 히토츠데쇼",
      "translation": "모두 하나잖아",
      "grammar": [
        {
          "id": "g14",
          "target": "一つでしょ",
          "title": "～でしょ · ~잖아, ~겠지?",
          "explanation": "상대에게 동의나 확인을 구합니다. でしょう의 축약. あなたもそうでしょ, みんな一人でしょ, みんな一つでしょ.",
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
          "form": "{何|なに}をしたの",
          "meaning": "～の？ · ~하는 거야?"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{何|なに}もしてない",
          "meaning": "何も～ない · 아무것도 ~하지 않는다 / ～てない · ～ていない의 축약형"
        },
        {
          "id": "p3",
          "plain": "よ"
        }
      ],
      "pronunciation": "나니오 시타노 나니모 시테나이요",
      "translation": "무엇을 했어? 아무것도 하지 않았어",
      "grammar": [
        {
          "id": "g9",
          "target": "何をしたの",
          "title": "～の？ · ~하는 거야?",
          "explanation": "이유·상황을 묻는 회화 의문. 何をしたの？, 何してるの？, なんで泣いてるの？, 何が悲しいの？",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g11",
          "target": "何もしてない",
          "title": "何も～ない · 아무것도 ~하지 않는다",
          "explanation": "何＋も＋부정. 何もしてない, 何も違わない, 何も分からない.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g12",
          "target": "何もしてない",
          "title": "～てない · ～ていない의 축약형",
          "explanation": "진행·상태를 부정합니다. している→していない→してない. 覚えてない도 같은 구조.",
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
          "form": "{君|きみ}は{誰|だれ}なの",
          "meaning": "～なの？ · ~인 거야?"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{僕|ぼく}は{君|きみ}だよ",
          "meaning": "～だよ · ~이야, ~라고"
        }
      ],
      "pronunciation": "키미와 다레나노 보쿠와 키미다요",
      "translation": "너는 누구야? 나는 너야",
      "grammar": [
        {
          "id": "g10",
          "target": "君は誰なの",
          "title": "～なの？ · ~인 거야?",
          "explanation": "명사·な형용사 뒤에서 설명형 질문. 君は誰なの？, 本当なの？, 元気なの？. 동사·い형용사는 の를 직접 붙입니다.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g13",
          "target": "僕は君だよ",
          "title": "～だよ · ~이야, ~라고",
          "explanation": "명사나 な형용사 뒤에 사실 전달·강조. 僕は僕だよ, 僕は君だよ, 本当だよ.",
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
          "id": "w0",
          "form": "{何|なに}も{違|ちが}わない",
          "meaning": "何も～ない · 아무것도 ~하지 않는다"
        },
        {
          "id": "p1",
          "plain": "よ"
        }
      ],
      "pronunciation": "나니모 치가와나이요",
      "translation": "아무것도 다르지 않아",
      "grammar": [
        {
          "id": "g11",
          "target": "何も違わない",
          "title": "何も～ない · 아무것도 ~하지 않는다",
          "explanation": "何＋も＋부정. 何もしてない, 何も違わない, 何も分からない.",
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
          "id": "w0",
          "form": "なんで",
          "meaning": "なんで／なぜ · 왜"
        },
        {
          "id": "w1",
          "form": "{泣|な}いてるの",
          "meaning": "～の？ · ~하는 거야? / ～てる · ～ている의 축약형"
        },
        {
          "id": "p2",
          "plain": " "
        },
        {
          "id": "w3",
          "form": "{何|なに}が{悲|かな}しいの",
          "meaning": "～の？ · ~하는 거야?"
        }
      ],
      "pronunciation": "난데 나이테루노 나니가 카나시이노",
      "translation": "왜 울고 있어? 무엇이 슬픈 거야?",
      "grammar": [
        {
          "id": "g16",
          "target": "なんで",
          "title": "なんで／なぜ · 왜",
          "explanation": "이유를 묻습니다. なんで는 일상 회화, なぜ는 상대적으로 중립적·문어적. どうして도 유사합니다.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g9",
          "target": "泣いてるの／何が悲しいの",
          "title": "～の？ · ~하는 거야?",
          "explanation": "이유·상황을 묻는 회화 의문. 何をしたの？, 何してるの？, なんで泣いてるの？, 何が悲しいの？",
          "triggers": [
            "w1",
            "w3"
          ]
        },
        {
          "id": "g15",
          "target": "泣いてるの",
          "title": "～てる · ～ている의 축약형",
          "explanation": "진행이나 지속. 泣いている→泣いてる, 何をしている→何してる(を와 い 생략).",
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
          "id": "p0",
          "plain": "もう{分|わ}からないよ"
        }
      ],
      "pronunciation": "모오 와카라나이요",
      "translation": "이제는 모르겠어",
      "grammar": []
    },
    {
      "id": "l36",
      "tokens": [
        {
          "id": "p0",
          "plain": "あ〜あ"
        }
      ],
      "pronunciation": "아아",
      "translation": "아아",
      "grammar": []
    },
    {
      "id": "l37",
      "tokens": [
        {
          "id": "p0",
          "plain": "ため{息|いき}は{幻|まぼろし}"
        }
      ],
      "pronunciation": "타메이키와 마보로시",
      "translation": "한숨은 환상",
      "grammar": []
    },
    {
      "id": "l38",
      "tokens": [
        {
          "id": "p0",
          "plain": "もう"
        },
        {
          "id": "w1",
          "form": "{聴|き}こえない",
          "meaning": "聞く／聞こえる · 듣다／들리다"
        },
        {
          "id": "p2",
          "plain": " ロンリーラプソディ"
        }
      ],
      "pronunciation": "모오 키코에나이 론리이 라푸소디",
      "translation": "이제는 들리지 않는 고독의 광시곡",
      "grammar": [
        {
          "id": "g23",
          "target": "聴こえない",
          "title": "聞く／聞こえる · 듣다／들리다",
          "explanation": "聞く→聞ける→聞けない(들을 수 없다). 聞こえる／聴こえる→聞こえない／聴こえない(들리지 않는다). 자연스레 지각되는 것과 가능형을 구분합니다.",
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
          "plain": "ロンリーラプソディ"
        }
      ],
      "pronunciation": "론리이 라푸소디",
      "translation": "고독의 광시곡",
      "grammar": []
    },
    {
      "id": "l40",
      "tokens": [
        {
          "id": "p0",
          "plain": "ロンリーラプソディ"
        }
      ],
      "pronunciation": "론리이 라푸소디",
      "translation": "고독의 광시곡",
      "grammar": []
    },
    {
      "id": "l41",
      "tokens": [
        {
          "id": "p0",
          "plain": "もう"
        },
        {
          "id": "w1",
          "form": "{聴|き}こえない",
          "meaning": "聞く／聞こえる · 듣다／들리다"
        },
        {
          "id": "p2",
          "plain": " ロンリーラプソディ"
        }
      ],
      "pronunciation": "모오 키코에나이 론리이 라푸소디",
      "translation": "이제는 들리지 않는 고독의 광시곡",
      "grammar": [
        {
          "id": "g23",
          "target": "聴こえない",
          "title": "聞く／聞こえる · 듣다／들리다",
          "explanation": "聞く→聞ける→聞けない(들을 수 없다). 聞こえる／聴こえる→聞こえない／聴こえない(들리지 않는다). 자연스레 지각되는 것과 가능형을 구분합니다.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l42",
      "tokens": [
        {
          "id": "w0",
          "form": "{時代遅|じだいおく}れのロンリーラプソディ",
          "meaning": "～の + 명사 · ~의, ~한"
        }
      ],
      "pronunciation": "지다이오쿠레노 론리이 라푸소디",
      "translation": "시대에 뒤처진 고독의 광시곡",
      "grammar": [
        {
          "id": "g22",
          "target": "時代遅れのロンリーラプソディ",
          "title": "～の + 명사 · ~의, ~한",
          "explanation": "명사와 명사를 연결. 時代遅れのロンリーラプソディ, 孤独の歌, 昔の歌.",
          "triggers": [
            "w0"
          ]
        }
      ]
    }
  ]
};
