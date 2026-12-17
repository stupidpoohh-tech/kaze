import type { Song } from "../types";

/** User-supplied study material; keep IDs stable for saved ink. */
export const tabiji: Song = {
  "id": "lasa-11",
  "title": "旅路",
  "sections": [
    {
      "startLineId": "l01",
      "title": "1절 · 01–08"
    },
    {
      "startLineId": "l09",
      "title": "프리코러스 · 09–13"
    },
    {
      "startLineId": "l14",
      "title": "후렴 · 14–21"
    },
    {
      "startLineId": "l22",
      "title": "2절 · 22–29"
    },
    {
      "startLineId": "l30",
      "title": "프리코러스 · 30–34"
    },
    {
      "startLineId": "l35",
      "title": "마지막 후렴 · 35–43"
    }
  ],
  "lines": [
    {
      "id": "l01",
      "tokens": [
        {
          "id": "p0",
          "plain": "あの{日|ひ}のことは "
        },
        {
          "id": "w1",
          "form": "{忘|わす}れてね",
          "meaning": "～てね · ~해 줘, ~해"
        }
      ],
      "pronunciation": "아노 히노 코토와 와스레테네",
      "translation": "그날의 일은 잊어 줘",
      "grammar": [
        {
          "id": "g1",
          "target": "忘れてね",
          "title": "～てね · ~해 줘, ~해",
          "explanation": "동사 て형＋ね로 부드러운 요청. 忘れる→忘れて→忘れてね, 待ってね, 覚えてね. 忘れてね(상대에게 요청)와 忘れるね(자신의 의사)를 비교하세요.",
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
          "form": "{幼|おさな}すぎて",
          "meaning": "～すぎる · 너무 ~하다"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{知|し}らなかった",
          "meaning": "～なかった · ~하지 않았다"
        }
      ],
      "pronunciation": "오사나스기테 시라나캇타",
      "translation": "너무 어려서 알지 못했어",
      "grammar": [
        {
          "id": "g2",
          "target": "幼すぎて",
          "title": "～すぎる · 너무 ~하다",
          "explanation": "정도를 넘어섬. 幼い→幼すぎる→幼すぎて, 高すぎる, 食べすぎる. い형용사는 い를 빼고 동사는 ます형 어간에 붙입니다.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g3",
          "target": "知らなかった",
          "title": "～なかった · ~하지 않았다",
          "explanation": "동사 부정 과거. 知る→知らない→知らなかった, 分かる→分からない→分からなかった.",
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
          "form": "{恥|は}ずかしくて",
          "meaning": "～くて · ~해서, ~하고"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{消|き}えたいけど",
          "meaning": "～たいけど · ~하고 싶지만"
        }
      ],
      "pronunciation": "하즈카시쿠테 키에타이케도",
      "translation": "부끄러워서 사라지고 싶지만",
      "grammar": [
        {
          "id": "g4",
          "target": "恥ずかしくて",
          "title": "～くて · ~해서, ~하고",
          "explanation": "い형용사의 연결형. 恥ずかしい→恥ずかしくて, 暑くて, 悲しくて. 恥ずかしくて消えたい.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g5",
          "target": "消えたいけど",
          "title": "～たいけど · ~하고 싶지만",
          "explanation": "희망 たい＋역접 けど. 消える→消えたい→消えたいけど, 行きたいけど, 会いたいけど.",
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
          "plain": "もう{大丈夫|だいじょうぶ} {旅路|たびじ}は{続|つづ}く"
        }
      ],
      "pronunciation": "모오 다이죠오부 타비지와 츠즈쿠",
      "translation": "이제 괜찮아, 여정은 계속돼",
      "grammar": []
    },
    {
      "id": "l05",
      "tokens": [
        {
          "id": "p0",
          "plain": "あの{日|ひ}のことは "
        },
        {
          "id": "w1",
          "form": "{忘|わす}れるね",
          "meaning": "～てね · ~해 줘, ~해"
        }
      ],
      "pronunciation": "아노 히노 코토와 와스레루네",
      "translation": "그날의 일은 나도 잊을게",
      "grammar": [
        {
          "id": "g1",
          "target": "忘れるね",
          "title": "～てね · ~해 줘, ~해",
          "explanation": "동사 て형＋ね로 부드러운 요청. 忘れる→忘れて→忘れてね, 待ってね, 覚えてね. 忘れてね(상대에게 요청)와 忘れるね(자신의 의사)를 비교하세요.",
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
          "form": "みんなだって",
          "meaning": "～だって · ~도 역시"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{彷徨|さまよ}ってた",
          "meaning": "～ていた · ~하고 있었다"
        }
      ],
      "pronunciation": "민나닷테 사마욧테타",
      "translation": "모두 역시 헤매고 있었으니까",
      "grammar": [
        {
          "id": "g6",
          "target": "みんなだって",
          "title": "～だって · ~도 역시",
          "explanation": "해당 대상도 예외가 아님. みんなだって, 私だって, 君だって.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g7",
          "target": "彷徨ってた",
          "title": "～ていた · ~하고 있었다",
          "explanation": "과거에 지속된 행동·상태. 彷徨う→彷徨っている→彷徨っていた→彷徨ってた. 思っていた→思ってた(い 생략).",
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
          "id": "p0",
          "plain": "この{宇宙|うちゅう}が "
        },
        {
          "id": "w1",
          "form": "{教室|きょうしつ}なら",
          "meaning": "～なら · ~이라면"
        }
      ],
      "pronunciation": "코노 우츄우가 쿄오시츠나라",
      "translation": "이 우주가 교실이라면",
      "grammar": [
        {
          "id": "g8",
          "target": "教室なら",
          "title": "～なら · ~이라면",
          "explanation": "조건·가정. この宇宙が教室なら, 学生なら, 必要なら, 行くなら.",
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
          "form": "{隣同士|となりどうし}",
          "meaning": "～同士 · 같은 관계의 사람끼리"
        },
        {
          "id": "p1",
          "plain": " {学|まな}びは{続|つづ}く"
        }
      ],
      "pronunciation": "토나리도오시 마나비와 츠즈쿠",
      "translation": "서로 곁에서 배움은 계속돼",
      "grammar": [
        {
          "id": "g9",
          "target": "隣同士",
          "title": "～同士 · 같은 관계의 사람끼리",
          "explanation": "같은 관계·성격을 공유한 대상을 묶습니다. 隣同士, 友達同士, 学生同士.",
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
          "plain": "{果|は}てしない"
        },
        {
          "id": "w1",
          "form": "と{思|おも}えても",
          "meaning": "～と思える · ~라고 느껴진다 / ～ても · ~하더라도"
        }
      ],
      "pronunciation": "하테시나이토 오모에테모",
      "translation": "끝이 없다고 느껴지더라도",
      "grammar": [
        {
          "id": "g10",
          "target": "と思えても",
          "title": "～と思える · ~라고 느껴진다",
          "explanation": "思う의 가능형 思える는 자연스럽게 그렇게 느껴지는 상황에도 씁니다. 果てしないと思えても.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g11",
          "target": "と思えても",
          "title": "～ても · ~하더라도",
          "explanation": "앞 조건과 상관없이 뒤 결과 유지. 思う→思っても, 思える→思えても.",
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
          "plain": "いつか{終|お}わりがくると"
        }
      ],
      "pronunciation": "이츠카 오와리가 쿠루토",
      "translation": "언젠가는 끝이 찾아온다는 것을",
      "grammar": []
    },
    {
      "id": "l11",
      "tokens": [
        {
          "id": "w0",
          "form": "{知|し}らなかった",
          "meaning": "～なかった · ~하지 않았다"
        }
      ],
      "pronunciation": "시라나캇타",
      "translation": "알지 못했어",
      "grammar": [
        {
          "id": "g3",
          "target": "知らなかった",
          "title": "～なかった · ~하지 않았다",
          "explanation": "동사 부정 과거. 知る→知らない→知らなかった, 分かる→分からない→分からなかった.",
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
          "id": "w0",
          "form": "{昨日|きのう}までより",
          "meaning": "～より · ~보다"
        }
      ],
      "pronunciation": "키노오마데요리",
      "translation": "어제까지의 나보다",
      "grammar": [
        {
          "id": "g12",
          "target": "昨日までより",
          "title": "～より · ~보다",
          "explanation": "비교 기준. 昨日までより, 昨日より今日, 前より優しくなる.",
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
          "form": "{優|やさ}しくなれる",
          "meaning": "～くなる／～くなれる · ~해지다／~해질 수 있다"
        },
        {
          "id": "w1",
          "form": "{気|き}がした",
          "meaning": "～気がする · ~할 것 같다, 느낌이 든다"
        }
      ],
      "pronunciation": "야사시쿠 나레루 키가 시타",
      "translation": "더 다정해질 수 있을 것 같은 기분이 들었어",
      "grammar": [
        {
          "id": "g13",
          "target": "優しくなれる",
          "title": "～くなる／～くなれる · ~해지다／~해질 수 있다",
          "explanation": "い형용사 상태 변화. 優しい→優しくなる→優しくなれる, 強い→強くなる→強くなれる.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g14",
          "target": "気がした",
          "title": "～気がする · ~할 것 같다, 느낌이 든다",
          "explanation": "주관적인 감각·느낌. 優しくなれる気がする→優しくなれる気がした, うまくいく気がする, どこかで会った気がする.",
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
          "plain": "あーあ"
        }
      ],
      "pronunciation": "아아",
      "translation": "아아",
      "grammar": []
    },
    {
      "id": "l15",
      "tokens": [
        {
          "id": "p0",
          "plain": "{僕|ぼく}らはまだ{先|さき}の{長|なが}い{旅|たび}の{中|なか}で ({中|なか}で)"
        }
      ],
      "pronunciation": "보쿠라와 마다 사키노 나가이 타비노 나카데 (나카데)",
      "translation": "우리는 아직 갈 길이 먼 여행 속에서",
      "grammar": []
    },
    {
      "id": "l16",
      "tokens": [
        {
          "id": "p0",
          "plain": "{誰|だれ}かを"
        },
        {
          "id": "w1",
          "form": "{愛|あい}したり",
          "meaning": "～たり～たり · ~하기도 하고 ~하기도 하다"
        },
        {
          "id": "p2",
          "plain": " "
        },
        {
          "id": "w3",
          "form": "{忘|わす}れたり",
          "meaning": "～たり～たり · ~하기도 하고 ~하기도 하다"
        }
      ],
      "pronunciation": "다레카오 아이시타리 와스레타리",
      "translation": "누군가를 사랑하기도 하고 잊기도 하며",
      "grammar": [
        {
          "id": "g15",
          "target": "愛したり／忘れたり",
          "title": "～たり～たり · ~하기도 하고 ~하기도 하다",
          "explanation": "과거형＋り로 대표적 행동을 나열. 愛したり忘れたりする, 食べたり飲んだりする.",
          "triggers": [
            "w1",
            "w3"
          ]
        }
      ]
    },
    {
      "id": "l17",
      "tokens": [
        {
          "id": "w0",
          "form": "{色々|いろいろ}あるけど",
          "meaning": "～けど · ~하지만"
        }
      ],
      "pronunciation": "이로이로 아루케도",
      "translation": "여러 가지 일이 있겠지만",
      "grammar": [
        {
          "id": "g16",
          "target": "色々あるけど",
          "title": "～けど · ~하지만",
          "explanation": "앞뒤 대조. 色々あるけど, ものがここにはないけど, 大変だけど楽しい.",
          "triggers": [
            "w0"
          ]
        }
      ]
    },
    {
      "id": "l18",
      "tokens": [
        {
          "id": "p0",
          "plain": "あーあ"
        }
      ],
      "pronunciation": "아아",
      "translation": "아아",
      "grammar": []
    },
    {
      "id": "l19",
      "tokens": [
        {
          "id": "w0",
          "form": "いつの{間|ま}にか",
          "meaning": "いつの間にか · 어느새"
        },
        {
          "id": "w1",
          "form": "この{日|ひ}さえも",
          "meaning": "～さえも · ~마저도, ~조차도"
        },
        {
          "id": "p2",
          "plain": "{懐|なつ}かしんで"
        }
      ],
      "pronunciation": "이츠노마니카 코노 히사에모 나츠카신데",
      "translation": "어느새 오늘마저도 그리워하며",
      "grammar": [
        {
          "id": "g17",
          "target": "いつの間にか",
          "title": "いつの間にか · 어느새",
          "explanation": "인식하지 못하는 사이 일어난 변화. いつの間にか大人になった, いつの間にか眠っていた.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g18",
          "target": "この日さえも",
          "title": "～さえも · ~마저도, ~조차도",
          "explanation": "예상 밖의 대상까지 포함합니다. この日さえも, 名前さえも覚えていない, 子供さえも知っている.",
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
          "plain": "{全|すべ}てを"
        },
        {
          "id": "w1",
          "form": "{笑|わら}うだろう",
          "meaning": "～だろう · ~일 것이다, ~겠지"
        }
      ],
      "pronunciation": "스베테오 와라우다로오",
      "translation": "모든 것을 웃어넘길 수 있겠지",
      "grammar": [
        {
          "id": "g19",
          "target": "笑うだろう",
          "title": "～だろう · ~일 것이다, ~겠지",
          "explanation": "미래 추측·예상. 笑うだろう, 愛すだろう, 返すだろう. 정중한 형태는 でしょう. 愛す는 愛する의 문학적 형태로도 쓰입니다.",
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
          "plain": "{全|すべ}てを"
        },
        {
          "id": "w1",
          "form": "{愛|あい}すだろう",
          "meaning": "～だろう · ~일 것이다, ~겠지"
        }
      ],
      "pronunciation": "스베테오 아이스다로오",
      "translation": "모든 것을 사랑하게 되겠지",
      "grammar": [
        {
          "id": "g19",
          "target": "愛すだろう",
          "title": "～だろう · ~일 것이다, ~겠지",
          "explanation": "미래 추측·예상. 笑うだろう, 愛すだろう, 返すだろう. 정중한 형태는 でしょう. 愛す는 愛する의 문학적 형태로도 쓰입니다.",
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
          "form": "お{元気|げんき}ですか",
          "meaning": "お～ですか · 정중한 질문"
        }
      ],
      "pronunciation": "오겐키데스카",
      "translation": "잘 지내고 있나요?",
      "grammar": [
        {
          "id": "g20",
          "target": "お元気ですか",
          "title": "お～ですか · 정중한 질문",
          "explanation": "元気ですか→お元気ですか. それでは、의 お元気で(잘 지내세요)와 비교하세요.",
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
          "id": "p0",
          "plain": "この{町|まち}は"
        },
        {
          "id": "w1",
          "form": "{相変|あいか}わらず",
          "meaning": "～ず · ~하지 않고"
        },
        {
          "id": "p2",
          "plain": "{青春|せいしゅん}です"
        }
      ],
      "pronunciation": "코노 마치와 아이카와라즈 세이슌데스",
      "translation": "이 거리는 여전히 청춘입니다",
      "grammar": [
        {
          "id": "g21",
          "target": "相変わらず",
          "title": "～ず · ~하지 않고",
          "explanation": "変わる→変わらない→変わらず. 相変わらず는 ‘여전히, 변함없이’라는 관용 표현입니다.",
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
          "id": "w0",
          "form": "{誰|だれ}もが",
          "meaning": "誰もが · 누구나, 모든 사람이"
        },
        {
          "id": "p1",
          "plain": "みな"
        },
        {
          "id": "w2",
          "form": "{走|はし}ってます",
          "meaning": "～てます · ～ています의 축약형"
        }
      ],
      "pronunciation": "다레모가 미나 하싯테마스",
      "translation": "누구나 모두 달리고 있습니다",
      "grammar": [
        {
          "id": "g22",
          "target": "誰もが",
          "title": "誰もが · 누구나, 모든 사람이",
          "explanation": "誰もが走っている(누구나 달린다)와 誰も走っていない(아무도 달리지 않는다)를 구분합니다.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g23",
          "target": "走ってます",
          "title": "～てます · ～ています의 축약형",
          "explanation": "정중 회화에서도 い를 생략합니다. 走っている→走っています→走ってます. 求めている→求めています.",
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
          "plain": "まだ{見|み}えない{旅路|たびじ}の{先|さき}へ"
        }
      ],
      "pronunciation": "마다 미에나이 타비지노 사키에",
      "translation": "아직 보이지 않는 여정의 앞날을 향해",
      "grammar": []
    },
    {
      "id": "l26",
      "tokens": [
        {
          "id": "w0",
          "form": "お{元気|げんき}ですか",
          "meaning": "お～ですか · 정중한 질문"
        }
      ],
      "pronunciation": "오겐키데스카",
      "translation": "잘 지내고 있나요?",
      "grammar": [
        {
          "id": "g20",
          "target": "お元気ですか",
          "title": "お～ですか · 정중한 질문",
          "explanation": "元気ですか→お元気ですか. それでは、의 お元気で(잘 지내세요)와 비교하세요.",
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
          "id": "p0",
          "plain": "{僕|ぼく}たちは"
        },
        {
          "id": "w1",
          "form": "いつになれど",
          "meaning": "～ど · ~하지만, ~하더라도"
        },
        {
          "id": "p2",
          "plain": "{少年|しょうねん}です"
        }
      ],
      "pronunciation": "보쿠타치와 이츠니 나레도 쇼오넨데스",
      "translation": "우리는 언제가 되어도 소년입니다",
      "grammar": [
        {
          "id": "g24",
          "target": "いつになれど",
          "title": "～ど · ~하지만, ~하더라도",
          "explanation": "고전적·문어적 표현. いつになれど＝いつになっても. 癒えねど, 切れど와 유사한 역접 표현.",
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
          "plain": "{心|こころ}の{奥底|おくそこ}ではいつも"
        }
      ],
      "pronunciation": "코코로노 오쿠소코데와 이츠모",
      "translation": "마음 깊은 곳에서는 언제나",
      "grammar": []
    },
    {
      "id": "l29",
      "tokens": [
        {
          "id": "p0",
          "plain": "{永遠|えいえん}を"
        },
        {
          "id": "w1",
          "form": "{求|もと}めています",
          "meaning": "～てます · ～ています의 축약형"
        }
      ],
      "pronunciation": "에이엔오 모토메테이마스",
      "translation": "영원을 갈망하고 있습니다",
      "grammar": [
        {
          "id": "g23",
          "target": "求めています",
          "title": "～てます · ～ています의 축약형",
          "explanation": "정중 회화에서도 い를 생략합니다. 走っている→走っています→走ってます. 求めている→求めています.",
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
          "plain": "{果|は}てしない"
        },
        {
          "id": "w1",
          "form": "と{思|おも}ってた",
          "meaning": "～ていた · ~하고 있었다"
        }
      ],
      "pronunciation": "하테시나이토 오못테타",
      "translation": "끝이 없다고 생각했던",
      "grammar": [
        {
          "id": "g7",
          "target": "と思ってた",
          "title": "～ていた · ~하고 있었다",
          "explanation": "과거에 지속된 행동·상태. 彷徨う→彷徨っている→彷徨っていた→彷徨ってた. 思っていた→思ってた(い 생략).",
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
          "form": "ものがここには{無|な}いけど",
          "meaning": "～けど · ~하지만"
        }
      ],
      "pronunciation": "모노가 코코니와 나이케도",
      "translation": "것들이 이제 이곳에는 없지만",
      "grammar": [
        {
          "id": "g16",
          "target": "ものがここには無いけど",
          "title": "～けど · ~하지만",
          "explanation": "앞뒤 대조. 色々あるけど, ものがここにはないけど, 大変だけど楽しい.",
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
          "form": "{目|め}にしてきた",
          "meaning": "～てきた · 지금까지 ~해 왔다"
        }
      ],
      "pronunciation": "메니 시테키타",
      "translation": "지금까지 눈으로 보아 온",
      "grammar": [
        {
          "id": "g25",
          "target": "目にしてきた",
          "title": "～てきた · 지금까지 ~해 왔다",
          "explanation": "과거부터 현재까지의 경험·행동. 目にする→目にしてきた, 触れる→触れてきた, 生きてきた, 学んできた.",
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
          "form": "{手|て}に{触|ふ}れてきた",
          "meaning": "～てきた · 지금까지 ~해 왔다"
        }
      ],
      "pronunciation": "테니 후레테키타",
      "translation": "손에 닿아 온",
      "grammar": [
        {
          "id": "g25",
          "target": "手に触れてきた",
          "title": "～てきた · 지금까지 ~해 왔다",
          "explanation": "과거부터 현재까지의 경험·행동. 目にする→目にしてきた, 触れる→触れてきた, 生きてきた, 学んできた.",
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
          "form": "{全|すべ}てに{意味|いみ}はある",
          "meaning": "～に～がある · ~에 ~이 있다"
        },
        {
          "id": "p1",
          "plain": "から"
        }
      ],
      "pronunciation": "스베테니 이미와 아루카라",
      "translation": "그 모든 것에는 의미가 있으니까",
      "grammar": [
        {
          "id": "g26",
          "target": "全てに意味はある",
          "title": "～に～がある · ~에 ~이 있다",
          "explanation": "존재 표현. ここに意味がある, 全てに意味がある. 가사에서는 意味はある로 의미가 존재함을 강조합니다.",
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
          "id": "p0",
          "plain": "あーあ"
        }
      ],
      "pronunciation": "아아",
      "translation": "아아",
      "grammar": []
    },
    {
      "id": "l36",
      "tokens": [
        {
          "id": "p0",
          "plain": "{僕|ぼく}らはまだ{先|さき}の{長|なが}い{旅|たび}の{中|なか}で ({中|なか}で)"
        }
      ],
      "pronunciation": "보쿠라와 마다 사키노 나가이 타비노 나카데 (나카데)",
      "translation": "우리는 아직 갈 길이 먼 여행 속에서",
      "grammar": []
    },
    {
      "id": "l37",
      "tokens": [
        {
          "id": "p0",
          "plain": "{何|なに}かを"
        },
        {
          "id": "w1",
          "form": "{愛|あい}したり",
          "meaning": "～たり～たり · ~하기도 하고 ~하기도 하다"
        },
        {
          "id": "p2",
          "plain": " "
        },
        {
          "id": "w3",
          "form": "{忘|わす}れたり",
          "meaning": "～たり～たり · ~하기도 하고 ~하기도 하다"
        }
      ],
      "pronunciation": "나니카오 아이시타리 와스레타리",
      "translation": "무언가를 사랑하기도 하고 잊기도 하며",
      "grammar": [
        {
          "id": "g15",
          "target": "愛したり／忘れたり",
          "title": "～たり～たり · ~하기도 하고 ~하기도 하다",
          "explanation": "과거형＋り로 대표적 행동을 나열. 愛したり忘れたりする, 食べたり飲んだりする.",
          "triggers": [
            "w1",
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
          "form": "{色々|いろいろ}あるけど",
          "meaning": "～けど · ~하지만"
        }
      ],
      "pronunciation": "이로이로 아루케도",
      "translation": "여러 가지 일이 있겠지만",
      "grammar": [
        {
          "id": "g16",
          "target": "色々あるけど",
          "title": "～けど · ~하지만",
          "explanation": "앞뒤 대조. 色々あるけど, ものがここにはないけど, 大変だけど楽しい.",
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
          "id": "p0",
          "plain": "あーあ"
        }
      ],
      "pronunciation": "아아",
      "translation": "아아",
      "grammar": []
    },
    {
      "id": "l40",
      "tokens": [
        {
          "id": "p0",
          "plain": "これからまた{色|いろ}んな{愛|あい}を{受|う}けとって (とって)"
        }
      ],
      "pronunciation": "코레카라 마타 이론나 아이오 우케톳테 (톳테)",
      "translation": "앞으로 다시 여러 가지 사랑을 받아",
      "grammar": []
    },
    {
      "id": "l41",
      "tokens": [
        {
          "id": "p0",
          "plain": "あなたに"
        },
        {
          "id": "w1",
          "form": "{返|かえ}すだろう",
          "meaning": "～だろう · ~일 것이다, ~겠지"
        }
      ],
      "pronunciation": "아나타니 카에스다로오",
      "translation": "당신에게 돌려주게 되겠지",
      "grammar": [
        {
          "id": "g19",
          "target": "返すだろう",
          "title": "～だろう · ~일 것이다, ~겠지",
          "explanation": "미래 추측·예상. 笑うだろう, 愛すだろう, 返すだろう. 정중한 형태는 でしょう. 愛す는 愛する의 문학적 형태로도 쓰입니다.",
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
          "form": "{永遠|えいえん}なる{光|ひかり}",
          "meaning": "～なる + 명사 · ~한 명사"
        },
        {
          "id": "p1",
          "plain": "のなか"
        }
      ],
      "pronunciation": "에이엔나루 히카리노 나카",
      "translation": "영원한 빛 속에서",
      "grammar": [
        {
          "id": "g27",
          "target": "永遠なる光",
          "title": "～なる + 명사 · ~한 명사",
          "explanation": "고전적인 문어체 수식. 永遠なる光, 聖なる夜, 偉大なる人. 일상 회화에서는 永遠の光처럼 の가 일반적입니다.",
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
          "plain": "{全|すべ}てを"
        },
        {
          "id": "w1",
          "form": "{愛|あい}すだろう",
          "meaning": "～だろう · ~일 것이다, ~겠지"
        }
      ],
      "pronunciation": "스베테오 아이스다로오",
      "translation": "모든 것을 사랑하게 되겠지",
      "grammar": [
        {
          "id": "g19",
          "target": "愛すだろう",
          "title": "～だろう · ~일 것이다, ~겠지",
          "explanation": "미래 추측·예상. 笑うだろう, 愛すだろう, 返すだろう. 정중한 형태는 でしょう. 愛す는 愛する의 문학적 형태로도 쓰입니다.",
          "triggers": [
            "w1"
          ]
        }
      ]
    }
  ]
};
