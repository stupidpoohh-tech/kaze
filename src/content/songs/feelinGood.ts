import type { Song } from "../types";

/** User-supplied study material; keep IDs stable for saved ink. */
export const feelinGood: Song = {
  "id": "pre-prema-02",
  "title": "Feelin' Go(o)d",
  "sections": [
    {
      "startLineId": "l01",
      "title": "1절"
    },
    {
      "startLineId": "l07",
      "title": "프리코러스"
    },
    {
      "startLineId": "l13",
      "title": "후렴"
    },
    {
      "startLineId": "l17",
      "title": "2절"
    },
    {
      "startLineId": "l23",
      "title": "프리코러스"
    },
    {
      "startLineId": "l29",
      "title": "후렴"
    },
    {
      "startLineId": "l33",
      "title": "브리지"
    },
    {
      "startLineId": "l37",
      "title": "아웃트로"
    },
    {
      "startLineId": "l47",
      "title": "마지막 후렴"
    }
  ],
  "lines": [
    {
      "id": "l01",
      "tokens": [
        {
          "id": "p0",
          "plain": "{嵐|あらし}は"
        },
        {
          "id": "w1",
          "form": "どこへ",
          "meaning": "～へ · ~로, ~을 향해"
        }
      ],
      "pronunciation": "아라시와 도코에",
      "translation": "폭풍은 어디로 갔을까",
      "grammar": [
        {
          "id": "g1",
          "target": "どこへ",
          "title": "～へ · ~로, ~을 향해",
          "explanation": "이동 방향 조사. どこへ, 空へ, 未来へ. 가사에서는 동사를 생략.",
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
          "id": "p0",
          "plain": "{私|わたし}は"
        },
        {
          "id": "w1",
          "form": "どこへ",
          "meaning": "～へ · ~로, ~을 향해"
        }
      ],
      "pronunciation": "와타시와 도코에",
      "translation": "나는 어디로 가는 걸까",
      "grammar": [
        {
          "id": "g1",
          "target": "どこへ",
          "title": "～へ · ~로, ~을 향해",
          "explanation": "이동 방향 조사. どこへ, 空へ, 未来へ. 가사에서는 동사를 생략.",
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
          "plain": "ついに"
        },
        {
          "id": "w1",
          "form": "{自由|じゆう}へと",
          "meaning": "～へと · ~을 향해, ~으로"
        },
        {
          "id": "w2",
          "form": "{化|か}したみたい",
          "meaning": "～と化す · ~으로 변하다 / ～みたい · ~인 것 같다"
        }
      ],
      "pronunciation": "츠이니 지유우에토 카시타 미타이",
      "translation": "마침내 자유로 변한 것 같아",
      "grammar": [
        {
          "id": "g2",
          "target": "自由へと",
          "title": "～へと · ~을 향해, ~으로",
          "explanation": "へ＋と가 방향과 변화의 흐름을 강조. 自由へと, 未来へと進む.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g3",
          "target": "化したみたい",
          "title": "～と化す · ~으로 변하다",
          "explanation": "自由へと化した, 灰と化す. になる보다 극적이고 문어적.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g4",
          "target": "化したみたい",
          "title": "～みたい · ~인 것 같다",
          "explanation": "추측이나 느낌. 化したみたい, 溶かしたみたい, 雨が降るみたい.",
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
          "plain": "{傷|きず}は"
        },
        {
          "id": "w1",
          "form": "{何処|どこ}へ",
          "meaning": "～へ · ~로, ~을 향해"
        }
      ],
      "pronunciation": "키즈와 도코에",
      "translation": "상처는 어디로 갔을까",
      "grammar": [
        {
          "id": "g1",
          "target": "何処へ",
          "title": "～へ · ~로, ~을 향해",
          "explanation": "이동 방향 조사. どこへ, 空へ, 未来へ. 가사에서는 동사를 생략.",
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
          "plain": "{僕|ぼく}は"
        },
        {
          "id": "w1",
          "form": "{何処|どこ}へ",
          "meaning": "～へ · ~로, ~을 향해"
        }
      ],
      "pronunciation": "보쿠와 도코에",
      "translation": "나는 어디로 가는 걸까",
      "grammar": [
        {
          "id": "g1",
          "target": "何処へ",
          "title": "～へ · ~로, ~을 향해",
          "explanation": "이동 방향 조사. どこへ, 空へ, 未来へ. 가사에서는 동사를 생략.",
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
          "plain": "ついに{全|すべ}てを"
        },
        {
          "id": "w1",
          "form": "{溶|と}かしたみたい",
          "meaning": "～みたい · ~인 것 같다"
        }
      ],
      "pronunciation": "츠이니 스베테오 토카시타 미타이",
      "translation": "마침내 모든 것을 녹여 버린 것 같아",
      "grammar": [
        {
          "id": "g4",
          "target": "溶かしたみたい",
          "title": "～みたい · ~인 것 같다",
          "explanation": "추측이나 느낌. 化したみたい, 溶かしたみたい, 雨が降るみたい.",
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
          "plain": "{改|あらた}めて"
        }
      ],
      "pronunciation": "아라타메테",
      "translation": "새삼스럽게",
      "grammar": []
    },
    {
      "id": "l08",
      "tokens": [
        {
          "id": "p0",
          "plain": "{心地|ここち}いいね"
        }
      ],
      "pronunciation": "코코치 이이네",
      "translation": "기분이 좋네",
      "grammar": []
    },
    {
      "id": "l09",
      "tokens": [
        {
          "id": "w0",
          "form": "{涙|なみだ}も{笑顔|えがお}も",
          "meaning": "～も～も · ~도 ~도"
        },
        {
          "id": "w1",
          "form": "{一|ひと}つになって",
          "meaning": "～になる · ~이 되다"
        }
      ],
      "pronunciation": "나미다모 에가오모 히토츠니 낫테",
      "translation": "눈물도 웃는 얼굴도 하나가 되어",
      "grammar": [
        {
          "id": "g5",
          "target": "涙も笑顔も",
          "title": "～も～も · ~도 ~도",
          "explanation": "여러 대상을 포함. 涙も笑顔も, あなたも私も.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g6",
          "target": "一つになって",
          "title": "～になる · ~이 되다",
          "explanation": "一つになる→一つになって, 自由になる.",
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
          "plain": "{温|あたた}めて"
        }
      ],
      "pronunciation": "아타타메테",
      "translation": "따스하게 데워서",
      "grammar": []
    },
    {
      "id": "l11",
      "tokens": [
        {
          "id": "p0",
          "plain": "{空|そら}に"
        },
        {
          "id": "w1",
          "form": "{返|かえ}すのさ",
          "meaning": "～のさ · ~인 거야"
        }
      ],
      "pronunciation": "소라니 카에스노사",
      "translation": "하늘로 돌려보내는 거야",
      "grammar": [
        {
          "id": "g7",
          "target": "返すのさ",
          "title": "～のさ · ~인 거야",
          "explanation": "설명 の＋종조사 さ. ～んだ, ～のだ와 유사.",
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
          "plain": "{一緒|いっしょ}にドアを"
        },
        {
          "id": "w1",
          "form": "{叩|たた}こう",
          "meaning": "의지형 · ~하자"
        }
      ],
      "pronunciation": "잇쇼니 도아오 타타코오",
      "translation": "함께 문을 두드리자",
      "grammar": [
        {
          "id": "g8",
          "target": "叩こう",
          "title": "의지형 · ~하자",
          "explanation": "叩く→叩こう, 行く→行こう, 始める→始めよう.",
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
          "plain": "{忙|せわ}しない{街|まち}も"
        },
        {
          "id": "w1",
          "form": "{黄昏|たそが}れ",
          "meaning": "동사의 연용형 · ~하고"
        }
      ],
      "pronunciation": "세와시나이 마치모 타소가레",
      "translation": "분주한 거리도 저물어 가고",
      "grammar": [
        {
          "id": "g9",
          "target": "黄昏れ",
          "title": "동사의 연용형 · ~하고",
          "explanation": "黄昏れる→黄昏れ, 始める→始め. て형보다 문어적.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l14",
      "tokens": [
        {
          "id": "p0",
          "plain": "{僕|ぼく}らは"
        },
        {
          "id": "w1",
          "form": "{風|かぜ}に{揺|ゆ}られて",
          "meaning": "수동형 · ~에 의해 ~되다"
        }
      ],
      "pronunciation": "보쿠라와 카제니 유라레테",
      "translation": "우리는 바람에 흔들리며",
      "grammar": [
        {
          "id": "g10",
          "target": "風に揺られて",
          "title": "수동형 · ~에 의해 ~되다",
          "explanation": "揺られる→揺られて. 風に揺られる.",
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
          "plain": "{心|こころ}は{言葉|ことば}を{失|な}くして"
        }
      ],
      "pronunciation": "코코로와 코토바오 나쿠시테",
      "translation": "마음은 말을 잃고",
      "grammar": []
    },
    {
      "id": "l16",
      "tokens": [
        {
          "id": "w0",
          "form": "{感|かん}じられるは",
          "meaning": "～られる · 가능형"
        },
        {
          "id": "p1",
          "plain": "{愛|あい}だけ"
        }
      ],
      "pronunciation": "칸지라레루와 아이다케",
      "translation": "느낄 수 있는 것은 오직 사랑뿐",
      "grammar": [
        {
          "id": "g11",
          "target": "感じられるは",
          "title": "～られる · 가능형",
          "explanation": "感じる→感じられる. 感じられるのは愛だけ에서 の가 생략된 표현.",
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
          "plain": "{胸|むね}が"
        },
        {
          "id": "w1",
          "form": "うるせえ",
          "meaning": "～時 · ~할 때 / ～ねえ · ～ない의 거친 회화형"
        }
      ],
      "pronunciation": "무네가 우루세에",
      "translation": "마음이 시끄러운",
      "grammar": [
        {
          "id": "g12",
          "target": "うるせえ",
          "title": "～時 · ~할 때",
          "explanation": "胸がうるさい時, 悲しい時, 静かな時.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g15",
          "target": "うるせえ",
          "title": "～ねえ · ～ない의 거친 회화형",
          "explanation": "いらない→いらねえ, 分からない→分からねえ. うるさい→うるせえ.",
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
          "form": "{時|とき}は",
          "meaning": "～時 · ~할 때"
        },
        {
          "id": "w1",
          "form": "いつだって",
          "meaning": "いつだって · 언제나"
        }
      ],
      "pronunciation": "토키와 이츠닷테",
      "translation": "때에는 언제나",
      "grammar": [
        {
          "id": "g12",
          "target": "時は",
          "title": "～時 · ~할 때",
          "explanation": "胸がうるさい時, 悲しい時, 静かな時.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g13",
          "target": "いつだって",
          "title": "いつだって · 언제나",
          "explanation": "いつでも와 유사하나 감정과 강조가 강함.",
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
          "form": "{静|しず}けさ",
          "meaning": "～さ · 명사화"
        },
        {
          "id": "p1",
          "plain": "に{耳|みみ}を{傾|かたむ}けて"
        }
      ],
      "pronunciation": "시즈케사니 미미오 카타무케테",
      "translation": "고요함에 귀를 기울여",
      "grammar": [
        {
          "id": "g14",
          "target": "静けさ",
          "title": "～さ · 명사화",
          "explanation": "優しい→優しさ, 強い→強さ. 静けさ는 静かさ와 별개로 굳어진 명사.",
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
          "plain": "{心配|しんぱい}"
        },
        {
          "id": "w1",
          "form": "いらねえ",
          "meaning": "～ねえ · ～ない의 거친 회화형"
        }
      ],
      "pronunciation": "신파이 이라네에",
      "translation": "걱정할 필요 없어",
      "grammar": [
        {
          "id": "g15",
          "target": "いらねえ",
          "title": "～ねえ · ～ない의 거친 회화형",
          "explanation": "いらない→いらねえ, 分からない→分からねえ. うるさい→うるせえ.",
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
          "form": "{大丈夫|だいじょうぶ}だって",
          "meaning": "～って · ~라고"
        }
      ],
      "pronunciation": "다이죠오부닷테",
      "translation": "괜찮다고",
      "grammar": [
        {
          "id": "g16",
          "target": "大丈夫だって",
          "title": "～って · ~라고",
          "explanation": "인용 표현. 大丈夫だって言う=大丈夫だと言う.",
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
          "plain": "{僕|ぼく}の{中|なか}の{君|きみ}が{言|い}うだけ"
        }
      ],
      "pronunciation": "보쿠노 나카노 키미가 유우다케",
      "translation": "내 안의 네가 말해 줄 뿐이야",
      "grammar": []
    },
    {
      "id": "l23",
      "tokens": [
        {
          "id": "p0",
          "plain": "{改|あらた}めて"
        }
      ],
      "pronunciation": "아라타메테",
      "translation": "새삼스럽게",
      "grammar": []
    },
    {
      "id": "l24",
      "tokens": [
        {
          "id": "p0",
          "plain": "{心地|ここち}いいね"
        }
      ],
      "pronunciation": "코코치 이이네",
      "translation": "기분이 좋네",
      "grammar": []
    },
    {
      "id": "l25",
      "tokens": [
        {
          "id": "w0",
          "form": "あなたも{私|わたし}も",
          "meaning": "～も～も · ~도 ~도"
        },
        {
          "id": "w1",
          "form": "{一|ひと}つになって",
          "meaning": "～になる · ~이 되다"
        }
      ],
      "pronunciation": "아나타모 와타시모 히토츠니 낫테",
      "translation": "당신도 나도 하나가 되어",
      "grammar": [
        {
          "id": "g5",
          "target": "あなたも私も",
          "title": "～も～も · ~도 ~도",
          "explanation": "여러 대상을 포함. 涙も笑顔も, あなたも私も.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g6",
          "target": "一つになって",
          "title": "～になる · ~이 되다",
          "explanation": "一つになる→一つになって, 自由になる.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l26",
      "tokens": [
        {
          "id": "p0",
          "plain": "{温|あたた}めて"
        }
      ],
      "pronunciation": "아타타메테",
      "translation": "따스하게 데워서",
      "grammar": []
    },
    {
      "id": "l27",
      "tokens": [
        {
          "id": "p0",
          "plain": "{空|そら}に"
        },
        {
          "id": "w1",
          "form": "{返|かえ}すのさ",
          "meaning": "～のさ · ~인 거야"
        }
      ],
      "pronunciation": "소라니 카에스노사",
      "translation": "하늘로 돌려보내는 거야",
      "grammar": [
        {
          "id": "g7",
          "target": "返すのさ",
          "title": "～のさ · ~인 거야",
          "explanation": "설명 の＋종조사 さ. ～んだ, ～のだ와 유사.",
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
          "plain": "{一緒|いっしょ}にドアを"
        },
        {
          "id": "w1",
          "form": "{叩|たた}こう",
          "meaning": "의지형 · ~하자"
        }
      ],
      "pronunciation": "잇쇼니 도아오 타타코오",
      "translation": "함께 문을 두드리자",
      "grammar": [
        {
          "id": "g8",
          "target": "叩こう",
          "title": "의지형 · ~하자",
          "explanation": "叩く→叩こう, 行く→行こう, 始める→始めよう.",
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
          "plain": "{忙|せわ}しない{街|まち}も"
        },
        {
          "id": "w1",
          "form": "{黄昏|たそが}れ",
          "meaning": "동사의 연용형 · ~하고"
        }
      ],
      "pronunciation": "세와시나이 마치모 타소가레",
      "translation": "분주한 거리도 저물어 가고",
      "grammar": [
        {
          "id": "g9",
          "target": "黄昏れ",
          "title": "동사의 연용형 · ~하고",
          "explanation": "黄昏れる→黄昏れ, 始める→始め. て형보다 문어적.",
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
          "plain": "{僕|ぼく}らは"
        },
        {
          "id": "w1",
          "form": "{風|かぜ}に{揺|ゆ}られて",
          "meaning": "수동형 · ~에 의해 ~되다"
        }
      ],
      "pronunciation": "보쿠라와 카제니 유라레테",
      "translation": "우리는 바람에 흔들리며",
      "grammar": [
        {
          "id": "g10",
          "target": "風に揺られて",
          "title": "수동형 · ~에 의해 ~되다",
          "explanation": "揺られる→揺られて. 風に揺られる.",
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
          "id": "p0",
          "plain": "{心|こころ}は{言葉|ことば}を{失|な}くして"
        }
      ],
      "pronunciation": "코코로와 코토바오 나쿠시테",
      "translation": "마음은 말을 잃고",
      "grammar": []
    },
    {
      "id": "l32",
      "tokens": [
        {
          "id": "w0",
          "form": "{感|かん}じられるは",
          "meaning": "～られる · 가능형"
        },
        {
          "id": "p1",
          "plain": "{愛|あい}だけ"
        }
      ],
      "pronunciation": "칸지라레루와 아이다케",
      "translation": "느낄 수 있는 것은 오직 사랑뿐",
      "grammar": [
        {
          "id": "g11",
          "target": "感じられるは",
          "title": "～られる · 가능형",
          "explanation": "感じる→感じられる. 感じられるのは愛だけ에서 の가 생략된 표현.",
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
          "form": "{音|おと}も{立|た}てずに",
          "meaning": "～ずに · ~하지 않고"
        },
        {
          "id": "p1",
          "plain": "{抱|だ}きしめて"
        }
      ],
      "pronunciation": "오토모 타테즈니 다키시메테",
      "translation": "아무 소리도 내지 않고 꼭 안아 줘",
      "grammar": [
        {
          "id": "g17",
          "target": "音も立てずに",
          "title": "～ずに · ~하지 않고",
          "explanation": "音を立てる→音を立てずに. 何も言わずに, 止まらずに.",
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
          "plain": "{雲間|くもま}を{割|わ}って"
        },
        {
          "id": "w1",
          "form": "{突|つ}きすすめ",
          "meaning": "명령형 · ~하라"
        }
      ],
      "pronunciation": "쿠모마오 왓테 츠키스스메",
      "translation": "구름 사이를 가르며 힘차게 나아가",
      "grammar": [
        {
          "id": "g18",
          "target": "突きすすめ",
          "title": "명령형 · ~하라",
          "explanation": "進む→進め, 突き進む→突き進め. 5단 동사는 끝을 え단으로.",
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
          "plain": "{心|こころ}は{言葉|ことば}を{失|な}くして"
        }
      ],
      "pronunciation": "코코로와 코토바오 나쿠시테",
      "translation": "마음은 말을 잃고",
      "grammar": []
    },
    {
      "id": "l36",
      "tokens": [
        {
          "id": "w0",
          "form": "{感|かん}じられるは",
          "meaning": "～られる · 가능형"
        },
        {
          "id": "p1",
          "plain": "{愛|あい}だけ"
        }
      ],
      "pronunciation": "칸지라레루와 아이다케",
      "translation": "느낄 수 있는 것은 오직 사랑뿐",
      "grammar": [
        {
          "id": "g11",
          "target": "感じられるは",
          "title": "～られる · 가능형",
          "explanation": "感じる→感じられる. 感じられるのは愛だけ에서 の가 생략된 표현.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l37",
      "tokens": [
        {
          "id": "w0",
          "form": "{闇|やみ}を{抜|ぬ}けて",
          "meaning": "～を＋이동 동사 · ~을 지나서"
        }
      ],
      "pronunciation": "야미오 누케테",
      "translation": "어둠을 빠져나와",
      "grammar": [
        {
          "id": "g19",
          "target": "闇を抜けて",
          "title": "～を＋이동 동사 · ~을 지나서",
          "explanation": "闇を抜ける, 山を越える, 道を歩く, 空を飛ぶ.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l38",
      "tokens": [
        {
          "id": "w0",
          "form": "{山|やま}を{越|こ}えて",
          "meaning": "～を＋이동 동사 · ~을 지나서"
        }
      ],
      "pronunciation": "야마오 코에테",
      "translation": "산을 넘어서",
      "grammar": [
        {
          "id": "g19",
          "target": "山を越えて",
          "title": "～を＋이동 동사 · ~을 지나서",
          "explanation": "闇を抜ける, 山を越える, 道を歩く, 空を飛ぶ.",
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
          "form": "{愛|あい}ではじめ",
          "meaning": "～で · ~으로"
        }
      ],
      "pronunciation": "아이데 하지메",
      "translation": "사랑으로 시작하고",
      "grammar": [
        {
          "id": "g20",
          "target": "愛ではじめ",
          "title": "～で · ~으로",
          "explanation": "수단·방식. 愛で始める, 愛で終える, 言葉で伝える.",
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
          "form": "{愛|あい}で{終|お}えて",
          "meaning": "～で · ~으로"
        }
      ],
      "pronunciation": "아이데 오에테",
      "translation": "사랑으로 끝맺어",
      "grammar": [
        {
          "id": "g20",
          "target": "愛で終えて",
          "title": "～で · ~으로",
          "explanation": "수단·방식. 愛で始める, 愛で終える, 言葉で伝える.",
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
          "id": "w0",
          "form": "{闇|やみ}を{抜|ぬ}けて",
          "meaning": "～を＋이동 동사 · ~을 지나서"
        }
      ],
      "pronunciation": "야미오 누케테",
      "translation": "어둠을 빠져나와",
      "grammar": [
        {
          "id": "g19",
          "target": "闇を抜けて",
          "title": "～を＋이동 동사 · ~을 지나서",
          "explanation": "闇を抜ける, 山を越える, 道を歩く, 空を飛ぶ.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l42",
      "tokens": [
        {
          "id": "w0",
          "form": "{山|やま}を{越|こ}えて",
          "meaning": "～を＋이동 동사 · ~을 지나서"
        }
      ],
      "pronunciation": "야마오 코에테",
      "translation": "산을 넘어서",
      "grammar": [
        {
          "id": "g19",
          "target": "山を越えて",
          "title": "～を＋이동 동사 · ~을 지나서",
          "explanation": "闇を抜ける, 山を越える, 道を歩く, 空を飛ぶ.",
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
          "form": "{愛|あい}ではじめ",
          "meaning": "～で · ~으로"
        }
      ],
      "pronunciation": "아이데 하지메",
      "translation": "사랑으로 시작하고",
      "grammar": [
        {
          "id": "g20",
          "target": "愛ではじめ",
          "title": "～で · ~으로",
          "explanation": "수단·방식. 愛で始める, 愛で終える, 言葉で伝える.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l44",
      "tokens": [
        {
          "id": "w0",
          "form": "{愛|あい}で{終|お}えて",
          "meaning": "～で · ~으로"
        }
      ],
      "pronunciation": "아이데 오에테",
      "translation": "사랑으로 끝맺어",
      "grammar": [
        {
          "id": "g20",
          "target": "愛で終えて",
          "title": "～で · ~으로",
          "explanation": "수단·방식. 愛で始める, 愛で終える, 言葉で伝える.",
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
          "plain": "もう{何|なに}も"
        },
        {
          "id": "w1",
          "form": "{語|かた}るこた{無|な}いのさ",
          "meaning": "～ことはない · ~할 필요가 없다"
        }
      ],
      "pronunciation": "모오 나니모 카타루 코타 나이노사",
      "translation": "이제 아무것도 이야기할 필요 없어",
      "grammar": [
        {
          "id": "g21",
          "target": "語るこた無いのさ",
          "title": "～ことはない · ~할 필요가 없다",
          "explanation": "語ることはない→語るこた無い. 心配することはない.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l46",
      "tokens": [
        {
          "id": "w0",
          "form": "{感|かん}じたいだけ",
          "meaning": "～たいだけ · ~하고 싶을 뿐"
        }
      ],
      "pronunciation": "칸지타이다케",
      "translation": "그저 느끼고 싶을 뿐이야",
      "grammar": [
        {
          "id": "g22",
          "target": "感じたいだけ",
          "title": "～たいだけ · ~하고 싶을 뿐",
          "explanation": "感じる→感じたい→感じたいだけ. 会いたいだけ.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l47",
      "tokens": [
        {
          "id": "p0",
          "plain": "{忙|せわ}しない{街|まち}も"
        },
        {
          "id": "w1",
          "form": "{黄昏|たそが}れ",
          "meaning": "동사의 연용형 · ~하고"
        }
      ],
      "pronunciation": "세와시나이 마치모 타소가레",
      "translation": "분주한 거리도 저물어 가고",
      "grammar": [
        {
          "id": "g9",
          "target": "黄昏れ",
          "title": "동사의 연용형 · ~하고",
          "explanation": "黄昏れる→黄昏れ, 始める→始め. て형보다 문어적.",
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
          "plain": "{僕|ぼく}らは"
        },
        {
          "id": "w1",
          "form": "{風|かぜ}に{揺|ゆ}られて",
          "meaning": "수동형 · ~에 의해 ~되다"
        }
      ],
      "pronunciation": "보쿠라와 카제니 유라레테",
      "translation": "우리는 바람에 흔들리며",
      "grammar": [
        {
          "id": "g10",
          "target": "風に揺られて",
          "title": "수동형 · ~에 의해 ~되다",
          "explanation": "揺られる→揺られて. 風に揺られる.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l49",
      "tokens": [
        {
          "id": "p0",
          "plain": "{心|こころ}は{言葉|ことば}を{失|な}くして"
        }
      ],
      "pronunciation": "코코로와 코토바오 나쿠시테",
      "translation": "마음은 말을 잃고",
      "grammar": []
    },
    {
      "id": "l50",
      "tokens": [
        {
          "id": "w0",
          "form": "{感|かん}じられるは",
          "meaning": "～られる · 가능형"
        },
        {
          "id": "p1",
          "plain": "{愛|あい}だけ"
        }
      ],
      "pronunciation": "칸지라레루와 아이다케",
      "translation": "느낄 수 있는 것은 오직 사랑뿐",
      "grammar": [
        {
          "id": "g11",
          "target": "感じられるは",
          "title": "～られる · 가능형",
          "explanation": "感じる→感じられる. 感じられるのは愛だけ에서 の가 생략된 표현.",
          "triggers": [
            "w0"
          ]
        }
      ]
    }
  ]
};
