import type { Song } from "../types";

/** User-supplied study material; keep IDs stable for saved ink. */
export const damn: Song = {
  "id": "lasa-07",
  "title": "damn",
  "sections": [
    {
      "startLineId": "l01",
      "title": "1절 · 01–06"
    },
    {
      "startLineId": "l07",
      "title": "후렴 · 07–14"
    },
    {
      "startLineId": "l15",
      "title": "2절 · 15–20"
    },
    {
      "startLineId": "l21",
      "title": "후렴 · 21–28"
    },
    {
      "startLineId": "l29",
      "title": "브리지 · 29–38"
    },
    {
      "startLineId": "l39",
      "title": "마지막 후렴 · 39–47"
    }
  ],
  "lines": [
    {
      "id": "l01",
      "tokens": [
        {
          "id": "w0",
          "form": "まさか",
          "meaning": "まさか～とは · 설마 ~할 줄이야"
        },
        {
          "id": "w1",
          "form": "こんなに",
          "meaning": "こんなに · 이렇게, 이렇게까지"
        },
        {
          "id": "w2",
          "form": "{媚|こ}びてまうとは",
          "meaning": "～てまう · ～てしまう의 방언형 / まさか～とは · 설마 ~할 줄이야"
        }
      ],
      "pronunciation": "마사카 콘나니 코비테 마우토와",
      "translation": "설마 이렇게까지 비위를 맞추게 될 줄이야",
      "grammar": [
        {
          "id": "g1",
          "target": "まさか／媚びてまうとは",
          "title": "まさか～とは · 설마 ~할 줄이야",
          "explanation": "예상하지 못한 사실에 놀라거나 충격을 받는 표현. まさかこんなに惚れるとは, まさかこんなに捉われるとは. 문장 끝 とは는 감탄·놀라움을 나타냅니다.",
          "triggers": [
            "w0",
            "w2"
          ]
        },
        {
          "id": "g3",
          "target": "こんなに",
          "title": "こんなに · 이렇게, 이렇게까지",
          "explanation": "정도나 양을 나타냅니다. こんなに好きになる, こんなに難しい. そんなに(그렇게), あんなに(저렇게), どんなに(얼마나).",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g2",
          "target": "媚びてまうとは",
          "title": "～てまう · ～てしまう의 방언형",
          "explanation": "완료나 의도하지 않은 결과. 媚びてしまう→媚びてまう, 惚れてしまう→惚れてまう. 표준어 회화 축약은 惚れちゃう.",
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
          "form": "まさか",
          "meaning": "まさか～とは · 설마 ~할 줄이야"
        },
        {
          "id": "w1",
          "form": "こんなに",
          "meaning": "こんなに · 이렇게, 이렇게까지"
        },
        {
          "id": "w2",
          "form": "{惚|ほ}れてまうとは",
          "meaning": "～てまう · ～てしまう의 방언형 / まさか～とは · 설마 ~할 줄이야"
        }
      ],
      "pronunciation": "마사카 콘나니 호레테 마우토와",
      "translation": "설마 이렇게까지 빠져 버릴 줄이야",
      "grammar": [
        {
          "id": "g1",
          "target": "まさか／惚れてまうとは",
          "title": "まさか～とは · 설마 ~할 줄이야",
          "explanation": "예상하지 못한 사실에 놀라거나 충격을 받는 표현. まさかこんなに惚れるとは, まさかこんなに捉われるとは. 문장 끝 とは는 감탄·놀라움을 나타냅니다.",
          "triggers": [
            "w0",
            "w2"
          ]
        },
        {
          "id": "g3",
          "target": "こんなに",
          "title": "こんなに · 이렇게, 이렇게까지",
          "explanation": "정도나 양을 나타냅니다. こんなに好きになる, こんなに難しい. そんなに(그렇게), あんなに(저렇게), どんなに(얼마나).",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g2",
          "target": "惚れてまうとは",
          "title": "～てまう · ～てしまう의 방언형",
          "explanation": "완료나 의도하지 않은 결과. 媚びてしまう→媚びてまう, 惚れてしまう→惚れてまう. 표준어 회화 축약은 惚れちゃう.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l03",
      "tokens": [
        {
          "id": "w0",
          "form": "そいで",
          "meaning": "주요 방언·회화 축약"
        },
        {
          "id": "w1",
          "form": "こんなに",
          "meaning": "こんなに · 이렇게, 이렇게까지"
        },
        {
          "id": "w2",
          "form": "{拗|こじ}らせるとは",
          "meaning": "まさか～とは · 설마 ~할 줄이야"
        },
        {
          "id": "p3",
          "plain": "な"
        }
      ],
      "pronunciation": "소이데 콘나니 코지라세루토와나",
      "translation": "그러고는 이렇게까지 일을 복잡하게 만들 줄이야",
      "grammar": [
        {
          "id": "g25",
          "target": "そいで",
          "title": "주요 방언·회화 축약",
          "explanation": "そいで＝それで, カンケー＝関係, 仕方ねえ＝仕方ない, やん＝じゃん, おれ＝俺. ",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g3",
          "target": "こんなに",
          "title": "こんなに · 이렇게, 이렇게까지",
          "explanation": "정도나 양을 나타냅니다. こんなに好きになる, こんなに難しい. そんなに(그렇게), あんなに(저렇게), どんなに(얼마나).",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g1",
          "target": "拗らせるとは",
          "title": "まさか～とは · 설마 ~할 줄이야",
          "explanation": "예상하지 못한 사실에 놀라거나 충격을 받는 표현. まさかこんなに惚れるとは, まさかこんなに捉われるとは. 문장 끝 とは는 감탄·놀라움을 나타냅니다.",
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
          "plain": "{別|べつ}にどうにでも"
        },
        {
          "id": "w1",
          "form": "なりゃいい",
          "meaning": "～なりゃ · ～なれば의 축약형"
        },
        {
          "id": "w2",
          "form": "のに",
          "meaning": "～のに · ~인데도, ~했는데"
        }
      ],
      "pronunciation": "베츠니 도오니데모 나랴 이이노니",
      "translation": "딱히 어떻게 되든 상관없을 텐데",
      "grammar": [
        {
          "id": "g5",
          "target": "なりゃいい",
          "title": "～なりゃ · ～なれば의 축약형",
          "explanation": "なる→なれば→なりゃ. どうにでもなればいい는 ‘어떻게 되든 상관없다’입니다.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g6",
          "target": "のに",
          "title": "～のに · ~인데도, ~했는데",
          "explanation": "기대와 실제 결과가 어긋납니다. 関係ないのに, つもりだったのに, 分かっているのに.",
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
          "form": "{別|べつ}におれにはカンケーない",
          "meaning": "別に～ない · 딱히 ~하지 않다"
        },
        {
          "id": "w1",
          "form": "のに",
          "meaning": "～のに · ~인데도, ~했는데"
        }
      ],
      "pronunciation": "베츠니 오레니와 칸케에 나이노니",
      "translation": "딱히 나와는 상관없는 일인데",
      "grammar": [
        {
          "id": "g4",
          "target": "別におれにはカンケーない",
          "title": "別に～ない · 딱히 ~하지 않다",
          "explanation": "특별한 감정·관심이 없음을 나타냅니다. 別に関係ない, 別に期待してない, 別に気にしてない.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g6",
          "target": "のに",
          "title": "～のに · ~인데도, ~했는데",
          "explanation": "기대와 실제 결과가 어긋납니다. 関係ないのに, つもりだったのに, 分かっているのに.",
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
          "id": "w0",
          "form": "まさか",
          "meaning": "まさか～とは · 설마 ~할 줄이야"
        },
        {
          "id": "w1",
          "form": "こんなに",
          "meaning": "こんなに · 이렇게, 이렇게까지"
        },
        {
          "id": "w2",
          "form": "{捉|とら}われるとは",
          "meaning": "まさか～とは · 설마 ~할 줄이야"
        },
        {
          "id": "p3",
          "plain": "な"
        }
      ],
      "pronunciation": "마사카 콘나니 토라와레루토와나",
      "translation": "설마 이렇게까지 얽매이게 될 줄이야",
      "grammar": [
        {
          "id": "g1",
          "target": "まさか／捉われるとは",
          "title": "まさか～とは · 설마 ~할 줄이야",
          "explanation": "예상하지 못한 사실에 놀라거나 충격을 받는 표현. まさかこんなに惚れるとは, まさかこんなに捉われるとは. 문장 끝 とは는 감탄·놀라움을 나타냅니다.",
          "triggers": [
            "w0",
            "w2"
          ]
        },
        {
          "id": "g3",
          "target": "こんなに",
          "title": "こんなに · 이렇게, 이렇게까지",
          "explanation": "정도나 양을 나타냅니다. こんなに好きになる, こんなに難しい. そんなに(그렇게), あんなに(저렇게), どんなに(얼마나).",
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
          "plain": "だんだん"
        },
        {
          "id": "w1",
          "form": "{遠|とお}くなった",
          "meaning": "형용사 + なる · ~해지다"
        },
        {
          "id": "p2",
          "plain": "あなたへ"
        }
      ],
      "pronunciation": "단단 토오쿠 낫타 아나타에",
      "translation": "점점 멀어진 당신에게",
      "grammar": [
        {
          "id": "g7",
          "target": "遠くなった",
          "title": "형용사 + なる · ~해지다",
          "explanation": "い형용사는 くなる, な형용사·명사는 になる. 遠くなる, 赤くなる, 近くなる, 好きになる.",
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
          "plain": "{全部|ぜんぶ}{全部|ぜんぶ}"
        },
        {
          "id": "w1",
          "form": "おれのせい",
          "meaning": "～せい · ~탓"
        }
      ],
      "pronunciation": "젠부 젠부 오레노 세이",
      "translation": "전부, 전부 내 탓이야",
      "grammar": [
        {
          "id": "g8",
          "target": "おれのせい",
          "title": "～せい · ~탓",
          "explanation": "부정적 결과의 원인을 나타냅니다. おれのせい, 誰のせい. 긍정적인 원인은 おかげ(덕분).",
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
          "id": "p0",
          "plain": "だんだん"
        },
        {
          "id": "w1",
          "form": "{離|はな}れてった",
          "meaning": "～てった · ～ていった의 축약형"
        },
        {
          "id": "p2",
          "plain": "あなたへ"
        }
      ],
      "pronunciation": "단단 하나레텟타 아나타에",
      "translation": "점점 떠나간 당신에게",
      "grammar": [
        {
          "id": "g9",
          "target": "離れてった",
          "title": "～てった · ～ていった의 축약형",
          "explanation": "離れる→離れていく→離れていった→離れてった(멀어져 갔다).",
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
          "form": "{責|せ}めてみても",
          "meaning": "～てみても · ~해 봐도"
        },
        {
          "id": "w1",
          "form": "{仕方|しかた}ねえ",
          "meaning": "주요 방언·회화 축약"
        }
      ],
      "pronunciation": "세메테미테모 시카타 네에",
      "translation": "탓해 봐도 어쩔 수 없어",
      "grammar": [
        {
          "id": "g10",
          "target": "責めてみても",
          "title": "～てみても · ~해 봐도",
          "explanation": "～てみる＋～ても. 責める→責めてみる→責めてみても. 仕方ねえ＝仕方ない(어쩔 수 없다).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g25",
          "target": "仕方ねえ",
          "title": "주요 방언·회화 축약",
          "explanation": "そいで＝それで, カンケー＝関係, 仕方ねえ＝仕方ない, やん＝じゃん, おれ＝俺. ",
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
          "id": "p0",
          "plain": "だんだん"
        },
        {
          "id": "w1",
          "form": "バカになった",
          "meaning": "형용사 + なる · ~해지다"
        },
        {
          "id": "p2",
          "plain": "このおれ"
        }
      ],
      "pronunciation": "단단 바카니 낫타 코노 오레",
      "translation": "점점 바보가 되어 버린 나 자신",
      "grammar": [
        {
          "id": "g7",
          "target": "バカになった",
          "title": "형용사 + なる · ~해지다",
          "explanation": "い형용사는 くなる, な형용사·명사는 になる. 遠くなる, 赤くなる, 近くなる, 好きになる.",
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
          "form": "どうすりゃいい",
          "meaning": "～ばいい · ~하면 된다, ~하면 좋다"
        },
        {
          "id": "p1",
          "plain": "？"
        },
        {
          "id": "w2",
          "form": "どうすればいい",
          "meaning": "～ばいい · ~하면 된다, ~하면 좋다"
        },
        {
          "id": "p3",
          "plain": "？"
        }
      ],
      "pronunciation": "도오스랴 이이? 도오스레바 이이?",
      "translation": "어떻게 해야 하지? 어떻게 하면 좋을까?",
      "grammar": [
        {
          "id": "g11",
          "target": "どうすりゃいい／どうすればいい",
          "title": "～ばいい · ~하면 된다, ~하면 좋다",
          "explanation": "해결책·바람직한 행동. する→すれば→すればいい. どうすればいい＝どうすりゃいい.",
          "triggers": [
            "w0",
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
          "plain": "あぁ {幸|しあわ}せって"
        },
        {
          "id": "w1",
          "form": "どんなだったけな",
          "meaning": "～だっけ · ~였더라?"
        }
      ],
      "pronunciation": "아아 시아와셋테 돈나닷타케나",
      "translation": "아, 행복이라는 게 어떤 것이었더라",
      "grammar": [
        {
          "id": "g12",
          "target": "どんなだったけな",
          "title": "～だっけ · ~였더라?",
          "explanation": "기억을 되짚습니다. 幸せってどんなだったっけな, 何色だったっけな, 名前は何だっけ. だったけな는 제공 가사에 맞췄습니다.",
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
          "id": "w0",
          "form": "{覚|おぼ}えてないや",
          "meaning": "～ないや · ~하지 않네"
        }
      ],
      "pronunciation": "오보에테 나이야",
      "translation": "기억나지 않아",
      "grammar": [
        {
          "id": "g13",
          "target": "覚えてないや",
          "title": "～ないや · ~하지 않네",
          "explanation": "혼잣말하듯 느낀 사실. 覚えていない→覚えてないや, 分からないや.",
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
          "plain": "どけ そこどけおれが{通|とお}る"
        }
      ],
      "pronunciation": "도케 소코 도케 오레가 토오루",
      "translation": "비켜, 거기 비켜, 내가 지나가니까",
      "grammar": []
    },
    {
      "id": "l16",
      "tokens": [
        {
          "id": "p0",
          "plain": "やめ それやめむしず{走|はし}る"
        }
      ],
      "pronunciation": "야메 소레 야메 무시즈 하시루",
      "translation": "그만해, 그거 그만해, 소름이 돋아",
      "grammar": []
    },
    {
      "id": "l17",
      "tokens": [
        {
          "id": "p0",
          "plain": "だめ もうだめぜんぶ{終|おわ}る"
        }
      ],
      "pronunciation": "다메 모오 다메 젠부 오와루",
      "translation": "안 돼, 이제 안 돼, 모든 게 끝나",
      "grammar": []
    },
    {
      "id": "l18",
      "tokens": [
        {
          "id": "w0",
          "form": "{分|わ}かりきったこと",
          "meaning": "～切る · 완전히 ~하다"
        },
        {
          "id": "w1",
          "form": "やん",
          "meaning": "～やん · ~잖아"
        },
        {
          "id": "p2",
          "plain": " {今|いま}さら"
        }
      ],
      "pronunciation": "와카리킷타 코토얀 이마사라",
      "translation": "이미 뻔히 아는 일이잖아, 이제 와서",
      "grammar": [
        {
          "id": "g14",
          "target": "分かりきったこと",
          "title": "～切る · 완전히 ~하다",
          "explanation": "동사 ます형 어간＋切る. 分かる→分かり切る→分かり切ったこと. 使い切る, 食べ切る, 読み切る.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g15",
          "target": "やん",
          "title": "～やん · ~잖아",
          "explanation": "표준어 ～じゃん／～じゃない에 대응하는 방언. 分かりきったことやん, 無理やん, そうやん.",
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
          "form": "{完|かん}ペキとか",
          "meaning": "～とか · ~같은 것, ~라든가"
        },
        {
          "id": "p1",
          "plain": "{無理|むり}"
        },
        {
          "id": "w2",
          "form": "やん",
          "meaning": "～やん · ~잖아"
        },
        {
          "id": "p3",
          "plain": " ハナから"
        }
      ],
      "pronunciation": "칸페키토카 무리얀 하나카라",
      "translation": "완벽 같은 건 처음부터 불가능하잖아",
      "grammar": [
        {
          "id": "g16",
          "target": "完ペキとか",
          "title": "～とか · ~같은 것, ~라든가",
          "explanation": "예시를 들거나 가볍게 언급합니다. 完璧とか無理, 映画とか見る？, 音楽とか好き？",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g15",
          "target": "やん",
          "title": "～やん · ~잖아",
          "explanation": "표준어 ～じゃん／～じゃない에 대응하는 방언. 分かりきったことやん, 無理やん, そうやん.",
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
          "form": "{別|べつ}に{何|なに}も{期待|きたい}してない",
          "meaning": "別に～ない · 딱히 ~하지 않다"
        },
        {
          "id": "p1",
          "plain": "けどな"
        }
      ],
      "pronunciation": "베츠니 나니모 키타이시테나이케도나",
      "translation": "딱히 아무것도 기대하지는 않지만 말이야",
      "grammar": [
        {
          "id": "g4",
          "target": "別に何も期待してない",
          "title": "別に～ない · 딱히 ~하지 않다",
          "explanation": "특별한 감정·관심이 없음을 나타냅니다. 別に関係ない, 別に期待してない, 別に気にしてない.",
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
          "plain": "だんだん"
        },
        {
          "id": "w1",
          "form": "{好|す}きになった",
          "meaning": "형용사 + なる · ~해지다"
        },
        {
          "id": "p2",
          "plain": "あなたへ"
        }
      ],
      "pronunciation": "단단 스키니 낫타 아나타에",
      "translation": "점점 좋아하게 된 당신에게",
      "grammar": [
        {
          "id": "g7",
          "target": "好きになった",
          "title": "형용사 + なる · ~해지다",
          "explanation": "い형용사는 くなる, な형용사·명사는 になる. 遠くなる, 赤くなる, 近くなる, 好きになる.",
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
          "plain": "ヘンな{気持|きも}ち"
        },
        {
          "id": "w1",
          "form": "{誰|だれ}のせい",
          "meaning": "～せい · ~탓"
        }
      ],
      "pronunciation": "헨나 키모치 다레노 세이",
      "translation": "이 이상한 감정은 누구 탓일까",
      "grammar": [
        {
          "id": "g8",
          "target": "誰のせい",
          "title": "～せい · ~탓",
          "explanation": "부정적 결과의 원인을 나타냅니다. おれのせい, 誰のせい. 긍정적인 원인은 おかげ(덕분).",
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
          "plain": "だんだん"
        },
        {
          "id": "w1",
          "form": "{赤|あか}くなった",
          "meaning": "형용사 + なる · ~해지다"
        },
        {
          "id": "w2",
          "form": "{青|あお}さ",
          "meaning": "～さ · 형용사의 명사화"
        },
        {
          "id": "p3",
          "plain": "へ"
        }
      ],
      "pronunciation": "단단 아카쿠 낫타 아오사에",
      "translation": "점점 붉게 물들어 간 푸름에게",
      "grammar": [
        {
          "id": "g7",
          "target": "赤くなった",
          "title": "형용사 + なる · ~해지다",
          "explanation": "い형용사는 くなる, な형용사·명사는 になる. 遠くなる, 赤くなる, 近くなる, 好きになる.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g17",
          "target": "青さ",
          "title": "～さ · 형용사의 명사화",
          "explanation": "い를 빼고 さ를 붙입니다. 青い→青さ, 赤い→赤さ, 強い→強さ. 青さ는 젊음·미숙함을 비유할 수 있습니다.",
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
          "form": "{責|せ}めてみても",
          "meaning": "～てみても · ~해 봐도"
        },
        {
          "id": "w1",
          "form": "{仕方|しかた}ねえ",
          "meaning": "주요 방언·회화 축약"
        }
      ],
      "pronunciation": "세메테미테모 시카타 네에",
      "translation": "탓해 봐도 어쩔 수 없어",
      "grammar": [
        {
          "id": "g10",
          "target": "責めてみても",
          "title": "～てみても · ~해 봐도",
          "explanation": "～てみる＋～ても. 責める→責めてみる→責めてみても. 仕方ねえ＝仕方ない(어쩔 수 없다).",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g25",
          "target": "仕方ねえ",
          "title": "주요 방언·회화 축약",
          "explanation": "そいで＝それで, カンケー＝関係, 仕方ねえ＝仕方ない, やん＝じゃん, おれ＝俺. ",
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
          "plain": "だんだん"
        },
        {
          "id": "w1",
          "form": "アホになった",
          "meaning": "형용사 + なる · ~해지다"
        },
        {
          "id": "p2",
          "plain": "このおれ"
        }
      ],
      "pronunciation": "단단 아호니 낫타 코노 오레",
      "translation": "점점 얼간이가 되어 버린 나 자신",
      "grammar": [
        {
          "id": "g7",
          "target": "アホになった",
          "title": "형용사 + なる · ~해지다",
          "explanation": "い형용사는 くなる, な형용사·명사는 になる. 遠くなる, 赤くなる, 近くなる, 好きになる.",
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
          "id": "w0",
          "form": "どうすりゃいい",
          "meaning": "～ばいい · ~하면 된다, ~하면 좋다"
        },
        {
          "id": "p1",
          "plain": "？"
        },
        {
          "id": "w2",
          "form": "どうすればいい",
          "meaning": "～ばいい · ~하면 된다, ~하면 좋다"
        },
        {
          "id": "p3",
          "plain": "？"
        }
      ],
      "pronunciation": "도오스랴 이이? 도오스레바 이이?",
      "translation": "어떻게 해야 하지? 어떻게 하면 좋을까?",
      "grammar": [
        {
          "id": "g11",
          "target": "どうすりゃいい／どうすればいい",
          "title": "～ばいい · ~하면 된다, ~하면 좋다",
          "explanation": "해결책·바람직한 행동. する→すれば→すればいい. どうすればいい＝どうすりゃいい.",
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
          "plain": "あぁ{幸|しあわ}せって"
        },
        {
          "id": "w1",
          "form": "{何色|なにいろ}だったけな",
          "meaning": "～だっけ · ~였더라?"
        }
      ],
      "pronunciation": "아아 시아와셋테 나니이로닷타케나",
      "translation": "아, 행복이라는 게 무슨 색이었더라",
      "grammar": [
        {
          "id": "g12",
          "target": "何色だったけな",
          "title": "～だっけ · ~였더라?",
          "explanation": "기억을 되짚습니다. 幸せってどんなだったっけな, 何色だったっけな, 名前は何だっけ. だったけな는 제공 가사에 맞췄습니다.",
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
          "id": "w0",
          "form": "{覚|おぼ}えてないや",
          "meaning": "～ないや · ~하지 않네"
        }
      ],
      "pronunciation": "오보에테 나이야",
      "translation": "기억나지 않아",
      "grammar": [
        {
          "id": "g13",
          "target": "覚えてないや",
          "title": "～ないや · ~하지 않네",
          "explanation": "혼잣말하듯 느낀 사실. 覚えていない→覚えてないや, 分からないや.",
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
          "plain": "{全|すべ}て"
        },
        {
          "id": "w1",
          "form": "{流|なが}すつもりだった",
          "meaning": "～つもり · ~할 생각, 작정"
        },
        {
          "id": "w2",
          "form": "のに",
          "meaning": "～のに · ~인데도, ~했는데"
        },
        {
          "id": "p3",
          "plain": "どうした？"
        }
      ],
      "pronunciation": "스베테 나가스 츠모리닷타노니 도오시타?",
      "translation": "모든 것을 흘려보낼 생각이었는데, 왜 이러는 거야?",
      "grammar": [
        {
          "id": "g18",
          "target": "流すつもりだった",
          "title": "～つもり · ~할 생각, 작정",
          "explanation": "의도·계획. 流す→流すつもり→流すつもりだった. 行くつもり, 行かないつもり. 帰ろう의 全て流して帰ろう와 내용이 연결됩니다.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g6",
          "target": "のに",
          "title": "～のに · ~인데도, ~했는데",
          "explanation": "기대와 실제 결과가 어긋납니다. 関係ないのに, つもりだったのに, 分かっているのに.",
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
          "form": "{何|なに}もかも",
          "meaning": "何もかも · 모든 것"
        },
        {
          "id": "w1",
          "form": "{捨|す}ててく",
          "meaning": "～てく · ～ていく의 축약형"
        },
        {
          "id": "w2",
          "form": "と{決|き}めて",
          "meaning": "～と決める · ~하기로 결정하다"
        },
        {
          "id": "p3",
          "plain": "どうした？"
        }
      ],
      "pronunciation": "나니모카모 스테테쿠토 키메테 도오시타?",
      "translation": "모든 것을 버리며 살아가겠다고 결심했는데, 왜 이러는 거야?",
      "grammar": [
        {
          "id": "g19",
          "target": "何もかも",
          "title": "何もかも · 모든 것",
          "explanation": "빠짐없이 모든 대상을 포함합니다. 何もかも捨てる, 何もかも忘れる, 何もかもが変わった.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g24",
          "target": "捨ててく",
          "title": "～てく · ～ていく의 축약형",
          "explanation": "현재부터 미래로 이어지는 행동. 愛していく→愛してく, 守っていく→守ってく, 捨てていく→捨ててく. 과거부터의 ～てきた와 비교하세요.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g20",
          "target": "と決めて",
          "title": "～と決める · ~하기로 결정하다",
          "explanation": "결정한 내용을 と로 연결합니다. 捨てると決める→捨てると決めた, 行くと決めた.",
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
          "plain": "{明日|あした}なんか{来|く}ると"
        },
        {
          "id": "w1",
          "form": "{思|おも}わずに",
          "meaning": "～ずに · ~하지 않고"
        },
        {
          "id": "p2",
          "plain": "どうした？"
        }
      ],
      "pronunciation": "아시타난카 쿠루토 오모와즈니 도오시타?",
      "translation": "내일 따위 올 거라 생각하지 않기로 했잖아, 왜 이러는 거야?",
      "grammar": [
        {
          "id": "g26",
          "target": "思わずに",
          "title": "～ずに · ~하지 않고",
          "explanation": "思う→思わずに. 明日なんか来ると思わずに는 燃えよ의 표현을 다시 가져온 구절입니다.",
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
          "plain": "{全部|ぜんぶ}まだまだ"
        },
        {
          "id": "w1",
          "form": "これから",
          "meaning": "これから · 이제부터, 앞으로"
        },
        {
          "id": "p2",
          "plain": "だから"
        }
      ],
      "pronunciation": "젠부 마다마다 코레카라다카라",
      "translation": "모든 것은 아직 이제부터 시작이니까",
      "grammar": [
        {
          "id": "g21",
          "target": "これから",
          "title": "これから · 이제부터, 앞으로",
          "explanation": "현재 이후의 시간. まだまだこれから, これから始める, これからどうする？",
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
          "plain": "いつかあんたに"
        },
        {
          "id": "w1",
          "form": "{辿|たど}り{着|つ}くから",
          "meaning": "～から · ~할 테니까"
        }
      ],
      "pronunciation": "이츠카 안타니 타도리츠쿠카라",
      "translation": "언젠가 당신에게 다다를 테니까",
      "grammar": [
        {
          "id": "g22",
          "target": "辿り着くから",
          "title": "～から · ~할 테니까",
          "explanation": "이유뿐 아니라 미래 행동·의지의 약속. いつか辿り着くから, 守るから, 待ってるから.",
          "triggers": [
            "w1"
          ]
        }
      ]
    },
    {
      "id": "l34",
      "tokens": [
        {
          "id": "p0",
          "plain": "Damn, damn, don't give a damn"
        }
      ],
      "pronunciation": "댐 댐 돈트 기브 어 댐",
      "translation": "젠장, 젠장, 신경 쓰지 않아",
      "grammar": []
    },
    {
      "id": "l35",
      "tokens": [
        {
          "id": "p0",
          "plain": "Just love in my head"
        }
      ],
      "pronunciation": "저스트 러브 인 마이 헤드",
      "translation": "내 머릿속에는 오직 사랑뿐",
      "grammar": []
    },
    {
      "id": "l36",
      "tokens": [
        {
          "id": "p0",
          "plain": "Hey, little father, won't you come with me?"
        }
      ],
      "pronunciation": "헤이 리틀 파더, 원트 유 컴 위드 미",
      "translation": "작은 아버지여, 나와 함께 가 주지 않을래?",
      "grammar": []
    },
    {
      "id": "l37",
      "tokens": [
        {
          "id": "p0",
          "plain": "We'll just dancing away from bullshits ahead"
        }
      ],
      "pronunciation": "윌 저스트 댄싱 어웨이 프롬 불시츠 어헤드",
      "translation": "앞으로 마주할 헛된 것들을 춤추며 떨쳐내자",
      "grammar": []
    },
    {
      "id": "l38",
      "tokens": [
        {
          "id": "p0",
          "plain": "'Kay, it's okay, yeah, we gotta believe"
        }
      ],
      "pronunciation": "케이 잇츠 오케이 예 위 가타 빌리브",
      "translation": "괜찮아, 그래, 우리는 믿어야 해",
      "grammar": []
    },
    {
      "id": "l39",
      "tokens": [
        {
          "id": "p0",
          "plain": "だんだん"
        },
        {
          "id": "w1",
          "form": "{近|ちか}くなった",
          "meaning": "형용사 + なる · ~해지다"
        },
        {
          "id": "p2",
          "plain": "わたしへ"
        }
      ],
      "pronunciation": "단단 치카쿠 낫타 와타시에",
      "translation": "점점 가까워진 나 자신에게",
      "grammar": [
        {
          "id": "g7",
          "target": "近くなった",
          "title": "형용사 + なる · ~해지다",
          "explanation": "い형용사는 くなる, な형용사·명사는 になる. 遠くなる, 赤くなる, 近くなる, 好きになる.",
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
          "form": "どうしようか",
          "meaning": "의지형 + か · ~할까?"
        },
        {
          "id": "p1",
          "plain": "？"
        },
        {
          "id": "w2",
          "form": "どこいこうか",
          "meaning": "의지형 + か · ~할까?"
        },
        {
          "id": "p3",
          "plain": "？"
        }
      ],
      "pronunciation": "도오시요오카? 도코 이코오카?",
      "translation": "무엇을 할까? 어디로 갈까?",
      "grammar": [
        {
          "id": "g23",
          "target": "どうしようか／どこいこうか",
          "title": "의지형 + か · ~할까?",
          "explanation": "する→しよう→しようか, 行く→行こう→行こうか, 思い出す→思い出そう→思い出そうか.",
          "triggers": [
            "w0",
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l41",
      "tokens": [
        {
          "id": "p0",
          "plain": "あぁ {幸|しあわ}せって"
        },
        {
          "id": "w1",
          "form": "どんなだったけな",
          "meaning": "～だっけ · ~였더라?"
        }
      ],
      "pronunciation": "아아 시아와셋테 돈나닷타케나",
      "translation": "아, 행복이라는 게 어떤 것이었더라",
      "grammar": [
        {
          "id": "g12",
          "target": "どんなだったけな",
          "title": "～だっけ · ~였더라?",
          "explanation": "기억을 되짚습니다. 幸せってどんなだったっけな, 何色だったっけな, 名前は何だっけ. だったけな는 제공 가사에 맞췄습니다.",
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
          "form": "{思|おも}い{出|だ}そうか",
          "meaning": "의지형 + か · ~할까?"
        }
      ],
      "pronunciation": "오모이다소오카",
      "translation": "함께 떠올려 볼까",
      "grammar": [
        {
          "id": "g23",
          "target": "思い出そうか",
          "title": "의지형 + か · ~할까?",
          "explanation": "する→しよう→しようか, 行く→行こう→行こうか, 思い出す→思い出そう→思い出そうか.",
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
          "form": "{愛|あい}してく",
          "meaning": "～てく · ～ていく의 축약형"
        },
        {
          "id": "p1",
          "plain": "この{先|さき}ずっと"
        }
      ],
      "pronunciation": "아이시테쿠 코노 사키 즛토",
      "translation": "앞으로도 계속 사랑해 나갈게",
      "grammar": [
        {
          "id": "g24",
          "target": "愛してく",
          "title": "～てく · ～ていく의 축약형",
          "explanation": "현재부터 미래로 이어지는 행동. 愛していく→愛してく, 守っていく→守ってく, 捨てていく→捨ててく. 과거부터의 ～てきた와 비교하세요.",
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
          "form": "{守|まも}ってく",
          "meaning": "～てく · ～ていく의 축약형"
        },
        {
          "id": "p1",
          "plain": "{明日|あした}もずっと"
        }
      ],
      "pronunciation": "마못테쿠 아시타모 즛토",
      "translation": "내일도 계속 지켜 나갈게",
      "grammar": [
        {
          "id": "g24",
          "target": "守ってく",
          "title": "～てく · ～ていく의 축약형",
          "explanation": "현재부터 미래로 이어지는 행동. 愛していく→愛してく, 守っていく→守ってく, 捨てていく→捨ててく. 과거부터의 ～てきた와 비교하세요.",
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
          "plain": "I love me, and I"
        }
      ],
      "pronunciation": "아이 러브 미 앤 아이",
      "translation": "나는 나 자신을 사랑해, 그리고 나는",
      "grammar": []
    },
    {
      "id": "l46",
      "tokens": [
        {
          "id": "p0",
          "plain": "Will keep him in the safest, fairest, happiest place, baby"
        }
      ],
      "pronunciation": "윌 킵 힘 인 더 세이피스트 페어리스트 해피이스트 플레이스 베이비",
      "translation": "그를 가장 안전하고 공정하며 행복한 곳에 머물게 할 거야, 베이비",
      "grammar": []
    },
    {
      "id": "l47",
      "tokens": [
        {
          "id": "p0",
          "plain": "Damn"
        }
      ],
      "pronunciation": "댐",
      "translation": "젠장",
      "grammar": []
    }
  ]
};
