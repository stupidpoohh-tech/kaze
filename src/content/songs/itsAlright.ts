import type { Song } from "../types";

/** User-supplied study material; keep IDs stable for saved ink. */
export const itsAlright: Song = {
  "id": "pre-prema-04",
  "title": "It's Alright",
  "sections": [
    {
      "startLineId": "l01",
      "title": "인트로"
    },
    {
      "startLineId": "l02",
      "title": "1절"
    },
    {
      "startLineId": "l06",
      "title": "후렴"
    },
    {
      "startLineId": "l18",
      "title": "브리지"
    },
    {
      "startLineId": "l21",
      "title": "1절·후렴 반복"
    }
  ],
  "lines": [
    {
      "id": "l01",
      "tokens": [
        {
          "id": "p0",
          "plain": "Ay, ay, ay, ay, ay"
        }
      ],
      "pronunciation": "",
      "translation": "(추임새)",
      "grammar": []
    },
    {
      "id": "l02",
      "tokens": [
        {
          "id": "w0",
          "form": "{母|はは}なる{大地|だいち}",
          "meaning": "～なる＋명사 · ~인, ~한"
        },
        {
          "id": "w1",
          "form": "は",
          "meaning": "AはB · A는 B이다"
        },
        {
          "id": "w2",
          "form": "{私|わたし}の",
          "meaning": "～の · ~의"
        },
        {
          "id": "p3",
          "plain": "{愛|いと}し{子|ご}"
        }
      ],
      "pronunciation": "하하나루 다이치와 와타시노 이토시고",
      "translation": "어머니인 대지는 나의 사랑스러운 아이",
      "grammar": [
        {
          "id": "g1",
          "target": "母なる大地",
          "title": "～なる＋명사 · ~인, ~한",
          "explanation": "문어적 명사 수식. 母なる大地, 父なる太陽, 永遠なる光, 聖なる夜. 일반 동사 なる와 구분.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g2",
          "target": "は",
          "title": "AはB · A는 B이다",
          "explanation": "주제 제시. 母なる大地は私の愛し子. 문장 끝의 だ／です가 생략됨.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g3",
          "target": "私の",
          "title": "～の · ~의",
          "explanation": "두 명사를 연결하고 소유 관계 표시. 私の愛し子, 私のまなこ, 私の思わく.",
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
          "form": "{父|ちち}なる{太陽|たいよう}",
          "meaning": "～なる＋명사 · ~인, ~한"
        },
        {
          "id": "w1",
          "form": "は",
          "meaning": "AはB · A는 B이다"
        },
        {
          "id": "w2",
          "form": "{私|わたし}の",
          "meaning": "～の · ~의"
        },
        {
          "id": "p3",
          "plain": "まなこ"
        }
      ],
      "pronunciation": "치치나루 타이요오와 와타시노 마나코",
      "translation": "아버지인 태양은 나의 눈동자",
      "grammar": [
        {
          "id": "g1",
          "target": "父なる太陽",
          "title": "～なる＋명사 · ~인, ~한",
          "explanation": "문어적 명사 수식. 母なる大地, 父なる太陽, 永遠なる光, 聖なる夜. 일반 동사 なる와 구분.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g2",
          "target": "は",
          "title": "AはB · A는 B이다",
          "explanation": "주제 제시. 母なる大地は私の愛し子. 문장 끝의 だ／です가 생략됨.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g3",
          "target": "私の",
          "title": "～の · ~의",
          "explanation": "두 명사를 연결하고 소유 관계 표시. 私の愛し子, 私のまなこ, 私の思わく.",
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
          "plain": "この{世|よ}は"
        },
        {
          "id": "w1",
          "form": "{私|わたし}の",
          "meaning": "～の · ~의"
        },
        {
          "id": "w2",
          "form": "{思|おも}わく{通|どお}りに",
          "meaning": "～通りに · ~대로"
        }
      ],
      "pronunciation": "코노 요와 와타시노 오모와쿠 도오리니",
      "translation": "이 세상은 내가 생각한 대로",
      "grammar": [
        {
          "id": "g3",
          "target": "私の",
          "title": "～の · ~의",
          "explanation": "두 명사를 연결하고 소유 관계 표시. 私の愛し子, 私のまなこ, 私の思わく.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g4",
          "target": "思わく通りに",
          "title": "～通りに · ~대로",
          "explanation": "思わく通りに, 予定通りに, 言った通りに. 명사 뒤 どおり, 동사 뒤 とおり가 일반적.",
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
          "form": "{今日|きょう}とて",
          "meaning": "～とて · ~도"
        },
        {
          "id": "w1",
          "form": "{可愛|かわい}く",
          "meaning": "い형용사＋く · ~하게"
        },
        {
          "id": "w2",
          "form": "{回|まわ}っています",
          "meaning": "～ています · ~하고 있습니다"
        }
      ],
      "pronunciation": "쿄오토테 카와이쿠 마왓테이마스",
      "translation": "오늘도 사랑스럽게 돌아가고 있습니다",
      "grammar": [
        {
          "id": "g5",
          "target": "今日とて",
          "title": "～とて · ~도",
          "explanation": "문어적 강조·양보 표현. 今日とて=今日も／今日だって.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g6",
          "target": "可愛く",
          "title": "い형용사＋く · ~하게",
          "explanation": "可愛い→可愛く, 楽しい→楽しく, 優しい→優しく. 동작 수식.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g7",
          "target": "回っています",
          "title": "～ています · ~하고 있습니다",
          "explanation": "回る→回っている→回っています. 회화에서는 回ってます로 축약.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l06",
      "tokens": [
        {
          "id": "p0",
          "plain": "Come, cry your heart, cry your heart out"
        }
      ],
      "pronunciation": "",
      "translation": "이리 와, 마음껏 울어, 속이 후련해질 때까지 울어",
      "grammar": []
    },
    {
      "id": "l07",
      "tokens": [
        {
          "id": "p0",
          "plain": "Here in my arms, in my arms like"
        }
      ],
      "pronunciation": "",
      "translation": "여기 내 품에서, 내 품에 안겨 이렇게",
      "grammar": []
    },
    {
      "id": "l08",
      "tokens": [
        {
          "id": "p0",
          "plain": "Ah, ah, ah, ah"
        }
      ],
      "pronunciation": "",
      "translation": "(추임새)",
      "grammar": []
    },
    {
      "id": "l09",
      "tokens": [
        {
          "id": "p0",
          "plain": "Ah, ah, ah, ah"
        }
      ],
      "pronunciation": "",
      "translation": "(추임새)",
      "grammar": []
    },
    {
      "id": "l10",
      "tokens": [
        {
          "id": "p0",
          "plain": "God is inside, is inside us"
        }
      ],
      "pronunciation": "",
      "translation": "신은 우리 안에, 우리 안에 있어",
      "grammar": []
    },
    {
      "id": "l11",
      "tokens": [
        {
          "id": "p0",
          "plain": "This is our time, is our time, thus"
        }
      ],
      "pronunciation": "",
      "translation": "지금은 우리의 시간이야, 그러니",
      "grammar": []
    },
    {
      "id": "l12",
      "tokens": [
        {
          "id": "p0",
          "plain": "Sooner or later we better know that"
        }
      ],
      "pronunciation": "",
      "translation": "머지않아 우리는 깨달아야 해",
      "grammar": []
    },
    {
      "id": "l13",
      "tokens": [
        {
          "id": "p0",
          "plain": "Everything is gonna be alright"
        }
      ],
      "pronunciation": "",
      "translation": "모든 것이 괜찮아질 거라는 것을",
      "grammar": []
    },
    {
      "id": "l14",
      "tokens": [
        {
          "id": "p0",
          "plain": "It's alright, it's alright"
        }
      ],
      "pronunciation": "",
      "translation": "괜찮아, 괜찮아",
      "grammar": []
    },
    {
      "id": "l15",
      "tokens": [
        {
          "id": "p0",
          "plain": "It's alright"
        }
      ],
      "pronunciation": "",
      "translation": "괜찮아",
      "grammar": []
    },
    {
      "id": "l16",
      "tokens": [
        {
          "id": "p0",
          "plain": "It's alright, it's alright"
        }
      ],
      "pronunciation": "",
      "translation": "괜찮아, 괜찮아",
      "grammar": []
    },
    {
      "id": "l17",
      "tokens": [
        {
          "id": "p0",
          "plain": "It's alright"
        }
      ],
      "pronunciation": "",
      "translation": "괜찮아",
      "grammar": []
    },
    {
      "id": "l18",
      "tokens": [
        {
          "id": "p0",
          "plain": "Give it up, give it up, give it up, give it up"
        }
      ],
      "pronunciation": "",
      "translation": "내려놓아, 내려놓아, 내려놓아, 내려놓아",
      "grammar": []
    },
    {
      "id": "l19",
      "tokens": [
        {
          "id": "p0",
          "plain": "Kama, kama, kama, kama, kama"
        }
      ],
      "pronunciation": "",
      "translation": "욕망, 욕망, 욕망, 욕망, 욕망",
      "grammar": []
    },
    {
      "id": "l20",
      "tokens": [
        {
          "id": "p0",
          "plain": "Bring it on, bring it on, Prema, Prema, Prema"
        }
      ],
      "pronunciation": "",
      "translation": "맞이하자, 받아들이자, 사랑을, 사랑을, 사랑을",
      "grammar": []
    },
    {
      "id": "l21",
      "tokens": [
        {
          "id": "w0",
          "form": "{母|はは}なる{大地|だいち}",
          "meaning": "～なる＋명사 · ~인, ~한"
        },
        {
          "id": "w1",
          "form": "は",
          "meaning": "AはB · A는 B이다"
        },
        {
          "id": "w2",
          "form": "{私|わたし}の",
          "meaning": "～の · ~의"
        },
        {
          "id": "p3",
          "plain": "{愛|いと}し{子|ご}"
        }
      ],
      "pronunciation": "하하나루 다이치와 와타시노 이토시고",
      "translation": "어머니인 대지는 나의 사랑스러운 아이",
      "grammar": [
        {
          "id": "g1",
          "target": "母なる大地",
          "title": "～なる＋명사 · ~인, ~한",
          "explanation": "문어적 명사 수식. 母なる大地, 父なる太陽, 永遠なる光, 聖なる夜. 일반 동사 なる와 구분.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g2",
          "target": "は",
          "title": "AはB · A는 B이다",
          "explanation": "주제 제시. 母なる大地は私の愛し子. 문장 끝의 だ／です가 생략됨.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g3",
          "target": "私の",
          "title": "～の · ~의",
          "explanation": "두 명사를 연결하고 소유 관계 표시. 私の愛し子, 私のまなこ, 私の思わく.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l22",
      "tokens": [
        {
          "id": "w0",
          "form": "{父|ちち}なる{太陽|たいよう}",
          "meaning": "～なる＋명사 · ~인, ~한"
        },
        {
          "id": "w1",
          "form": "は",
          "meaning": "AはB · A는 B이다"
        },
        {
          "id": "w2",
          "form": "{私|わたし}の",
          "meaning": "～の · ~의"
        },
        {
          "id": "p3",
          "plain": "まなこ"
        }
      ],
      "pronunciation": "치치나루 타이요오와 와타시노 마나코",
      "translation": "아버지인 태양은 나의 눈동자",
      "grammar": [
        {
          "id": "g1",
          "target": "父なる太陽",
          "title": "～なる＋명사 · ~인, ~한",
          "explanation": "문어적 명사 수식. 母なる大地, 父なる太陽, 永遠なる光, 聖なる夜. 일반 동사 なる와 구분.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g2",
          "target": "は",
          "title": "AはB · A는 B이다",
          "explanation": "주제 제시. 母なる大地は私の愛し子. 문장 끝의 だ／です가 생략됨.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g3",
          "target": "私の",
          "title": "～の · ~의",
          "explanation": "두 명사를 연결하고 소유 관계 표시. 私の愛し子, 私のまなこ, 私の思わく.",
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
          "plain": "この{世|よ}は"
        },
        {
          "id": "w1",
          "form": "{私|わたし}の",
          "meaning": "～の · ~의"
        },
        {
          "id": "w2",
          "form": "{思|おも}わく{通|どお}りに",
          "meaning": "～通りに · ~대로"
        }
      ],
      "pronunciation": "코노 요와 와타시노 오모와쿠 도오리니",
      "translation": "이 세상은 내가 생각한 대로",
      "grammar": [
        {
          "id": "g3",
          "target": "私の",
          "title": "～の · ~의",
          "explanation": "두 명사를 연결하고 소유 관계 표시. 私の愛し子, 私のまなこ, 私の思わく.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g4",
          "target": "思わく通りに",
          "title": "～通りに · ~대로",
          "explanation": "思わく通りに, 予定通りに, 言った通りに. 명사 뒤 どおり, 동사 뒤 とおり가 일반적.",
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
          "form": "{今日|きょう}とて",
          "meaning": "～とて · ~도"
        },
        {
          "id": "w1",
          "form": "{可愛|かわい}く",
          "meaning": "い형용사＋く · ~하게"
        },
        {
          "id": "w2",
          "form": "{回|まわ}っています",
          "meaning": "～ています · ~하고 있습니다"
        }
      ],
      "pronunciation": "쿄오토테 카와이쿠 마왓테이마스",
      "translation": "오늘도 사랑스럽게 돌아가고 있습니다",
      "grammar": [
        {
          "id": "g5",
          "target": "今日とて",
          "title": "～とて · ~도",
          "explanation": "문어적 강조·양보 표현. 今日とて=今日も／今日だって.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g6",
          "target": "可愛く",
          "title": "い형용사＋く · ~하게",
          "explanation": "可愛い→可愛く, 楽しい→楽しく, 優しい→優しく. 동작 수식.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g7",
          "target": "回っています",
          "title": "～ています · ~하고 있습니다",
          "explanation": "回る→回っている→回っています. 회화에서는 回ってます로 축약.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l25",
      "tokens": [
        {
          "id": "p0",
          "plain": "Come, cry your heart, cry your heart out"
        }
      ],
      "pronunciation": "",
      "translation": "이리 와, 마음껏 울어, 속이 후련해질 때까지 울어",
      "grammar": []
    },
    {
      "id": "l26",
      "tokens": [
        {
          "id": "p0",
          "plain": "Here in my arms, in my arms like"
        }
      ],
      "pronunciation": "",
      "translation": "여기 내 품에서, 내 품에 안겨 이렇게",
      "grammar": []
    },
    {
      "id": "l27",
      "tokens": [
        {
          "id": "p0",
          "plain": "Ah, ah, ah, ah"
        }
      ],
      "pronunciation": "",
      "translation": "(추임새)",
      "grammar": []
    },
    {
      "id": "l28",
      "tokens": [
        {
          "id": "p0",
          "plain": "Ah, ah, ah, ah"
        }
      ],
      "pronunciation": "",
      "translation": "(추임새)",
      "grammar": []
    },
    {
      "id": "l29",
      "tokens": [
        {
          "id": "p0",
          "plain": "God is inside, is inside us"
        }
      ],
      "pronunciation": "",
      "translation": "신은 우리 안에, 우리 안에 있어",
      "grammar": []
    },
    {
      "id": "l30",
      "tokens": [
        {
          "id": "p0",
          "plain": "This is our time, is our time, thus"
        }
      ],
      "pronunciation": "",
      "translation": "지금은 우리의 시간이야, 그러니",
      "grammar": []
    },
    {
      "id": "l31",
      "tokens": [
        {
          "id": "p0",
          "plain": "Sooner or later we better know that"
        }
      ],
      "pronunciation": "",
      "translation": "머지않아 우리는 깨달아야 해",
      "grammar": []
    },
    {
      "id": "l32",
      "tokens": [
        {
          "id": "p0",
          "plain": "Everything is gonna be alright"
        }
      ],
      "pronunciation": "",
      "translation": "모든 것이 괜찮아질 거라는 것을",
      "grammar": []
    },
    {
      "id": "l33",
      "tokens": [
        {
          "id": "p0",
          "plain": "It's alright, it's alright"
        }
      ],
      "pronunciation": "",
      "translation": "괜찮아, 괜찮아",
      "grammar": []
    },
    {
      "id": "l34",
      "tokens": [
        {
          "id": "p0",
          "plain": "It's alright"
        }
      ],
      "pronunciation": "",
      "translation": "괜찮아",
      "grammar": []
    }
  ]
};
