import type { Song } from "../types";

/** User-supplied study material; keep IDs stable for saved ink. */
export const tokuninai: Song = {
  "id": "hehn-07",
  "title": "特にない",
  "sections": [
    {
      "startLineId": "l01",
      "title": "1절 · 01–12"
    },
    {
      "startLineId": "l13",
      "title": "영어 후렴 · 13–18"
    },
    {
      "startLineId": "l19",
      "title": "마지막 절 · 19–24"
    },
    {
      "startLineId": "l25",
      "title": "영어 후렴 반복 · 25–30"
    },
    {
      "startLineId": "l31",
      "title": "마지막 절 반복 · 31–36"
    }
  ],
  "lines": [
    {
      "id": "l01",
      "tokens": [
        {
          "id": "w0",
          "form": "{特|とく}に",
          "meaning": "～に · 부사 표현"
        },
        {
          "id": "p1",
          "plain": "ない"
        }
      ],
      "pronunciation": "토쿠니 나이",
      "translation": "딱히 없어",
      "grammar": [
        {
          "id": "g1",
          "target": "特に",
          "title": "～に · 부사 표현",
          "explanation": "特には ‘특별히, 딱히’라는 부사입니다. な형용사는 일반적으로 に를 붙여 부사로 씁니다. 特にない(딱히 없다), 静かに歩く(조용히 걷다), 自由に生きる(자유롭게 살아가다). 特には 부사 자체로 익히면 됩니다.",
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
          "form": "{望|のぞ}みなどない",
          "meaning": "～など · ~따위, ~같은 것"
        }
      ],
      "pronunciation": "노조미나도 나이",
      "translation": "바라는 것 따위 없어",
      "grammar": [
        {
          "id": "g2",
          "target": "望みなどない",
          "title": "～など · ~따위, ~같은 것",
          "explanation": "명사 뒤에서 대상을 예시하거나 강조합니다. 望みなどない, 願いなどない, 定めなどない, 渇きなどない. 望みなんてない와 뜻이 유사하나 なんて가 더 회화적입니다.",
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
          "id": "p0",
          "plain": "わたし"
        },
        {
          "id": "w1",
          "form": "{期待|きたい}せずに",
          "meaning": "～ずに · ~하지 않고"
        },
        {
          "id": "p2",
          "plain": "{歩|ある}く"
        }
      ],
      "pronunciation": "와타시 키타이세즈니 아루쿠",
      "translation": "나는 기대하지 않고 걸어가",
      "grammar": [
        {
          "id": "g3",
          "target": "期待せずに",
          "title": "～ずに · ~하지 않고",
          "explanation": "동사의 부정형 어간 + ずに로, 어떤 행동을 하지 않은 채 다른 행동을 한다는 뜻입니다. 期待する → 期待しない → 期待せずに(기대하지 않고). する는 예외적으로 せずに입니다. 食べずに, 行かずに, 見ずに도 같은 표현입니다. 期待しないで歩く와 期待せずに歩く는 의미가 비슷합니다.",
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
          "form": "{特|とく}に",
          "meaning": "～に · 부사 표현"
        },
        {
          "id": "p1",
          "plain": "ない"
        }
      ],
      "pronunciation": "토쿠니 나이",
      "translation": "딱히 없어",
      "grammar": [
        {
          "id": "g1",
          "target": "特に",
          "title": "～に · 부사 표현",
          "explanation": "特には ‘특별히, 딱히’라는 부사입니다. な형용사는 일반적으로 に를 붙여 부사로 씁니다. 特にない(딱히 없다), 静かに歩く(조용히 걷다), 自由に生きる(자유롭게 살아가다). 特には 부사 자체로 익히면 됩니다.",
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
          "form": "{願|ねが}いなどない",
          "meaning": "～など · ~따위, ~같은 것"
        }
      ],
      "pronunciation": "네가이나도 나이",
      "translation": "소원 같은 건 없어",
      "grammar": [
        {
          "id": "g2",
          "target": "願いなどない",
          "title": "～など · ~따위, ~같은 것",
          "explanation": "명사 뒤에서 대상을 예시하거나 강조합니다. 望みなどない, 願いなどない, 定めなどない, 渇きなどない. 望みなんてない와 뜻이 유사하나 なんて가 더 회화적입니다.",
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
          "plain": "わたし"
        },
        {
          "id": "w1",
          "form": "{身|み}を",
          "meaning": "～を · ~을, ~를"
        },
        {
          "id": "w2",
          "form": "{任|まか}してる",
          "meaning": "～ている · ~하고 있다, ~한 상태이다"
        }
      ],
      "pronunciation": "와타시 미오 마카시테루",
      "translation": "나는 그저 흐름에 몸을 맡기고 있어",
      "grammar": [
        {
          "id": "g5",
          "target": "身を",
          "title": "～を · ~을, ~를",
          "explanation": "동작의 대상을 나타내는 조사입니다. 身を任す(몸을 맡기다). 가사와 회화에서는 조사가 빠지기도 합니다. 見返りを求める → 見返り求める, ご褒美を欲しがる → ご褒美欲しがる.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g9",
          "target": "任してる",
          "title": "～ている · ~하고 있다, ~한 상태이다",
          "explanation": "동작의 진행이나 상태 지속입니다. 任している → 任してる(몸을 맡기고 있다), 減っている → 減ってる(배고픈 상태), 満たされている → 満たされてる(충만한 상태). 회화에서 い가 생략됩니다.",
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
          "form": "{見返|みかえ}り",
          "meaning": "～を · ~을, ~를"
        }
      ],
      "pronunciation": "미카에리",
      "translation": "대가를",
      "grammar": [
        {
          "id": "g5",
          "target": "見返り",
          "title": "～を · ~을, ~를",
          "explanation": "동작의 대상을 나타내는 조사입니다. 身を任す(몸을 맡기다). 가사와 회화에서는 조사가 빠지기도 합니다. 見返りを求める → 見返り求める, ご褒美を欲しがる → ご褒美欲しがる.",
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
          "form": "{求|もと}めるから",
          "meaning": "～から · ~하니까, ~하기 때문에"
        }
      ],
      "pronunciation": "모토메루카라",
      "translation": "바라기 때문에",
      "grammar": [
        {
          "id": "g6",
          "target": "求めるから",
          "title": "～から · ~하니까, ~하기 때문에",
          "explanation": "원인과 결과를 연결합니다. 見返りを求めるからいつも傷付いて終わる(대가를 바라기 때문에 언제나 상처받은 채 끝난다). ご褒美を欲しがるからいつも腹が減ってる(보상을 바라기 때문에 언제나 배고프다).",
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
          "plain": "いつも"
        },
        {
          "id": "w1",
          "form": "{傷付|きずつ}いて{終|お}わる",
          "meaning": "～て終わる · ~하고 끝나다"
        }
      ],
      "pronunciation": "이츠모 키즈츠이테 오와루",
      "translation": "언제나 상처받은 채 끝나",
      "grammar": [
        {
          "id": "g7",
          "target": "傷付いて終わる",
          "title": "～て終わる · ~하고 끝나다",
          "explanation": "동사의 て형 + 終わる로 어떤 행동이나 상태로 마무리됨을 나타냅니다. 傷付く → 傷付いて → 傷付いて終わる(상처받은 채 끝나다). 泣いて終わる, 笑って終わる도 같은 구조입니다.",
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
          "form": "ご{褒美|ほうび}",
          "meaning": "～を · ~을, ~를"
        }
      ],
      "pronunciation": "고호오비",
      "translation": "보상을",
      "grammar": [
        {
          "id": "g5",
          "target": "ご褒美",
          "title": "～を · ~을, ~를",
          "explanation": "동작의 대상을 나타내는 조사입니다. 身を任す(몸을 맡기다). 가사와 회화에서는 조사가 빠지기도 합니다. 見返りを求める → 見返り求める, ご褒美を欲しがる → ご褒美欲しがる.",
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
          "form": "{欲|ほ}しがる",
          "meaning": "～がる · ~하는 모습을 보이다"
        },
        {
          "id": "w1",
          "form": "から",
          "meaning": "～から · ~하니까, ~하기 때문에"
        }
      ],
      "pronunciation": "호시가루카라",
      "translation": "탐내기 때문에",
      "grammar": [
        {
          "id": "g8",
          "target": "欲しがる",
          "title": "～がる · ~하는 모습을 보이다",
          "explanation": "감정·욕구를 겉으로 드러냅니다. 欲しい → 欲しがる(갖고 싶어 하다), 怖い → 怖がる(무서워하다). 私はご褒美が欲しい와 彼はご褒美を欲しがる를 비교하세요. 가사는 자신의 욕망을 객관화한 표현으로 볼 수 있습니다.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g6",
          "target": "から",
          "title": "～から · ~하니까, ~하기 때문에",
          "explanation": "원인과 결과를 연결합니다. 見返りを求めるからいつも傷付いて終わる(대가를 바라기 때문에 언제나 상처받은 채 끝난다). ご褒美を欲しがるからいつも腹が減ってる(보상을 바라기 때문에 언제나 배고프다).",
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
          "plain": "いつも{腹|はら}が"
        },
        {
          "id": "w1",
          "form": "{減|へ}ってる",
          "meaning": "～ている · ~하고 있다, ~한 상태이다"
        }
      ],
      "pronunciation": "이츠모 하라가 헷테루",
      "translation": "언제나 배고픈 거야",
      "grammar": [
        {
          "id": "g9",
          "target": "減ってる",
          "title": "～ている · ~하고 있다, ~한 상태이다",
          "explanation": "동작의 진행이나 상태 지속입니다. 任している → 任してる(몸을 맡기고 있다), 減っている → 減ってる(배고픈 상태), 満たされている → 満たされてる(충만한 상태). 회화에서 い가 생략됩니다.",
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
          "plain": "My heart is saying I'm not caring no more"
        }
      ],
      "pronunciation": "마이 하트 이즈 세잉 아임 낫 케어링 노 모어",
      "translation": "내 마음은 이제 더 이상 신경 쓰지 않겠다고 말하고 있어",
      "grammar": []
    },
    {
      "id": "l14",
      "tokens": [
        {
          "id": "p0",
          "plain": "Somebody slap my ass and let me go"
        }
      ],
      "pronunciation": "섬바디 슬랩 마이 애스 앤 렛 미 고",
      "translation": "누군가 내 엉덩이를 한 대 때리고 떠나게 해 줘",
      "grammar": []
    },
    {
      "id": "l15",
      "tokens": [
        {
          "id": "p0",
          "plain": "I used to dance but I'm losing my beat"
        }
      ],
      "pronunciation": "아이 유스트 투 댄스 벗 아임 루징 마이 비트",
      "translation": "한때는 춤을 췄지만 이제는 리듬을 잃어 가고 있어",
      "grammar": []
    },
    {
      "id": "l16",
      "tokens": [
        {
          "id": "p0",
          "plain": "And now I lost my feet"
        }
      ],
      "pronunciation": "앤 나우 아이 로스트 마이 피트",
      "translation": "이제는 발걸음마저 잃어버렸어",
      "grammar": []
    },
    {
      "id": "l17",
      "tokens": [
        {
          "id": "p0",
          "plain": "Somebody bring back to me"
        }
      ],
      "pronunciation": "섬바디 브링 백 투 미",
      "translation": "누군가 내게 돌려줘",
      "grammar": []
    },
    {
      "id": "l18",
      "tokens": [
        {
          "id": "p0",
          "plain": "That love and just let me be"
        }
      ],
      "pronunciation": "댓 러브 앤 저스트 렛 미 비",
      "translation": "그 사랑을, 그리고 그저 나로 있게 해 줘",
      "grammar": []
    },
    {
      "id": "l19",
      "tokens": [
        {
          "id": "w0",
          "form": "{特|とく}に",
          "meaning": "～に · 부사 표현"
        },
        {
          "id": "p1",
          "plain": "ない"
        }
      ],
      "pronunciation": "토쿠니 나이",
      "translation": "딱히 없어",
      "grammar": [
        {
          "id": "g1",
          "target": "特に",
          "title": "～に · 부사 표현",
          "explanation": "特には ‘특별히, 딱히’라는 부사입니다. な형용사는 일반적으로 に를 붙여 부사로 씁니다. 特にない(딱히 없다), 静かに歩く(조용히 걷다), 自由に生きる(자유롭게 살아가다). 特には 부사 자체로 익히면 됩니다.",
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
          "form": "{定|さだ}めなどない",
          "meaning": "～など · ~따위, ~같은 것"
        }
      ],
      "pronunciation": "사다메나도 나이",
      "translation": "정해진 운명 따위 없어",
      "grammar": [
        {
          "id": "g2",
          "target": "定めなどない",
          "title": "～など · ~따위, ~같은 것",
          "explanation": "명사 뒤에서 대상을 예시하거나 강조합니다. 望みなどない, 願いなどない, 定めなどない, 渇きなどない. 望みなんてない와 뜻이 유사하나 なんて가 더 회화적입니다.",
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
          "plain": "わたし "
        },
        {
          "id": "w1",
          "form": "{囚|とら}われず",
          "meaning": "～ず · ~하지 않고 / ～れる／～られる · 수동형"
        },
        {
          "id": "p2",
          "plain": "{歩|ある}く"
        }
      ],
      "pronunciation": "와타시 토라와레즈 아루쿠",
      "translation": "나는 얽매이지 않고 걸어가",
      "grammar": [
        {
          "id": "g4",
          "target": "囚われず",
          "title": "～ず · ~하지 않고",
          "explanation": "～ずに에서 に를 생략한 형태입니다. 간결한 문어체 느낌이 있습니다. 囚われる → 囚われない → 囚われず(얽매이지 않고). 期待せずに歩く, 囚われず歩く, 期待しないで歩く는 비슷한 구조입니다.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g10",
          "target": "囚われず",
          "title": "～れる／～られる · 수동형",
          "explanation": "다른 대상에 의해 영향을 받거나 어떤 상태에 놓임을 나타냅니다. 満たす → 満たされる → 満たされている(채워져 있는 상태). 囚われる는 ‘붙잡히다’, ‘얽매이다’라는 뜻입니다. 가사의 満たされてる는 정신적으로 충분함을 느끼는 의미에 가깝습니다.",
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
          "form": "{特|とく}に",
          "meaning": "～に · 부사 표현"
        },
        {
          "id": "p1",
          "plain": "ない"
        }
      ],
      "pronunciation": "토쿠니 나이",
      "translation": "딱히 없어",
      "grammar": [
        {
          "id": "g1",
          "target": "特に",
          "title": "～に · 부사 표현",
          "explanation": "特には ‘특별히, 딱히’라는 부사입니다. な형용사는 일반적으로 に를 붙여 부사로 씁니다. 特にない(딱히 없다), 静かに歩く(조용히 걷다), 自由に生きる(자유롭게 살아가다). 特には 부사 자체로 익히면 됩니다.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l23",
      "tokens": [
        {
          "id": "w0",
          "form": "{渇|かわ}きなどない",
          "meaning": "～など · ~따위, ~같은 것"
        }
      ],
      "pronunciation": "카와키나도 나이",
      "translation": "갈증 따위 없어",
      "grammar": [
        {
          "id": "g2",
          "target": "渇きなどない",
          "title": "～など · ~따위, ~같은 것",
          "explanation": "명사 뒤에서 대상을 예시하거나 강조합니다. 望みなどない, 願いなどない, 定めなどない, 渇きなどない. 望みなんてない와 뜻이 유사하나 なんて가 더 회화적입니다.",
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
          "plain": "わたし "
        },
        {
          "id": "w1",
          "form": "{満|み}たされてる",
          "meaning": "～ている · ~하고 있다, ~한 상태이다 / ～れる／～られる · 수동형"
        }
      ],
      "pronunciation": "와타시 미타사레테루",
      "translation": "나는 이미 충만해",
      "grammar": [
        {
          "id": "g9",
          "target": "満たされてる",
          "title": "～ている · ~하고 있다, ~한 상태이다",
          "explanation": "동작의 진행이나 상태 지속입니다. 任している → 任してる(몸을 맡기고 있다), 減っている → 減ってる(배고픈 상태), 満たされている → 満たされてる(충만한 상태). 회화에서 い가 생략됩니다.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g10",
          "target": "満たされてる",
          "title": "～れる／～られる · 수동형",
          "explanation": "다른 대상에 의해 영향을 받거나 어떤 상태에 놓임을 나타냅니다. 満たす → 満たされる → 満たされている(채워져 있는 상태). 囚われる는 ‘붙잡히다’, ‘얽매이다’라는 뜻입니다. 가사의 満たされてる는 정신적으로 충분함을 느끼는 의미에 가깝습니다.",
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
          "plain": "My heart is saying I'm not caring no more"
        }
      ],
      "pronunciation": "마이 하트 이즈 세잉 아임 낫 케어링 노 모어",
      "translation": "내 마음은 이제 더 이상 신경 쓰지 않겠다고 말하고 있어",
      "grammar": []
    },
    {
      "id": "l26",
      "tokens": [
        {
          "id": "p0",
          "plain": "Somebody slap my ass and let me go"
        }
      ],
      "pronunciation": "섬바디 슬랩 마이 애스 앤 렛 미 고",
      "translation": "누군가 내 엉덩이를 한 대 때리고 떠나게 해 줘",
      "grammar": []
    },
    {
      "id": "l27",
      "tokens": [
        {
          "id": "p0",
          "plain": "I used to dance but I'm losing my beat"
        }
      ],
      "pronunciation": "아이 유스트 투 댄스 벗 아임 루징 마이 비트",
      "translation": "한때는 춤을 췄지만 이제는 리듬을 잃어 가고 있어",
      "grammar": []
    },
    {
      "id": "l28",
      "tokens": [
        {
          "id": "p0",
          "plain": "And now I lost my feet"
        }
      ],
      "pronunciation": "앤 나우 아이 로스트 마이 피트",
      "translation": "이제는 발걸음마저 잃어버렸어",
      "grammar": []
    },
    {
      "id": "l29",
      "tokens": [
        {
          "id": "p0",
          "plain": "Somebody bring back to me"
        }
      ],
      "pronunciation": "섬바디 브링 백 투 미",
      "translation": "누군가 내게 돌려줘",
      "grammar": []
    },
    {
      "id": "l30",
      "tokens": [
        {
          "id": "p0",
          "plain": "That love and just let me be"
        }
      ],
      "pronunciation": "댓 러브 앤 저스트 렛 미 비",
      "translation": "그 사랑을, 그리고 그저 나로 있게 해 줘",
      "grammar": []
    },
    {
      "id": "l31",
      "tokens": [
        {
          "id": "w0",
          "form": "{特|とく}に",
          "meaning": "～に · 부사 표현"
        },
        {
          "id": "p1",
          "plain": "ない"
        }
      ],
      "pronunciation": "토쿠니 나이",
      "translation": "딱히 없어",
      "grammar": [
        {
          "id": "g1",
          "target": "特に",
          "title": "～に · 부사 표현",
          "explanation": "特には ‘특별히, 딱히’라는 부사입니다. な형용사는 일반적으로 に를 붙여 부사로 씁니다. 特にない(딱히 없다), 静かに歩く(조용히 걷다), 自由に生きる(자유롭게 살아가다). 特には 부사 자체로 익히면 됩니다.",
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
          "form": "{定|さだ}めなどない",
          "meaning": "～など · ~따위, ~같은 것"
        }
      ],
      "pronunciation": "사다메나도 나이",
      "translation": "정해진 운명 따위 없어",
      "grammar": [
        {
          "id": "g2",
          "target": "定めなどない",
          "title": "～など · ~따위, ~같은 것",
          "explanation": "명사 뒤에서 대상을 예시하거나 강조합니다. 望みなどない, 願いなどない, 定めなどない, 渇きなどない. 望みなんてない와 뜻이 유사하나 なんて가 더 회화적입니다.",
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
          "plain": "わたし "
        },
        {
          "id": "w1",
          "form": "{囚|とら}われず",
          "meaning": "～ず · ~하지 않고 / ～れる／～られる · 수동형"
        },
        {
          "id": "p2",
          "plain": "{歩|ある}く"
        }
      ],
      "pronunciation": "와타시 토라와레즈 아루쿠",
      "translation": "나는 얽매이지 않고 걸어가",
      "grammar": [
        {
          "id": "g4",
          "target": "囚われず",
          "title": "～ず · ~하지 않고",
          "explanation": "～ずに에서 に를 생략한 형태입니다. 간결한 문어체 느낌이 있습니다. 囚われる → 囚われない → 囚われず(얽매이지 않고). 期待せずに歩く, 囚われず歩く, 期待しないで歩く는 비슷한 구조입니다.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g10",
          "target": "囚われず",
          "title": "～れる／～られる · 수동형",
          "explanation": "다른 대상에 의해 영향을 받거나 어떤 상태에 놓임을 나타냅니다. 満たす → 満たされる → 満たされている(채워져 있는 상태). 囚われる는 ‘붙잡히다’, ‘얽매이다’라는 뜻입니다. 가사의 満たされてる는 정신적으로 충분함을 느끼는 의미에 가깝습니다.",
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
          "id": "w0",
          "form": "{特|とく}に",
          "meaning": "～に · 부사 표현"
        },
        {
          "id": "p1",
          "plain": "ない"
        }
      ],
      "pronunciation": "토쿠니 나이",
      "translation": "딱히 없어",
      "grammar": [
        {
          "id": "g1",
          "target": "特に",
          "title": "～に · 부사 표현",
          "explanation": "特には ‘특별히, 딱히’라는 부사입니다. な형용사는 일반적으로 に를 붙여 부사로 씁니다. 特にない(딱히 없다), 静かに歩く(조용히 걷다), 自由に生きる(자유롭게 살아가다). 特には 부사 자체로 익히면 됩니다.",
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
          "form": "{渇|かわ}きなどない",
          "meaning": "～など · ~따위, ~같은 것"
        }
      ],
      "pronunciation": "카와키나도 나이",
      "translation": "갈증 따위 없어",
      "grammar": [
        {
          "id": "g2",
          "target": "渇きなどない",
          "title": "～など · ~따위, ~같은 것",
          "explanation": "명사 뒤에서 대상을 예시하거나 강조합니다. 望みなどない, 願いなどない, 定めなどない, 渇きなどない. 望みなんてない와 뜻이 유사하나 なんて가 더 회화적입니다.",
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
          "plain": "わたし "
        },
        {
          "id": "w1",
          "form": "{満|み}たされてる",
          "meaning": "～ている · ~하고 있다, ~한 상태이다 / ～れる／～られる · 수동형"
        }
      ],
      "pronunciation": "와타시 미타사레테루",
      "translation": "나는 이미 충만해",
      "grammar": [
        {
          "id": "g9",
          "target": "満たされてる",
          "title": "～ている · ~하고 있다, ~한 상태이다",
          "explanation": "동작의 진행이나 상태 지속입니다. 任している → 任してる(몸을 맡기고 있다), 減っている → 減ってる(배고픈 상태), 満たされている → 満たされてる(충만한 상태). 회화에서 い가 생략됩니다.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g10",
          "target": "満たされてる",
          "title": "～れる／～られる · 수동형",
          "explanation": "다른 대상에 의해 영향을 받거나 어떤 상태에 놓임을 나타냅니다. 満たす → 満たされる → 満たされている(채워져 있는 상태). 囚われる는 ‘붙잡히다’, ‘얽매이다’라는 뜻입니다. 가사의 満たされてる는 정신적으로 충분함을 느끼는 의미에 가깝습니다.",
          "triggers": [
            "w1"
          ]
        }
      ]
    }
  ]
};
