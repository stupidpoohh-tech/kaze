import type { Song } from "../types";

/** User-supplied study material; keep IDs stable for saved ink. */
export const sayonarabebe: Song = {
  "id": "hehn-10",
  "title": "さよならべいべ",
  "sections": [
    {
      "startLineId": "l01",
      "title": "1절 · 01–06"
    },
    {
      "startLineId": "l07",
      "title": "후렴 · 07–10"
    },
    {
      "startLineId": "l11",
      "title": "2절 · 11–16"
    },
    {
      "startLineId": "l17",
      "title": "후렴 반복 · 17–20"
    },
    {
      "startLineId": "l21",
      "title": "브리지 · 21–28"
    },
    {
      "startLineId": "l29",
      "title": "마지막 후렴 · 29–34"
    }
  ],
  "lines": [
    {
      "id": "l01",
      "tokens": [
        {
          "id": "w0",
          "form": "{来|こ}ん",
          "meaning": "～ん · ～ない의 방언형"
        },
        {
          "id": "w1",
          "form": "と{思|おも}った",
          "meaning": "～と思う · ~라고 생각하다"
        },
        {
          "id": "p2",
          "plain": " {時|とき}はすぐに{来|き}た"
        }
      ],
      "pronunciation": "콘토 오못타 토키와 스구니 키타",
      "translation": "오지 않을 줄 알았던 순간은 금세 찾아왔어",
      "grammar": [
        {
          "id": "g1",
          "target": "来ん",
          "title": "～ん · ～ない의 방언형",
          "explanation": "서일본 방언의 부정 표현. 来ない→来ん（こん）, 出来ない→出来ん, 分からない→分からん.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g2",
          "target": "と思った",
          "title": "～と思う · ~라고 생각하다",
          "explanation": "생각·판단을 と로 연결합니다. 来ると思う, 来ないと思う, 来ないと思った. 来んと思った는 ‘오지 않을 줄 알았다’입니다.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l02",
      "tokens": [
        {
          "id": "w0",
          "form": "{時間|じかん}て",
          "meaning": "～って · ~라는 것은"
        },
        {
          "id": "p1",
          "plain": "こんな "
        },
        {
          "id": "w2",
          "form": "{冷|つめ}たかった",
          "meaning": "～かった · い형용사의 과거형"
        },
        {
          "id": "w3",
          "form": "かな",
          "meaning": "～かな · ~일까, ~였나"
        }
      ],
      "pronunciation": "지칸테 콘나 츠메타캇타카나",
      "translation": "시간이라는 게 이렇게 차가웠던가",
      "grammar": [
        {
          "id": "g3",
          "target": "時間て",
          "title": "～って · ~라는 것은",
          "explanation": "회화의 주제 제시. 時間て는 時間って의 구어적 표현입니다. 日本語って難しい.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g4",
          "target": "冷たかった",
          "title": "～かった · い형용사의 과거형",
          "explanation": "마지막 い를 かった로 바꿉니다. 冷たい→冷たかった, 優しい→優しかった, 恥ずかしい→恥ずかしかった.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g5",
          "target": "かな",
          "title": "～かな · ~일까, ~였나",
          "explanation": "스스로에게 묻거나 불확실한 생각을 나타냅니다. 冷たかったかな, ええかな, 大丈夫かな.",
          "triggers": [
            "w3"
          ]
        }
      ]
    },
    {
      "id": "l03",
      "tokens": [
        {
          "id": "w0",
          "form": "{余裕|よゆう}のない",
          "meaning": "～のない · ~이 없는"
        },
        {
          "id": "p1",
          "plain": " {愛|あい}の{言葉|ことば}"
        }
      ],
      "pronunciation": "요유우노 나이 아이노 코토바",
      "translation": "여유 없는 사랑의 말",
      "grammar": [
        {
          "id": "g6",
          "target": "余裕のない",
          "title": "～のない · ~이 없는",
          "explanation": "명사를 수식할 때 が 대신 の를 쓸 수 있습니다. 余裕がない→余裕のない愛の言葉, 飾りのない言葉, 自信のない人.",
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
          "form": "{空気|くうき}の{読|よ}めぬ",
          "meaning": "～ぬ · ～ない의 문어형"
        },
        {
          "id": "p1",
          "plain": " {恋|こい}の{歌|うた}"
        }
      ],
      "pronunciation": "쿠우키노 요메누 코이노 우타",
      "translation": "분위기도 읽지 못하는 사랑 노래",
      "grammar": [
        {
          "id": "g7",
          "target": "空気の読めぬ",
          "title": "～ぬ · ～ない의 문어형",
          "explanation": "読めない→読めぬ. 空気が読めない→空気の読めぬ恋の歌(분위기를 읽지 못하는 사랑 노래).",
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
          "form": "どうかしそうや",
          "meaning": "～そう · ~할 것 같다"
        },
        {
          "id": "p1",
          "plain": "この{胸|むね}は"
        }
      ],
      "pronunciation": "도오카시소오야 코노 무네와",
      "translation": "이 마음은 어떻게 되어 버릴 것 같아",
      "grammar": [
        {
          "id": "g8",
          "target": "どうかしそうや",
          "title": "～そう · ~할 것 같다",
          "explanation": "동사 ます형 어간에 붙습니다. 泣きそう, 落ちそう, どうかしそう. や는 표준어 だ에 해당하는 방언입니다.",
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
          "plain": "なんとかしてや"
        }
      ],
      "pronunciation": "난토카 시테야",
      "translation": "어떻게 좀 해 줘",
      "grammar": []
    },
    {
      "id": "l07",
      "tokens": [
        {
          "id": "p0",
          "plain": "さよならが"
        },
        {
          "id": "w1",
          "form": "あんた",
          "meaning": "서일본 방언의 대응"
        },
        {
          "id": "p2",
          "plain": "に{捧|ささ}ぐ{愛|あい}の{言葉|ことば}"
        }
      ],
      "pronunciation": "사요나라가 안타니 사사구 아이노 코토바",
      "translation": "작별 인사가 너에게 바치는 사랑의 말이야",
      "grammar": [
        {
          "id": "g24",
          "target": "あんた",
          "title": "서일본 방언의 대응",
          "explanation": "わし＝私, あんた＝あなた, ええ＝いい, じゃ＝だ, じゃった＝だった, じゃから＝だから.",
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
          "id": "w0",
          "form": "わしかて",
          "meaning": "～かて · ~도 역시"
        },
        {
          "id": "p1",
          "plain": "ずっと"
        },
        {
          "id": "w2",
          "form": "{一緒|いっしょ}におりたかった",
          "meaning": "～たかった · ~하고 싶었다"
        },
        {
          "id": "p3",
          "plain": "わ"
        }
      ],
      "pronunciation": "와시카테 즛토 잇쇼니 오리타캇타와",
      "translation": "나도 줄곧 함께 있고 싶었어",
      "grammar": [
        {
          "id": "g9",
          "target": "わしかて",
          "title": "～かて · ~도 역시",
          "explanation": "표준어 ～だって와 비슷한 방언. わしかて＝私だって(나도 역시).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g10",
          "target": "一緒におりたかった",
          "title": "～たかった · ~하고 싶었다",
          "explanation": "희망형 たい의 과거형. 行く→行きたい→行きたかった. おる(いる에 대응)→おりたい→おりたかった.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l09",
      "tokens": [
        {
          "id": "p0",
          "plain": "{別|わか}れはみんないつか{通|とお}る"
        },
        {
          "id": "w1",
          "form": "{道|みち}じゃんか",
          "meaning": "～じゃんか · ~잖아"
        }
      ],
      "pronunciation": "와카레와 민나 이츠카 토오루 미치쟝카",
      "translation": "이별은 누구나 언젠가 지나가는 길이잖아",
      "grammar": [
        {
          "id": "g11",
          "target": "道じゃんか",
          "title": "～じゃんか · ~잖아",
          "explanation": "상대에게 사실을 상기시키거나 동의를 구합니다. 道じゃんか＝道じゃないか.",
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
          "plain": "だから{涙|なみだ}は"
        },
        {
          "id": "w1",
          "form": "{見|み}せずに",
          "meaning": "～ずに · ~하지 않고"
        },
        {
          "id": "p2",
          "plain": " さよならべいべ"
        }
      ],
      "pronunciation": "다카라 나미다와 미세즈니 사요나라 베이베",
      "translation": "그러니 눈물은 보이지 않고, 안녕 베이비",
      "grammar": [
        {
          "id": "g12",
          "target": "見せずに",
          "title": "～ずに · ~하지 않고",
          "explanation": "부정한 채 다른 행동을 합니다. 見せる→見せずに, 包む→包まずに. 涙は見せずに.",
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
          "form": "{意地|いじ}はっても",
          "meaning": "～ても · ~해도"
        },
        {
          "id": "p1",
          "plain": " すぐに"
        },
        {
          "id": "w2",
          "form": "{崩|くず}れるし",
          "meaning": "～し · ~하고, ~하니까"
        }
      ],
      "pronunciation": "이지 핫테모 스구니 쿠즈레루시",
      "translation": "고집을 부려 봐도 금세 무너지고",
      "grammar": [
        {
          "id": "g13",
          "target": "意地はっても",
          "title": "～ても · ~해도",
          "explanation": "조건과 상관없이 결과가 유지됩니다. 意地を張っても, 見栄を張っても. 가사에서는 を 생략.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g14",
          "target": "崩れるし",
          "title": "～し · ~하고, ~하니까",
          "explanation": "여러 이유나 상황을 나열합니다. すぐに崩れるし, すぐに剥がれるし. 安いし、おいしい.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l12",
      "tokens": [
        {
          "id": "w0",
          "form": "{見栄|みえ}はっても",
          "meaning": "～ても · ~해도"
        },
        {
          "id": "p1",
          "plain": " すぐに"
        },
        {
          "id": "w2",
          "form": "{剥|は}がれるし",
          "meaning": "～し · ~하고, ~하니까"
        }
      ],
      "pronunciation": "미에 핫테모 스구니 하가레루시",
      "translation": "허세를 부려 봐도 금세 벗겨지니까",
      "grammar": [
        {
          "id": "g13",
          "target": "見栄はっても",
          "title": "～ても · ~해도",
          "explanation": "조건과 상관없이 결과가 유지됩니다. 意地を張っても, 見栄を張っても. 가사에서는 を 생략.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g14",
          "target": "剥がれるし",
          "title": "～し · ~하고, ~하니까",
          "explanation": "여러 이유나 상황을 나열합니다. すぐに崩れるし, すぐに剥がれるし. 安いし、おいしい.",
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
          "form": "{飾|かざ}りのない",
          "meaning": "～のない · ~이 없는"
        },
        {
          "id": "p1",
          "plain": " {愛|あい}の{言葉|ことば}"
        }
      ],
      "pronunciation": "카자리노 나이 아이노 코토바",
      "translation": "꾸밈없는 사랑의 말",
      "grammar": [
        {
          "id": "g6",
          "target": "飾りのない",
          "title": "～のない · ~이 없는",
          "explanation": "명사를 수식할 때 が 대신 の를 쓸 수 있습니다. 余裕がない→余裕のない愛の言葉, 飾りのない言葉, 自信のない人.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l14",
      "tokens": [
        {
          "id": "p0",
          "plain": "カッコの{悪|わる}い {恋|こい}の{歌|うた}"
        }
      ],
      "pronunciation": "캇코노 와루이 코이노 우타",
      "translation": "폼 나지 않는 사랑 노래",
      "grammar": []
    },
    {
      "id": "l15",
      "tokens": [
        {
          "id": "p0",
          "plain": "あんたに"
        },
        {
          "id": "w1",
          "form": "{聴|き}かすだけだから",
          "meaning": "～だけだから · ~할 뿐이니까"
        }
      ],
      "pronunciation": "안타니 키카스 다케다카라",
      "translation": "너에게만 들려주는 거니까",
      "grammar": [
        {
          "id": "g15",
          "target": "聴かすだけだから",
          "title": "～だけだから · ~할 뿐이니까",
          "explanation": "だけ＋だから. 聴かす→聴かすだけ→聴かすだけだから. 聴かす는 聴かせる와 비슷한 구어적 표현.",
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
          "form": "それでいいでしょ",
          "meaning": "～でいい · ~이면 된다"
        }
      ],
      "pronunciation": "소레데 이이데쇼",
      "translation": "그거면 됐잖아",
      "grammar": [
        {
          "id": "g16",
          "target": "それでいいでしょ",
          "title": "～でいい · ~이면 된다",
          "explanation": "선택·조건으로 충분함을 나타냅니다. それでいい, これでいい, 一つでいい. それでいいでしょ.",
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
          "plain": "さよならが"
        },
        {
          "id": "w1",
          "form": "あんた",
          "meaning": "서일본 방언의 대응"
        },
        {
          "id": "p2",
          "plain": "に{捧|ささ}ぐ{愛|あい}の{言葉|ことば}"
        }
      ],
      "pronunciation": "사요나라가 안타니 사사구 아이노 코토바",
      "translation": "작별 인사가 너에게 바치는 사랑의 말이야",
      "grammar": [
        {
          "id": "g24",
          "target": "あんた",
          "title": "서일본 방언의 대응",
          "explanation": "わし＝私, あんた＝あなた, ええ＝いい, じゃ＝だ, じゃった＝だった, じゃから＝だから.",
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
          "form": "わしかて",
          "meaning": "～かて · ~도 역시"
        },
        {
          "id": "p1",
          "plain": "ずっと"
        },
        {
          "id": "w2",
          "form": "{一緒|いっしょ}におりたかった",
          "meaning": "～たかった · ~하고 싶었다"
        },
        {
          "id": "p3",
          "plain": "わ"
        }
      ],
      "pronunciation": "와시카테 즛토 잇쇼니 오리타캇타와",
      "translation": "나도 줄곧 함께 있고 싶었어",
      "grammar": [
        {
          "id": "g9",
          "target": "わしかて",
          "title": "～かて · ~도 역시",
          "explanation": "표준어 ～だって와 비슷한 방언. わしかて＝私だって(나도 역시).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g10",
          "target": "一緒におりたかった",
          "title": "～たかった · ~하고 싶었다",
          "explanation": "희망형 たい의 과거형. 行く→行きたい→行きたかった. おる(いる에 대응)→おりたい→おりたかった.",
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
          "id": "p0",
          "plain": "{別|わか}れはみんないつか{通|とお}る"
        },
        {
          "id": "w1",
          "form": "{道|みち}じゃんか",
          "meaning": "～じゃんか · ~잖아"
        }
      ],
      "pronunciation": "와카레와 민나 이츠카 토오루 미치쟝카",
      "translation": "이별은 누구나 언젠가 지나가는 길이잖아",
      "grammar": [
        {
          "id": "g11",
          "target": "道じゃんか",
          "title": "～じゃんか · ~잖아",
          "explanation": "상대에게 사실을 상기시키거나 동의를 구합니다. 道じゃんか＝道じゃないか.",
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
          "plain": "だから{涙|なみだ}は"
        },
        {
          "id": "w1",
          "form": "{見|み}せずに",
          "meaning": "～ずに · ~하지 않고"
        },
        {
          "id": "p2",
          "plain": " さよならべいべ"
        }
      ],
      "pronunciation": "다카라 나미다와 미세즈니 사요나라 베이베",
      "translation": "그러니 눈물은 보이지 않고, 안녕 베이비",
      "grammar": [
        {
          "id": "g12",
          "target": "見せずに",
          "title": "～ずに · ~하지 않고",
          "explanation": "부정한 채 다른 행동을 합니다. 見せる→見せずに, 包む→包まずに. 涙は見せずに.",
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
          "id": "p0",
          "plain": "{煩|わずら}わしいから {何|なに}にも"
        },
        {
          "id": "w1",
          "form": "{包|つつ}まずにおく",
          "meaning": "～ずに · ~하지 않고 / ～ずにおく · ~하지 않은 채로 두다"
        },
        {
          "id": "p2",
          "plain": "わ"
        }
      ],
      "pronunciation": "와즈라와시이카라 나니니모 츠츠마즈니 오쿠와",
      "translation": "번거로우니까 아무런 포장도 하지 않을게",
      "grammar": [
        {
          "id": "g12",
          "target": "包まずにおく",
          "title": "～ずに · ~하지 않고",
          "explanation": "부정한 채 다른 행동을 합니다. 見せる→見せずに, 包む→包まずに. 涙は見せずに.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g17",
          "target": "包まずにおく",
          "title": "～ずにおく · ~하지 않은 채로 두다",
          "explanation": "의도적으로 하지 않고 유지합니다. 包まずにおく, 言わずにおく, 触らずにおく. 마음을 포장하지 않겠다는 비유.",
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
          "plain": "{紛|まぎ}らわしいから "
        },
        {
          "id": "w1",
          "form": "まっすぐな{言葉|ことば}にする",
          "meaning": "～にする · ~로 하다"
        },
        {
          "id": "p2",
          "plain": "わ"
        }
      ],
      "pronunciation": "마기라와시이카라 맛스구나 코토바니 스루와",
      "translation": "헷갈리게 하기 싫으니까 솔직한 말로 전할게",
      "grammar": [
        {
          "id": "g18",
          "target": "まっすぐな言葉にする",
          "title": "～にする · ~로 하다",
          "explanation": "선택·의도적 상태 변화를 나타냅니다. まっすぐな言葉にする, 簡単にする, これにする. ～になる와 비교하세요.",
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
          "plain": "{気恥|きは}ずかしいから {置|お}き{手紙|てがみ}だけで"
        },
        {
          "id": "w1",
          "form": "{許|ゆる}してな",
          "meaning": "～てな · ~해 줘, ~해"
        }
      ],
      "pronunciation": "키하즈카시이카라 오키테가미 다케데 유루시테나",
      "translation": "쑥스러우니까 편지 한 장만 남기는 것을 용서해 줘",
      "grammar": [
        {
          "id": "g19",
          "target": "許してな",
          "title": "～てな · ~해 줘, ~해",
          "explanation": "구어적 부탁이나 동의를 나타냅니다. 許してな, 待ってな. ～てね와 비슷합니다.",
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
          "plain": "もう{行|い}く{時間|じかん}か {最後|さいご}までカッコ{悪|わる}い"
        },
        {
          "id": "w1",
          "form": "わしじゃった",
          "meaning": "서일본 방언의 대응"
        },
        {
          "id": "p2",
          "plain": "な"
        }
      ],
      "pronunciation": "모오 이쿠 지칸카 사이고마데 캇코와루이 와시쟛타나",
      "translation": "벌써 갈 시간이구나, 마지막까지 멋없는 나였네",
      "grammar": [
        {
          "id": "g24",
          "target": "わしじゃった",
          "title": "서일본 방언의 대응",
          "explanation": "わし＝私, あんた＝あなた, ええ＝いい, じゃ＝だ, じゃった＝だった, じゃから＝だから.",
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
          "plain": "{新|あたら}しい{扉|とびら}を{叩|たた}き{割|わ}った"
        }
      ],
      "pronunciation": "아타라시이 토비라오 타타키왓타",
      "translation": "새로운 문을 두드려 부쉈어",
      "grammar": []
    },
    {
      "id": "l26",
      "tokens": [
        {
          "id": "p0",
          "plain": "{前|まえ}に"
        },
        {
          "id": "w1",
          "form": "{進|すす}むことしか{出来|でき}ん",
          "meaning": "～ん · ～ない의 방언형 / ～しか～ない · ~밖에 없다"
        },
        {
          "id": "p2",
          "plain": "{道|みち}"
        },
        {
          "id": "w3",
          "form": "じゃから",
          "meaning": "서일본 방언의 대응"
        }
      ],
      "pronunciation": "마에니 스스무 코토시카 데킨 미치쟈카라",
      "translation": "앞으로 나아가는 것밖에는 할 수 없는 길이니까",
      "grammar": [
        {
          "id": "g1",
          "target": "進むことしか出来ん",
          "title": "～ん · ～ない의 방언형",
          "explanation": "서일본 방언의 부정 표현. 来ない→来ん（こん）, 出来ない→出来ん, 分からない→分からん.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g20",
          "target": "進むことしか出来ん",
          "title": "～しか～ない · ~밖에 없다",
          "explanation": "부정과 함께 사용합니다. 進むことしか出来ない＝進むことしか出来ん. 一つしかない.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g24",
          "target": "じゃから",
          "title": "서일본 방언의 대응",
          "explanation": "わし＝私, あんた＝あなた, ええ＝いい, じゃ＝だ, じゃった＝だった, じゃから＝だから.",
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
          "id": "w0",
          "form": "{泣|な}いとる",
          "meaning": "～とる · ～ている의 방언형"
        },
        {
          "id": "p1",
          "plain": "{時間|じかん}も"
        },
        {
          "id": "w2",
          "form": "ないようになる",
          "meaning": "～ようになる · ~하게 되다"
        },
        {
          "id": "p3",
          "plain": "けどな {今|いま}"
        }
      ],
      "pronunciation": "나이토루 지칸모 나이 요오니 나루케도나 이마",
      "translation": "이제는 울고 있을 시간조차 없어지겠지만",
      "grammar": [
        {
          "id": "g22",
          "target": "泣いとる",
          "title": "～とる · ～ている의 방언형",
          "explanation": "진행·결과 상태. 泣いている→泣いとる, 見ている→見とる, 見ていない→見とらん. 단순 い 생략과는 다른 방언 형태.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g21",
          "target": "ないようになる",
          "title": "～ようになる · ~하게 되다",
          "explanation": "이전과 다른 상태·능력으로 변화합니다. 日本語が話せるようになる, 泣く時間もないようになる.",
          "triggers": [
            "w2"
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
          "form": "{見|み}とらん",
          "meaning": "～ん · ～ない의 방언형 / ～とる · ～ている의 방언형"
        },
        {
          "id": "p2",
          "plain": "から"
        },
        {
          "id": "w3",
          "form": "{少|すこ}しくらい",
          "meaning": "～くらい · ~정도, ~쯤"
        },
        {
          "id": "w4",
          "form": "ええかな",
          "meaning": "～かな · ~일까, ~였나 / 서일본 방언의 대응"
        },
        {
          "id": "p5",
          "plain": " なぁええよな"
        }
      ],
      "pronunciation": "다레모 미토란카라 스코시쿠라이 에에카나 나아 에에요나",
      "translation": "아무도 보고 있지 않으니까 조금쯤 울어도 괜찮겠지, 응 괜찮지?",
      "grammar": [
        {
          "id": "g1",
          "target": "見とらん",
          "title": "～ん · ～ない의 방언형",
          "explanation": "서일본 방언의 부정 표현. 来ない→来ん（こん）, 出来ない→出来ん, 分からない→分からん.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g22",
          "target": "見とらん",
          "title": "～とる · ～ている의 방언형",
          "explanation": "진행·결과 상태. 泣いている→泣いとる, 見ている→見とる, 見ていない→見とらん. 단순 い 생략과는 다른 방언 형태.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g23",
          "target": "少しくらい",
          "title": "～くらい · ~정도, ~쯤",
          "explanation": "대략적인 수량과 정도. 少しくらい, 少しくらいええかな.",
          "triggers": [
            "w3"
          ]
        },
        {
          "id": "g5",
          "target": "ええかな",
          "title": "～かな · ~일까, ~였나",
          "explanation": "스스로에게 묻거나 불확실한 생각을 나타냅니다. 冷たかったかな, ええかな, 大丈夫かな.",
          "triggers": [
            "w4"
          ]
        },
        {
          "id": "g24",
          "target": "ええかな",
          "title": "서일본 방언의 대응",
          "explanation": "わし＝私, あんた＝あなた, ええ＝いい, じゃ＝だ, じゃった＝だった, じゃから＝だから.",
          "triggers": [
            "w4"
          ]
        }
      ]
    },
    {
      "id": "l29",
      "tokens": [
        {
          "id": "p0",
          "plain": "さよならが"
        },
        {
          "id": "w1",
          "form": "あんた",
          "meaning": "서일본 방언의 대응"
        },
        {
          "id": "p2",
          "plain": "に{捧|ささ}ぐ{愛|あい}の{言葉|ことば}"
        }
      ],
      "pronunciation": "사요나라가 안타니 사사구 아이노 코토바",
      "translation": "작별 인사가 너에게 바치는 사랑의 말이야",
      "grammar": [
        {
          "id": "g24",
          "target": "あんた",
          "title": "서일본 방언의 대응",
          "explanation": "わし＝私, あんた＝あなた, ええ＝いい, じゃ＝だ, じゃった＝だった, じゃから＝だから.",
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
          "id": "w0",
          "form": "わしかて",
          "meaning": "～かて · ~도 역시"
        },
        {
          "id": "p1",
          "plain": "ずっと"
        },
        {
          "id": "w2",
          "form": "{一緒|いっしょ}におりたかった",
          "meaning": "～たかった · ~하고 싶었다"
        },
        {
          "id": "p3",
          "plain": "わ"
        }
      ],
      "pronunciation": "와시카테 즛토 잇쇼니 오리타캇타와",
      "translation": "나도 줄곧 함께 있고 싶었어",
      "grammar": [
        {
          "id": "g9",
          "target": "わしかて",
          "title": "～かて · ~도 역시",
          "explanation": "표준어 ～だって와 비슷한 방언. わしかて＝私だって(나도 역시).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g10",
          "target": "一緒におりたかった",
          "title": "～たかった · ~하고 싶었다",
          "explanation": "희망형 たい의 과거형. 行く→行きたい→行きたかった. おる(いる에 대응)→おりたい→おりたかった.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l31",
      "tokens": [
        {
          "id": "p0",
          "plain": "{別|わか}れはみんないつか{通|とお}る"
        },
        {
          "id": "w1",
          "form": "{道|みち}じゃんか",
          "meaning": "～じゃんか · ~잖아"
        }
      ],
      "pronunciation": "와카레와 민나 이츠카 토오루 미치쟝카",
      "translation": "이별은 누구나 언젠가 지나가는 길이잖아",
      "grammar": [
        {
          "id": "g11",
          "target": "道じゃんか",
          "title": "～じゃんか · ~잖아",
          "explanation": "상대에게 사실을 상기시키거나 동의를 구합니다. 道じゃんか＝道じゃないか.",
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
          "id": "p0",
          "plain": "だから{涙|なみだ}は"
        },
        {
          "id": "w1",
          "form": "{見|み}せずに",
          "meaning": "～ずに · ~하지 않고"
        },
        {
          "id": "p2",
          "plain": " さよならべいべ"
        }
      ],
      "pronunciation": "다카라 나미다와 미세즈니 사요나라 베이베",
      "translation": "그러니 눈물은 보이지 않고, 안녕 베이비",
      "grammar": [
        {
          "id": "g12",
          "target": "見せずに",
          "title": "～ずに · ~하지 않고",
          "explanation": "부정한 채 다른 행동을 합니다. 見せる→見せずに, 包む→包まずに. 涙は見せずに.",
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
          "id": "p0",
          "plain": "だから{笑|わら}って{手|て}を{振|ふ}る さよならべいべ"
        }
      ],
      "pronunciation": "다카라 와랏테 테오 후루 사요나라 베이베",
      "translation": "그러니 웃으며 손을 흔들어, 안녕 베이비",
      "grammar": []
    },
    {
      "id": "l34",
      "tokens": [
        {
          "id": "p0",
          "plain": "さよならべいべ"
        }
      ],
      "pronunciation": "사요나라 베이베",
      "translation": "안녕, 베이비",
      "grammar": []
    }
  ]
};
