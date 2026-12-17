import type { Song } from "../types";

/** User-supplied study material; keep IDs stable for saved ink. */
export const seishunbyou: Song = {
  "id": "lasa-10",
  "title": "青春病",
  "sections": [
    {
      "startLineId": "l01",
      "title": "도입 · 01–05"
    },
    {
      "startLineId": "l06",
      "title": "1절 · 06–11"
    },
    {
      "startLineId": "l12",
      "title": "프리코러스 · 12–19"
    },
    {
      "startLineId": "l20",
      "title": "후렴 반복 · 20–24"
    },
    {
      "startLineId": "l25",
      "title": "2절 · 25–35"
    },
    {
      "startLineId": "l36",
      "title": "브리지 · 36–43"
    },
    {
      "startLineId": "l44",
      "title": "마지막 절 · 44–49"
    }
  ],
  "lines": [
    {
      "id": "l01",
      "tokens": [
        {
          "id": "w0",
          "form": "{青春|せいしゅん}の{病|やまい}に{侵|おか}され",
          "meaning": "～に～れる／～られる · 수동형"
        }
      ],
      "pronunciation": "세이슌노 야마이니 오카사레",
      "translation": "청춘이라는 병에 잠식되어",
      "grammar": [
        {
          "id": "g1",
          "target": "青春の病に侵され",
          "title": "～に～れる／～られる · 수동형",
          "explanation": "다른 대상의 영향을 받습니다. 侵す→侵される, 青春の病に侵される, 心を奪われる. に는 영향을 주는 대상입니다.",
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
          "form": "{儚|はかな}いものばかり",
          "meaning": "～ばかり · ~만, ~뿐"
        },
        {
          "id": "p1",
          "plain": "{求|もと}めて"
        }
      ],
      "pronunciation": "하카나이 모노바카리 모토메테",
      "translation": "덧없는 것들만을 갈구하며",
      "grammar": [
        {
          "id": "g2",
          "target": "儚いものばかり",
          "title": "～ばかり · ~만, ~뿐",
          "explanation": "특정 대상·행동에 치우친 상태. 儚いものばかり求める, 遊んでばかりいる. ばっか의 원형입니다.",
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
          "form": "いつの{日|ひ}か",
          "meaning": "いつの日か · 언젠가"
        },
        {
          "id": "w1",
          "form": "{粉|こな}になって",
          "meaning": "～になって · ~이 되어서"
        },
        {
          "id": "w2",
          "form": "{散|ち}るだけ",
          "meaning": "～だけ · ~할 뿐"
        }
      ],
      "pronunciation": "이츠노 히카 코나니 낫테 치루다케",
      "translation": "언젠가 가루가 되어 흩어질 뿐",
      "grammar": [
        {
          "id": "g3",
          "target": "いつの日か",
          "title": "いつの日か · 언젠가",
          "explanation": "정확하지 않은 미래 시점. いつか와 비슷하지만 더 문학적인 느낌. いつの日か会える.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g4",
          "target": "粉になって",
          "title": "～になって · ~이 되어서",
          "explanation": "상태 변화 후의 행동. 粉になる→粉になって散る, 大人になる→大人になって分かる.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g30",
          "target": "散るだけ",
          "title": "～だけ · ~할 뿐",
          "explanation": "행동의 한정. 粉になって散るだけ, 粉になって知るだけ.",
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
          "id": "p0",
          "plain": "{青春|せいしゅん}は"
        },
        {
          "id": "w1",
          "form": "どどめ{色|いろ}",
          "meaning": "どどめ色 · 탁하고 어두운 보랏빛"
        }
      ],
      "pronunciation": "세이슌와 도도메이로",
      "translation": "청춘은 탁한 검붉은 보랏빛",
      "grammar": [
        {
          "id": "g31",
          "target": "どどめ色",
          "title": "どどめ色 · 탁하고 어두운 보랏빛",
          "explanation": "일정한 색상으로 명확히 정의되지 않는 표현으로, 제공 자료의 해석을 적용했습니다.",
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
          "plain": "{青春|せいしゅん}にサヨナラを"
        }
      ],
      "pronunciation": "세이슌니 사요나라오",
      "translation": "청춘에 작별 인사를",
      "grammar": []
    },
    {
      "id": "l06",
      "tokens": [
        {
          "id": "p0",
          "plain": "ヤメた あんなことあの{日|ひ}でもうヤメた"
        }
      ],
      "pronunciation": "야메타 안나 코토 아노 히데 모오 야메타",
      "translation": "그만뒀어, 그런 일은 그날로 이미 그만뒀어",
      "grammar": []
    },
    {
      "id": "l07",
      "tokens": [
        {
          "id": "w0",
          "form": "と{思|おも}ってた",
          "meaning": "～と思っていた · ~라고 생각하고 있었다"
        },
        {
          "id": "p1",
          "plain": " でも{違|ちが}った"
        }
      ],
      "pronunciation": "토 오못테타 데모 치갓타",
      "translation": "그렇게 생각했어, 하지만 아니었어",
      "grammar": [
        {
          "id": "g5",
          "target": "と思ってた",
          "title": "～と思っていた · ~라고 생각하고 있었다",
          "explanation": "과거에 가지고 있던 생각. ヤメたと思っていた, 無理だと思っていた. 思っていた→思ってた(い 생략).",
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
          "plain": "{僕|ぼく}は "
        },
        {
          "id": "w1",
          "form": "{自分|じぶん}が{思|おも}うほど",
          "meaning": "～ほど · ~만큼, ~할 정도로"
        },
        {
          "id": "w2",
          "form": "{強|つよ}くはなかった",
          "meaning": "～くはなかった · ~하지는 않았다"
        }
      ],
      "pronunciation": "보쿠와 지분가 오모우호도 츠요쿠와 나캇타",
      "translation": "나는 내가 생각하는 만큼 강하지 않았어",
      "grammar": [
        {
          "id": "g6",
          "target": "自分が思うほど",
          "title": "～ほど · ~만큼, ~할 정도로",
          "explanation": "비교 기준과 정도. 自分が思うほど, 自分が思うほど強くはなかった, 思ったほど難しくない.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g7",
          "target": "強くはなかった",
          "title": "～くはなかった · ~하지는 않았다",
          "explanation": "い형용사의 과거 부정 강조. 強い→強くない→強くなかった→強くはなかった. 弱くはなかった.",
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
          "plain": "ムリだ "
        },
        {
          "id": "w1",
          "form": "{絶|た}ち{切|き}ってしまう",
          "meaning": "～てしまう · ~해 버리다"
        },
        {
          "id": "w2",
          "form": "なんて",
          "meaning": "～なんて · ~하다니, ~하는 것 따위"
        },
        {
          "id": "p3",
          "plain": "ムリだ"
        }
      ],
      "pronunciation": "무리다 타치킷테 시마우난테 무리다",
      "translation": "불가능해, 완전히 끊어 버리는 건 불가능해",
      "grammar": [
        {
          "id": "g8",
          "target": "絶ち切ってしまう",
          "title": "～てしまう · ~해 버리다",
          "explanation": "완료나 의도하지 않은 결과. 絶ち切る→絶ち切ってしまう, 忘れる→忘れてしまう→忘れちゃう.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g9",
          "target": "なんて",
          "title": "～なんて · ~하다니, ~하는 것 따위",
          "explanation": "명사·동사 뒤에서 놀라움·부정적 평가. 絶ち切ってしまうなんて無理だ, 信じるなんて無理だ.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l10",
      "tokens": [
        {
          "id": "w0",
          "form": "と{思|おも}ってた",
          "meaning": "～と思っていた · ~라고 생각하고 있었다"
        },
        {
          "id": "p1",
          "plain": " でも{違|ちが}った"
        }
      ],
      "pronunciation": "토 오못테타 데모 치갓타",
      "translation": "그렇게 생각했어, 하지만 아니었어",
      "grammar": [
        {
          "id": "g5",
          "target": "と思ってた",
          "title": "～と思っていた · ~라고 생각하고 있었다",
          "explanation": "과거에 가지고 있던 생각. ヤメたと思っていた, 無理だと思っていた. 思っていた→思ってた(い 생략).",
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
          "plain": "{僕|ぼく}は "
        },
        {
          "id": "w1",
          "form": "{自分|じぶん}が{思|おも}うほど",
          "meaning": "～ほど · ~만큼, ~할 정도로"
        },
        {
          "id": "w2",
          "form": "{弱|よわ}くはなかった",
          "meaning": "～くはなかった · ~하지는 않았다"
        }
      ],
      "pronunciation": "보쿠와 지분가 오모우호도 요와쿠와 나캇타",
      "translation": "나는 내가 생각하는 만큼 약하지도 않았어",
      "grammar": [
        {
          "id": "g6",
          "target": "自分が思うほど",
          "title": "～ほど · ~만큼, ~할 정도로",
          "explanation": "비교 기준과 정도. 自分が思うほど, 自分が思うほど強くはなかった, 思ったほど難しくない.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g7",
          "target": "弱くはなかった",
          "title": "～くはなかった · ~하지는 않았다",
          "explanation": "い형용사의 과거 부정 강조. 強い→強くない→強くなかった→強くはなかった. 弱くはなかった.",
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
          "id": "p0",
          "plain": "{君|きみ}の{声|こえ}が {君|きみ}の{声|こえ}が"
        }
      ],
      "pronunciation": "키미노 코에가 키미노 코에가",
      "translation": "너의 목소리가, 너의 목소리가",
      "grammar": []
    },
    {
      "id": "l13",
      "tokens": [
        {
          "id": "w0",
          "form": "{頭|あたま}かすめては",
          "meaning": "～ては · ~할 때마다, ~하고는"
        },
        {
          "id": "p1",
          "plain": "{焦|あせ}る"
        }
      ],
      "pronunciation": "아타마 카스메테와 아세루",
      "translation": "머릿속을 스칠 때마다 초조해져",
      "grammar": [
        {
          "id": "g10",
          "target": "頭かすめては",
          "title": "～ては · ~할 때마다, ~하고는",
          "explanation": "반복되는 행동. 頭をかすめては焦る, 進んでは下がる. ガーデン의 咲いては枯れ와 같은 문법.",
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
          "id": "w0",
          "form": "こんなままじゃ",
          "meaning": "～まま · ~한 상태로"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "こんなままじゃ",
          "meaning": "～まま · ~한 상태로"
        }
      ],
      "pronunciation": "콘나 마마쟈 콘나 마마쟈",
      "translation": "이런 상태로는, 이런 상태로는",
      "grammar": [
        {
          "id": "g11",
          "target": "こんなままじゃ",
          "title": "～まま · ~한 상태로",
          "explanation": "상태를 유지합니다. こんなまま→こんなままでは→こんなままじゃ. このままじゃだめだ.",
          "triggers": [
            "w0",
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l15",
      "tokens": [
        {
          "id": "p0",
          "plain": "{僕|ぼく}はここで{息絶|いきた}える"
        }
      ],
      "pronunciation": "보쿠와 코코데 이키타에루",
      "translation": "나는 여기서 숨이 끊어질 거야",
      "grammar": []
    },
    {
      "id": "l16",
      "tokens": [
        {
          "id": "w0",
          "form": "{止|と}まることなく",
          "meaning": "～ことなく · ~하지 않고"
        },
        {
          "id": "w1",
          "form": "{走|はし}り{続|つづ}けてきた",
          "meaning": "～続けてきた · 계속 ~해 왔다"
        }
      ],
      "pronunciation": "토마루 코토나쿠 하시리츠즈케테키타",
      "translation": "멈추지 않고 계속 달려왔어",
      "grammar": [
        {
          "id": "g12",
          "target": "止まることなく",
          "title": "～ことなく · ~하지 않고",
          "explanation": "하지 않은 채 다른 행동을 지속. 止まる→止まることなく, 止まることなく走る. 止まらずに走る와 의미가 비슷하지만 더 문어적입니다.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g13",
          "target": "走り続けてきた",
          "title": "～続けてきた · 계속 ~해 왔다",
          "explanation": "지속 続ける＋과거에서 현재까지 ～てくる. 走る→走り続ける→走り続けてきた. 考え続けてきた.",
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
          "plain": "{本当|ほんとう}はそんな{風|ふう}に"
        },
        {
          "id": "w1",
          "form": "{思|おも}いたいだけだった",
          "meaning": "～たいだけだった · 그저 ~하고 싶었을 뿐이었다"
        }
      ],
      "pronunciation": "혼토오와 손나 후우니 오모이타이다케닷타",
      "translation": "사실은 그저 그렇게 생각하고 싶었을 뿐이었어",
      "grammar": [
        {
          "id": "g14",
          "target": "思いたいだけだった",
          "title": "～たいだけだった · 그저 ~하고 싶었을 뿐이었다",
          "explanation": "희망형＋한정＋과거. 思いたい→思いたいだけ→思いたいだけだった, 信じたいだけだった.",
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
          "id": "p0",
          "plain": "ちょっと{進|すす}んでまたちょっと"
        },
        {
          "id": "w1",
          "form": "{下|さ}がっては",
          "meaning": "～ては · ~할 때마다, ~하고는"
        }
      ],
      "pronunciation": "춋토 스슨데 마타 춋토 사갓테와",
      "translation": "조금 나아갔다가 다시 조금 물러나기를 반복하다",
      "grammar": [
        {
          "id": "g10",
          "target": "下がっては",
          "title": "～ては · ~할 때마다, ~하고는",
          "explanation": "반복되는 행동. 頭をかすめては焦る, 進んでは下がる. ガーデン의 咲いては枯れ와 같은 문법.",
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
          "form": "{気付|きづ}けば",
          "meaning": "気付けば · 정신을 차려 보니, 어느새"
        },
        {
          "id": "p1",
          "plain": "もう{暗|くら}い{空|そら}"
        }
      ],
      "pronunciation": "키즈케바 모오 쿠라이 소라",
      "translation": "정신을 차려 보니 어느새 어두운 하늘",
      "grammar": [
        {
          "id": "g15",
          "target": "気付けば",
          "title": "気付けば · 정신을 차려 보니, 어느새",
          "explanation": "조건형. 気付く→気付けば(알아차리고 보면). 気付けばもう暗い空, 気付けば朝だった.",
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
          "id": "w0",
          "form": "{青春|せいしゅん}の{病|やまい}に{侵|おか}され",
          "meaning": "～に～れる／～られる · 수동형"
        }
      ],
      "pronunciation": "세이슌노 야마이니 오카사레",
      "translation": "청춘이라는 병에 잠식되어",
      "grammar": [
        {
          "id": "g1",
          "target": "青春の病に侵され",
          "title": "～に～れる／～られる · 수동형",
          "explanation": "다른 대상의 영향을 받습니다. 侵す→侵される, 青春の病に侵される, 心を奪われる. に는 영향을 주는 대상입니다.",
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
          "form": "{儚|はかな}いものばかり",
          "meaning": "～ばかり · ~만, ~뿐"
        },
        {
          "id": "p1",
          "plain": "{求|もと}めて"
        }
      ],
      "pronunciation": "하카나이 모노바카리 모토메테",
      "translation": "덧없는 것들만을 갈구하며",
      "grammar": [
        {
          "id": "g2",
          "target": "儚いものばかり",
          "title": "～ばかり · ~만, ~뿐",
          "explanation": "특정 대상·행동에 치우친 상태. 儚いものばかり求める, 遊んでばかりいる. ばっか의 원형입니다.",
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
          "id": "w0",
          "form": "いつの{日|ひ}か",
          "meaning": "いつの日か · 언젠가"
        },
        {
          "id": "w1",
          "form": "{粉|こな}になって",
          "meaning": "～になって · ~이 되어서"
        },
        {
          "id": "w2",
          "form": "{散|ち}るだけ",
          "meaning": "～だけ · ~할 뿐"
        }
      ],
      "pronunciation": "이츠노 히카 코나니 낫테 치루다케",
      "translation": "언젠가 가루가 되어 흩어질 뿐",
      "grammar": [
        {
          "id": "g3",
          "target": "いつの日か",
          "title": "いつの日か · 언젠가",
          "explanation": "정확하지 않은 미래 시점. いつか와 비슷하지만 더 문학적인 느낌. いつの日か会える.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g4",
          "target": "粉になって",
          "title": "～になって · ~이 되어서",
          "explanation": "상태 변화 후의 행동. 粉になる→粉になって散る, 大人になる→大人になって分かる.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g30",
          "target": "散るだけ",
          "title": "～だけ · ~할 뿐",
          "explanation": "행동의 한정. 粉になって散るだけ, 粉になって知るだけ.",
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
          "id": "p0",
          "plain": "{青春|せいしゅん}は"
        },
        {
          "id": "w1",
          "form": "どどめ{色|いろ}",
          "meaning": "どどめ色 · 탁하고 어두운 보랏빛"
        }
      ],
      "pronunciation": "세이슌와 도도메이로",
      "translation": "청춘은 탁한 검붉은 보랏빛",
      "grammar": [
        {
          "id": "g31",
          "target": "どどめ色",
          "title": "どどめ色 · 탁하고 어두운 보랏빛",
          "explanation": "일정한 색상으로 명확히 정의되지 않는 표현으로, 제공 자료의 해석을 적용했습니다.",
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
          "plain": "{青春|せいしゅん}にサヨナラを"
        }
      ],
      "pronunciation": "세이슌니 사요나라오",
      "translation": "청춘에 작별 인사를",
      "grammar": []
    },
    {
      "id": "l25",
      "tokens": [
        {
          "id": "p0",
          "plain": "そうか {結局|けっきょく}は{皆|みんな}つながってるから"
        }
      ],
      "pronunciation": "소오카 켓쿄쿠와 민나 츠나갓테루카라",
      "translation": "그렇구나, 결국 모두 연결되어 있으니까",
      "grammar": []
    },
    {
      "id": "l26",
      "tokens": [
        {
          "id": "w0",
          "form": "{寂|さび}しいよね",
          "meaning": "～よね · ~지?, ~잖아"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{苦|くる}しいよね",
          "meaning": "～よね · ~지?, ~잖아"
        }
      ],
      "pronunciation": "사비시이요네 쿠루시이요네",
      "translation": "외롭지, 괴롭지",
      "grammar": [
        {
          "id": "g16",
          "target": "寂しいよね／苦しいよね",
          "title": "～よね · ~지?, ~잖아",
          "explanation": "상대의 공감·동의를 구합니다. 寂しいよね, 苦しいよね, 難しいよね. よ는 판단 전달, ね는 공감·확인.",
          "triggers": [
            "w0",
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
          "plain": "なんて "
        },
        {
          "id": "w1",
          "form": "{自分|じぶん}をなだめてるヒマなんて{無|な}かった",
          "meaning": "～ヒマがない · ~할 시간이 없다"
        }
      ],
      "pronunciation": "난테 지분오 나다메테루 히마난테 나캇타",
      "translation": "그런 말로 자신을 달래고 있을 여유 따위는 없었어",
      "grammar": [
        {
          "id": "g17",
          "target": "自分をなだめてるヒマなんて無かった",
          "title": "～ヒマがない · ~할 시간이 없다",
          "explanation": "동사 사전형·～ている가 暇를 수식. 考える暇がない, 遊んでいる暇がない, 自分をなだめてるヒマなんて無かった.",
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
          "plain": "{君|きみ}の{声|こえ}が {君|きみ}の{声|こえ}が"
        }
      ],
      "pronunciation": "키미노 코에가 키미노 코에가",
      "translation": "너의 목소리가, 너의 목소리가",
      "grammar": []
    },
    {
      "id": "l29",
      "tokens": [
        {
          "id": "p0",
          "plain": "{僕|ぼく}の{中|なか}で"
        },
        {
          "id": "w1",
          "form": "{叫|さけ}び{出|だ}す",
          "meaning": "～出す · 갑자기 ~하기 시작하다"
        }
      ],
      "pronunciation": "보쿠노 나카데 사케비다스",
      "translation": "내 안에서 외치기 시작해",
      "grammar": [
        {
          "id": "g18",
          "target": "叫び出す",
          "title": "～出す · 갑자기 ~하기 시작하다",
          "explanation": "동사 ます형 어간＋出す. 叫び出す, 泣き出す, 走り出す. ～始める보다 갑작스러운 시작에 쓰이기도 합니다.",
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
          "form": "{耳|みみ}すませば",
          "meaning": "～ば · ~하면"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{耳|みみ}すませば",
          "meaning": "～ば · ~하면"
        }
      ],
      "pronunciation": "미미 스마세바 미미 스마세바",
      "translation": "귀를 기울이면, 귀를 기울이면",
      "grammar": [
        {
          "id": "g19",
          "target": "耳すませば",
          "title": "～ば · ~하면",
          "explanation": "조건형. 澄ます→澄ませば, 波立つ→波立てば, 見れば, 行けば. 耳を澄ませば에서 가사는 を 생략.",
          "triggers": [
            "w0",
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l31",
      "tokens": [
        {
          "id": "w0",
          "form": "{何|なに}もかも",
          "meaning": "何もかも · 모든 것"
        },
        {
          "id": "p1",
          "plain": "がよみがえる"
        }
      ],
      "pronunciation": "나니모카모가 요미가에루",
      "translation": "모든 것이 되살아나",
      "grammar": [
        {
          "id": "g20",
          "target": "何もかも",
          "title": "何もかも · 모든 것",
          "explanation": "何もかもがよみがえる, 何もかも忘れる, 何もかも捨てる. damn에도 나온 표현입니다.",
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
          "form": "{止|と}まることなく",
          "meaning": "～ことなく · ~하지 않고"
        },
        {
          "id": "w1",
          "form": "{走|はし}り{続|つづ}けてゆけ",
          "meaning": "～てゆけ · ~해 나아가라"
        }
      ],
      "pronunciation": "토마루 코토나쿠 하시리츠즈케테유케",
      "translation": "멈추지 말고 계속 달려 나아가라",
      "grammar": [
        {
          "id": "g12",
          "target": "止まることなく",
          "title": "～ことなく · ~하지 않고",
          "explanation": "하지 않은 채 다른 행동을 지속. 止まる→止まることなく, 止まることなく走る. 止まらずに走る와 의미가 비슷하지만 더 문어적입니다.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g21",
          "target": "走り続けてゆけ",
          "title": "～てゆけ · ~해 나아가라",
          "explanation": "～ていく의 명령형. 走り続けていく→走り続けていけ→走り続けてゆけ. いく／ゆく는 行く의 두 독음.",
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
          "plain": "{何|なに}かが{僕|ぼく}にいつでも{急|せ}かすけど"
        }
      ],
      "pronunciation": "나니카가 보쿠니 이츠데모 세카스케도",
      "translation": "무언가가 언제나 나를 재촉하지만",
      "grammar": []
    },
    {
      "id": "l34",
      "tokens": [
        {
          "id": "p0",
          "plain": "どこへ{向|む}かって"
        },
        {
          "id": "w1",
          "form": "{走|はし}り{続|つづ}けんだっけ",
          "meaning": "～んだっけ · ~하는 것이었더라?"
        }
      ],
      "pronunciation": "도코에 무캇테 하시리츠즈켄닷케",
      "translation": "어디를 향해 계속 달리고 있었던가",
      "grammar": [
        {
          "id": "g22",
          "target": "走り続けんだっけ",
          "title": "～んだっけ · ~하는 것이었더라?",
          "explanation": "설명 ～んだ＋기억 확인 ～っけ. 走り続けるんだっけ→走り続けんだっけ(구어적 축약).",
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
          "form": "{気付|きづ}けば",
          "meaning": "気付けば · 정신을 차려 보니, 어느새"
        },
        {
          "id": "p1",
          "plain": "また{明|あ}ける{空|そら}"
        }
      ],
      "pronunciation": "키즈케바 마타 아케루 소라",
      "translation": "정신을 차려 보니 다시 밝아오는 하늘",
      "grammar": [
        {
          "id": "g15",
          "target": "気付けば",
          "title": "気付けば · 정신을 차려 보니, 어느새",
          "explanation": "조건형. 気付く→気付けば(알아차리고 보면). 気付けばもう暗い空, 気付けば朝だった.",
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
          "plain": "{無常|むじょう}の{水面|みなも}が"
        },
        {
          "id": "w1",
          "form": "{波立|なみた}てば",
          "meaning": "～ば · ~하면"
        }
      ],
      "pronunciation": "무죠오노 미나모가 나미타테바",
      "translation": "덧없는 물결 위로 파문이 일면",
      "grammar": [
        {
          "id": "g19",
          "target": "波立てば",
          "title": "～ば · ~하면",
          "explanation": "조건형. 澄ます→澄ませば, 波立つ→波立てば, 見れば, 行けば. 耳を澄ませば에서 가사는 を 생략.",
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
          "plain": "ため{息|いき}{混|ま}じりの{朝焼|あさや}けが"
        }
      ],
      "pronunciation": "타메이키 마지리노 아사야케가",
      "translation": "한숨이 뒤섞인 아침노을이",
      "grammar": []
    },
    {
      "id": "l38",
      "tokens": [
        {
          "id": "p0",
          "plain": "いつかは"
        },
        {
          "id": "w1",
          "form": "{消|き}えゆく{身|み}であれば",
          "meaning": "～であれば · ~이라면"
        }
      ],
      "pronunciation": "이츠카와 키에유쿠 미데아레바",
      "translation": "언젠가는 사라져 갈 몸이라면",
      "grammar": [
        {
          "id": "g23",
          "target": "消えゆく身であれば",
          "title": "～であれば · ~이라면",
          "explanation": "명사·な형용사의 조건. 消えゆく身である→消えゆく身であれば. 学生であれば, 必要であれば. ～なら보다 격식 있고 문어적입니다.",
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
          "id": "w0",
          "form": "こだわらせるな",
          "meaning": "～させるな · ~하게 하지 마라"
        },
        {
          "id": "p1",
          "plain": "{罰当|ばちあ}たりが"
        }
      ],
      "pronunciation": "코다와라세루나 바치아타리가",
      "translation": "집착하게 만들지 마, 벌 받을 녀석아",
      "grammar": [
        {
          "id": "g24",
          "target": "こだわらせるな",
          "title": "～させるな · ~하게 하지 마라",
          "explanation": "사역형＋금지. こだわる→こだわらせる→こだわらせるな. 사전형＋な: 行くな, 泣くな, 忘れるな.",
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
          "form": "{切|き}れど{切|き}れど",
          "meaning": "～ど · ~하지만, ~해도"
        },
        {
          "id": "p1",
          "plain": "{纏|まと}わりつく{泥|どろ}の{渦|うず}に{生|い}きてる"
        }
      ],
      "pronunciation": "키레도 키레도 마토와리츠쿠 도로노 우즈니 이키테루",
      "translation": "끊어 내고 또 끊어 내도 달라붙는 진흙의 소용돌이 속에서 살아가고 있어",
      "grammar": [
        {
          "id": "g25",
          "target": "切れど切れど",
          "title": "～ど · ~하지만, ~해도",
          "explanation": "문어적 역접. 切れど切れど＝切っても切っても. 帰ろう의 疼けど와 같습니다.",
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
          "plain": "この{体|からだ}は"
        },
        {
          "id": "w1",
          "form": "{先|さき}も{見|み}えぬ",
          "meaning": "～ぬ · ~하지 않는"
        },
        {
          "id": "p2",
          "plain": "{熱|ねつ}を{持|も}て{余|あま}してる"
        }
      ],
      "pronunciation": "코노 카라다와 사키모 미에누 네츠오 모테아마시테루",
      "translation": "이 몸은 앞날조차 보이지 않는 열기를 주체하지 못하고 있어",
      "grammar": [
        {
          "id": "g26",
          "target": "先も見えぬ",
          "title": "～ぬ · ~하지 않는",
          "explanation": "～ない의 문어적 부정. 見える→見えない→見えぬ. 先も見えぬ熱.",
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
          "form": "{野|の}ざらしにされた",
          "meaning": "～に～れる／～られる · 수동형"
        },
        {
          "id": "p1",
          "plain": "{場所|ばしょ}でただ{漂|ただよ}う{獣|けもの}に"
        }
      ],
      "pronunciation": "노자라시니 사레타 바쇼데 타다 타다요우 케모노니",
      "translation": "비바람에 방치된 장소에서 그저 떠도는 짐승에게",
      "grammar": [
        {
          "id": "g1",
          "target": "野ざらしにされた",
          "title": "～に～れる／～られる · 수동형",
          "explanation": "다른 대상의 영향을 받습니다. 侵す→侵される, 青春の病に侵される, 心を奪われる. に는 영향을 주는 대상입니다.",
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
          "id": "w0",
          "form": "{心|こころ}{奪|うば}われたことなど",
          "meaning": "～に～れる／～られる · 수동형 / ～たことがない · ~한 적이 없다"
        },
        {
          "id": "w1",
          "form": "{一度|いちど}たりと{無|な}い",
          "meaning": "一度たりと～ない · 단 한 번도 ~하지 않다"
        },
        {
          "id": "p2",
          "plain": "のに"
        }
      ],
      "pronunciation": "코코로 우바와레타 코토나도 이치도타리토 나이노니",
      "translation": "마음을 빼앗긴 적 따위 단 한 번도 없는데",
      "grammar": [
        {
          "id": "g1",
          "target": "心奪われたことなど",
          "title": "～に～れる／～られる · 수동형",
          "explanation": "다른 대상의 영향을 받습니다. 侵す→侵される, 青春の病に侵される, 心を奪われる. に는 영향을 주는 대상입니다.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g27",
          "target": "心奪われたことなど",
          "title": "～たことがない · ~한 적이 없다",
          "explanation": "경험의 부정. 奪われる→奪われた→奪われたことがない. 行ったことがない, 食べたことがない.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g28",
          "target": "一度たりと無い",
          "title": "一度たりと～ない · 단 한 번도 ~하지 않다",
          "explanation": "강한 부정의 문어 표현. 一度もない→一度たりとない. 心奪われたことなど一度たりと無いのに.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l44",
      "tokens": [
        {
          "id": "p0",
          "plain": "{青春|せいしゅん}のきらめきの{中|なか}に"
        }
      ],
      "pronunciation": "세이슌노 키라메키노 나카니",
      "translation": "청춘의 반짝임 속에서",
      "grammar": []
    },
    {
      "id": "l45",
      "tokens": [
        {
          "id": "p0",
          "plain": "{永遠|えいえん}の{光|ひかり}を{見|み}ないで"
        }
      ],
      "pronunciation": "에이엔노 히카리오 미나이데",
      "translation": "영원한 빛을 보려 하지 마",
      "grammar": []
    },
    {
      "id": "l46",
      "tokens": [
        {
          "id": "w0",
          "form": "いつの{日|ひ}か",
          "meaning": "いつの日か · 언젠가"
        },
        {
          "id": "w1",
          "form": "{粉|こな}になって",
          "meaning": "～になって · ~이 되어서"
        },
        {
          "id": "w2",
          "form": "{知|し}るだけ",
          "meaning": "～だけ · ~할 뿐"
        }
      ],
      "pronunciation": "이츠노 히카 코나니 낫테 시루다케",
      "translation": "언젠가 가루가 되고 나서야 알게 될 뿐이야",
      "grammar": [
        {
          "id": "g3",
          "target": "いつの日か",
          "title": "いつの日か · 언젠가",
          "explanation": "정확하지 않은 미래 시점. いつか와 비슷하지만 더 문학적인 느낌. いつの日か会える.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g4",
          "target": "粉になって",
          "title": "～になって · ~이 되어서",
          "explanation": "상태 변화 후의 행동. 粉になる→粉になって散る, 大人になる→大人になって分かる.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g30",
          "target": "知るだけ",
          "title": "～だけ · ~할 뿐",
          "explanation": "행동의 한정. 粉になって散るだけ, 粉になって知るだけ.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l47",
      "tokens": [
        {
          "id": "p0",
          "plain": "{青春|せいしゅん}の"
        },
        {
          "id": "w1",
          "form": "{儚|はかな}さ",
          "meaning": "～さ · 형용사의 명사화"
        },
        {
          "id": "p2",
          "plain": "を"
        }
      ],
      "pronunciation": "세이슌노 하카나사오",
      "translation": "청춘의 덧없음을",
      "grammar": [
        {
          "id": "g29",
          "target": "儚さ",
          "title": "～さ · 형용사의 명사화",
          "explanation": "い형용사의 い를 빼고 さ를 붙입니다. 儚い→儚さ, 強い→強さ, 弱い→弱さ. 青春の儚さ.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l48",
      "tokens": [
        {
          "id": "p0",
          "plain": "Oh oh oh oh oh oh"
        }
      ],
      "pronunciation": "오 오 오 오 오 오",
      "translation": "오 오 오 오 오 오",
      "grammar": []
    },
    {
      "id": "l49",
      "tokens": [
        {
          "id": "p0",
          "plain": "Ah ah ah"
        }
      ],
      "pronunciation": "아 아 아",
      "translation": "아 아 아",
      "grammar": []
    }
  ]
};
