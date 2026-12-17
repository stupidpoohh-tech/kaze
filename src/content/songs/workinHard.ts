import type { Song } from "../types";

/** User-supplied study material; keep IDs stable for saved ink. */
export const workinHard: Song = {
  "id": "pre-prema-03",
  "title": "Workin' Hard",
  "sections": [
    {
      "startLineId": "l01",
      "title": "1절"
    },
    {
      "startLineId": "l05",
      "title": "프리코러스"
    },
    {
      "startLineId": "l10",
      "title": "후렴"
    },
    {
      "startLineId": "l17",
      "title": "브리지"
    },
    {
      "startLineId": "l25",
      "title": "프리코러스·후렴"
    },
    {
      "startLineId": "l37",
      "title": "마지막 후렴"
    },
    {
      "startLineId": "l45",
      "title": "마지막 후렴 반복"
    }
  ],
  "lines": [
    {
      "id": "l01",
      "tokens": [
        {
          "id": "w0",
          "form": "{掻|か}っ{攫|さら}った",
          "meaning": "～た · 과거형"
        },
        {
          "id": "p1",
          "plain": " {圧巻|あっかん}でらした あらら {世|よ}は{実|じつ}に{易|やさ}し"
        }
      ],
      "pronunciation": "캇사랏타 앗칸데라시타 아라라 요와 지츠니 야사시",
      "translation": "모두 휩쓸어 버렸네, 정말 압도적이었어, 어머나, 세상이 참 쉽구나",
      "grammar": [
        {
          "id": "g1",
          "target": "掻っ攫った",
          "title": "～た · 과거형",
          "explanation": "掻っ攫う→掻っ攫った, 信じる→信じた, やる→やった. 완료된 행동.",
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
          "form": "{信|しん}じ{切|き}った",
          "meaning": "～切る · 완전히, 끝까지 ~하다"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "{安心|あんしん}し{切|き}った",
          "meaning": "～切る · 완전히, 끝까지 ~하다"
        },
        {
          "id": "p3",
          "plain": " あたた "
        },
        {
          "id": "w4",
          "form": "{深|ふか}き",
          "meaning": "～き · 문어적 명사 수식형"
        },
        {
          "id": "p5",
          "plain": "{喜|よろこ}び"
        }
      ],
      "pronunciation": "신지킷타 안신시킷타 아타타 후카키 요로코비",
      "translation": "완전히 믿었고, 완전히 안심했어, 아이고, 깊은 기쁨이여",
      "grammar": [
        {
          "id": "g2",
          "target": "信じ切った／安心し切った",
          "title": "～切る · 완전히, 끝까지 ~하다",
          "explanation": "ます형 어간＋切る. 信じ切る, 安心し切る, やり切る.",
          "triggers": [
            "w0",
            "w2"
          ]
        },
        {
          "id": "g3",
          "target": "深き",
          "title": "～き · 문어적 명사 수식형",
          "explanation": "深い喜び→深き喜び. 美しい世界→美しき世界. 고전적·장엄한 느낌.",
          "triggers": [
            "w4"
          ]
        }
      ]
    },
    {
      "id": "l03",
      "tokens": [
        {
          "id": "w0",
          "form": "{戦|たたか}うは",
          "meaning": "동사＋は · ~은, ~는"
        },
        {
          "id": "p1",
          "plain": " "
        },
        {
          "id": "w2",
          "form": "なぎ{倒|たお}すは",
          "meaning": "동사＋は · ~은, ~는"
        },
        {
          "id": "p3",
          "plain": " か{弱|よわ}い"
        },
        {
          "id": "w4",
          "form": "{己自身|おのれじしん}さ",
          "meaning": "～さ · 문장 끝의 강조"
        }
      ],
      "pronunciation": "타타카우와 나기타오스와 카요와이 오노레 지신사",
      "translation": "싸워야 할 상대도, 쓰러뜨려야 할 상대도 연약한 자기 자신이야",
      "grammar": [
        {
          "id": "g4",
          "target": "戦うは／なぎ倒すは",
          "title": "동사＋は · ~은, ~는",
          "explanation": "戦うは己自身=戦う相手は己自身だ. 문어적으로 상대 등의 명사가 생략된 구조.",
          "triggers": [
            "w0",
            "w2"
          ]
        },
        {
          "id": "g5",
          "target": "己自身さ",
          "title": "～さ · 문장 끝의 강조",
          "explanation": "己自身さ, 綺麗に散るのさ. 판단이나 생각을 강조.",
          "triggers": [
            "w4"
          ]
        }
      ]
    },
    {
      "id": "l04",
      "tokens": [
        {
          "id": "w0",
          "form": "やり{切|き}って",
          "meaning": "～切る · 완전히, 끝까지 ~하다 / ～て · ~하고, ~해서"
        },
        {
          "id": "w1",
          "form": "{胸|むね}はって",
          "meaning": "～て · ~하고, ~해서"
        },
        {
          "id": "p2",
          "plain": " "
        },
        {
          "id": "w3",
          "form": "{綺麗|きれい}に",
          "meaning": "な형용사＋に · ~하게"
        },
        {
          "id": "w4",
          "form": "{散|ち}るのさ",
          "meaning": "～さ · 문장 끝의 강조"
        },
        {
          "id": "p5",
          "plain": "～ ah"
        }
      ],
      "pronunciation": "야리킷테 무네 핫테 키레이니 치루노사",
      "translation": "끝까지 해내고 가슴을 편 채 아름답게 흩어지는 거야",
      "grammar": [
        {
          "id": "g2",
          "target": "やり切って",
          "title": "～切る · 완전히, 끝까지 ~하다",
          "explanation": "ます형 어간＋切る. 信じ切る, 安心し切る, やり切る.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g6",
          "target": "やり切って／胸はって",
          "title": "～て · ~하고, ~해서",
          "explanation": "행동 연결. やり切って, 胸を張って. 가사에서 を 생략.",
          "triggers": [
            "w0",
            "w1"
          ]
        },
        {
          "id": "g7",
          "target": "綺麗に",
          "title": "な형용사＋に · ~하게",
          "explanation": "綺麗に散る, 自由に踊る. 동작의 방식.",
          "triggers": [
            "w3"
          ]
        },
        {
          "id": "g5",
          "target": "散るのさ",
          "title": "～さ · 문장 끝의 강조",
          "explanation": "己自身さ, 綺麗に散るのさ. 판단이나 생각을 강조.",
          "triggers": [
            "w4"
          ]
        }
      ]
    },
    {
      "id": "l05",
      "tokens": [
        {
          "id": "p0",
          "plain": "みんなほんまよーやるわ めっちゃ"
        },
        {
          "id": "w1",
          "form": "がんばっとる",
          "meaning": "～とる · ～ている의 방언형"
        },
        {
          "id": "p2",
          "plain": "わ"
        }
      ],
      "pronunciation": "민나 혼마 요오 야루와 멧챠 간밧토루와",
      "translation": "다들 정말 잘 해내고 있네, 정말 열심히 노력하고 있네",
      "grammar": [
        {
          "id": "g8",
          "target": "がんばっとる",
          "title": "～とる · ～ている의 방언형",
          "explanation": "がんばっている→がんばっとる. 진행이나 지속.",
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
          "form": "わしかて",
          "meaning": "～かて · ~도 역시"
        },
        {
          "id": "w1",
          "form": "{負|ま}けんよーにな",
          "meaning": "～ように · ~하도록 / ～ん · ～ない의 방언형"
        },
        {
          "id": "p2",
          "plain": " ひそかに"
        },
        {
          "id": "w3",
          "form": "{何|なに}かと",
          "meaning": "何かと · 여러모로"
        },
        {
          "id": "p4",
          "plain": "{努|つと}めるわ"
        }
      ],
      "pronunciation": "와시카테 마켄 요오니나 히소카니 나니카토 츠토메루와",
      "translation": "나도 뒤지지 않으려고 조용히 여러모로 노력하고 있어",
      "grammar": [
        {
          "id": "g9",
          "target": "わしかて",
          "title": "～かて · ~도 역시",
          "explanation": "わしかて=私だって. 君かて=君だって.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g10",
          "target": "負けんよーにな",
          "title": "～ように · ~하도록",
          "explanation": "負けないように→負けんよーに. 忘れないように, 遅れないように.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g11",
          "target": "負けんよーにな",
          "title": "～ん · ～ない의 방언형",
          "explanation": "負けない→負けん, 出来ない→出来ん, 分からない→分からん.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g12",
          "target": "何かと",
          "title": "何かと · 여러모로",
          "explanation": "何かと努める, 何かと忙しい, 何かと大変だ.",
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
          "id": "p0",
          "plain": "なんも"
        },
        {
          "id": "w1",
          "form": "{無|な}くたっていいや",
          "meaning": "～たって · ~해도 / ～ていい · ~해도 된다"
        },
        {
          "id": "p2",
          "plain": " "
        },
        {
          "id": "w3",
          "form": "{結果|けっか}なんぞ",
          "meaning": "～なんぞ · ~따위"
        },
        {
          "id": "p4",
          "plain": "かったりーわ"
        }
      ],
      "pronunciation": "난모 나쿠탓테 이이야 켓카난조 캇타리이와",
      "translation": "아무것도 얻지 못해도 괜찮아, 결과 따위는 귀찮아",
      "grammar": [
        {
          "id": "g13",
          "target": "無くたっていいや",
          "title": "～たって · ~해도",
          "explanation": "無くても→無くたって. 行ったっていい, 泣いたっていい.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g15",
          "target": "無くたっていいや",
          "title": "～ていい · ~해도 된다",
          "explanation": "허용. 食べてもいい, 無くてもいい, 無くたっていい. いいや는 혼잣말처럼 판단.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g14",
          "target": "結果なんぞ",
          "title": "～なんぞ · ~따위",
          "explanation": "なんて, など와 비슷하나 거칠거나 옛스러운 표현.",
          "triggers": [
            "w3"
          ]
        }
      ]
    },
    {
      "id": "l08",
      "tokens": [
        {
          "id": "p0",
          "plain": "Better sit back, take a deep breath"
        }
      ],
      "pronunciation": "",
      "translation": "잠시 편히 앉아 깊은숨을 쉬어 봐",
      "grammar": []
    },
    {
      "id": "l09",
      "tokens": [
        {
          "id": "p0",
          "plain": "And you'll know-know-know, know-know-know, know-know-know-know"
        }
      ],
      "pronunciation": "",
      "translation": "그러면 알게 될 거야",
      "grammar": []
    },
    {
      "id": "l10",
      "tokens": [
        {
          "id": "p0",
          "plain": "You've been workin' hard, workin' hard"
        }
      ],
      "pronunciation": "",
      "translation": "너는 지금까지 열심히 노력해 왔어",
      "grammar": []
    },
    {
      "id": "l11",
      "tokens": [
        {
          "id": "p0",
          "plain": "Maybe you don't understand"
        }
      ],
      "pronunciation": "",
      "translation": "어쩌면 너 자신은 알지 못할지도 몰라",
      "grammar": []
    },
    {
      "id": "l12",
      "tokens": [
        {
          "id": "p0",
          "plain": "But I know that you're workin' hard, workin' hard"
        }
      ],
      "pronunciation": "",
      "translation": "하지만 나는 네가 열심히 노력하고 있다는 것을 알아",
      "grammar": []
    },
    {
      "id": "l13",
      "tokens": [
        {
          "id": "p0",
          "plain": "Wish I could give you a hand"
        }
      ],
      "pronunciation": "",
      "translation": "내가 너를 도와줄 수 있으면 좋겠어",
      "grammar": []
    },
    {
      "id": "l14",
      "tokens": [
        {
          "id": "p0",
          "plain": "Baby, you've been workin' hard, workin' hard"
        }
      ],
      "pronunciation": "",
      "translation": "너는 정말 열심히 노력해 왔어",
      "grammar": []
    },
    {
      "id": "l15",
      "tokens": [
        {
          "id": "p0",
          "plain": "Trust the process and be brave, you've been workin' hard"
        }
      ],
      "pronunciation": "",
      "translation": "그 과정을 믿고 용기를 내, 너는 열심히 노력해 왔어",
      "grammar": []
    },
    {
      "id": "l16",
      "tokens": [
        {
          "id": "p0",
          "plain": "God, you've been workin' hard"
        }
      ],
      "pronunciation": "",
      "translation": "세상에, 너는 정말 열심히 노력해 왔구나",
      "grammar": []
    },
    {
      "id": "l17",
      "tokens": [
        {
          "id": "p0",
          "plain": "Let's sit back, time to relax"
        }
      ],
      "pronunciation": "",
      "translation": "잠시 편히 앉자, 이제 긴장을 풀 시간이야",
      "grammar": []
    },
    {
      "id": "l18",
      "tokens": [
        {
          "id": "w0",
          "form": "{鼓動|こどう}に{任|まか}せて",
          "meaning": "～に任せる · ~에 맡기다"
        },
        {
          "id": "w1",
          "form": "{自由|じゆう}に",
          "meaning": "な형용사＋に · ~하게"
        },
        {
          "id": "p2",
          "plain": "{踊|おど}って"
        }
      ],
      "pronunciation": "코도오니 마카세테 지유우니 오돗테",
      "translation": "심장 박동에 몸을 맡기고 자유롭게 춤춰",
      "grammar": [
        {
          "id": "g16",
          "target": "鼓動に任せて",
          "title": "～に任せる · ~에 맡기다",
          "explanation": "鼓動に任せる, 流れに身を任せる.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g7",
          "target": "自由に",
          "title": "な형용사＋に · ~하게",
          "explanation": "綺麗に散る, 自由に踊る. 동작의 방식.",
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
          "plain": "Bow down, show them respect"
        }
      ],
      "pronunciation": "",
      "translation": "고개를 숙여 그들에게 존중을 표해",
      "grammar": []
    },
    {
      "id": "l20",
      "tokens": [
        {
          "id": "w0",
          "form": "{敵|てき}も{味方|みかた}も",
          "meaning": "～も～も · ~도 ~도"
        },
        {
          "id": "w1",
          "form": "ここには",
          "meaning": "ここには · 이곳에는"
        },
        {
          "id": "w2",
          "form": "ねえから",
          "meaning": "～ねえ · ～ない의 거친 회화형 / ～から · ~하니까"
        }
      ],
      "pronunciation": "테키모 미카타모 코코니와 네에카라",
      "translation": "여기에는 적도 아군도 없으니까",
      "grammar": [
        {
          "id": "g17",
          "target": "敵も味方も",
          "title": "～も～も · ~도 ~도",
          "explanation": "여러 대상을 포함. 敵も味方も, 涙も笑顔も. 부정과도 결합.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g18",
          "target": "ここには",
          "title": "ここには · 이곳에는",
          "explanation": "장소 に＋대비·주제 は. ここにある→ここにはある.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g19",
          "target": "ねえから",
          "title": "～ねえ · ～ない의 거친 회화형",
          "explanation": "無い→ねえ, 仕方ない→仕方ねえ.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g20",
          "target": "ねえから",
          "title": "～から · ~하니까",
          "explanation": "이유. 敵も味方もほんまはねえから. 앞 소절의 이유를 설명.",
          "triggers": [
            "w2"
          ]
        }
      ]
    },
    {
      "id": "l21",
      "tokens": [
        {
          "id": "p0",
          "plain": "Sit back, time to relax"
        }
      ],
      "pronunciation": "",
      "translation": "편히 앉아, 긴장을 풀 시간이야",
      "grammar": []
    },
    {
      "id": "l22",
      "tokens": [
        {
          "id": "w0",
          "form": "{鼓動|こどう}に{任|まか}せて",
          "meaning": "～に任せる · ~에 맡기다"
        },
        {
          "id": "w1",
          "form": "{自由|じゆう}に",
          "meaning": "な형용사＋に · ~하게"
        },
        {
          "id": "p2",
          "plain": "{踊|おど}って"
        }
      ],
      "pronunciation": "코도오니 마카세테 지유우니 오돗테",
      "translation": "심장 박동에 몸을 맡기고 자유롭게 춤춰",
      "grammar": [
        {
          "id": "g16",
          "target": "鼓動に任せて",
          "title": "～に任せる · ~에 맡기다",
          "explanation": "鼓動に任せる, 流れに身を任せる.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g7",
          "target": "自由に",
          "title": "な형용사＋に · ~하게",
          "explanation": "綺麗に散る, 自由に踊る. 동작의 방식.",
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
          "plain": "Bow down, show them respect"
        }
      ],
      "pronunciation": "",
      "translation": "고개를 숙여 그들에게 존중을 표해",
      "grammar": []
    },
    {
      "id": "l24",
      "tokens": [
        {
          "id": "w0",
          "form": "{敵|てき}も{味方|みかた}も",
          "meaning": "～も～も · ~도 ~도"
        },
        {
          "id": "p1",
          "plain": "ほんまは"
        },
        {
          "id": "w2",
          "form": "ねえから",
          "meaning": "～ねえ · ～ない의 거친 회화형 / ～から · ~하니까"
        }
      ],
      "pronunciation": "테키모 미카타모 혼마와 네에카라",
      "translation": "사실 적도 아군도 없으니까",
      "grammar": [
        {
          "id": "g17",
          "target": "敵も味方も",
          "title": "～も～も · ~도 ~도",
          "explanation": "여러 대상을 포함. 敵も味方も, 涙も笑顔も. 부정과도 결합.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g19",
          "target": "ねえから",
          "title": "～ねえ · ～ない의 거친 회화형",
          "explanation": "無い→ねえ, 仕方ない→仕方ねえ.",
          "triggers": [
            "w2"
          ]
        },
        {
          "id": "g20",
          "target": "ねえから",
          "title": "～から · ~하니까",
          "explanation": "이유. 敵も味方もほんまはねえから. 앞 소절의 이유를 설명.",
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
          "plain": "みんなほんまよーやるわ めっちゃ"
        },
        {
          "id": "w1",
          "form": "がんばっとる",
          "meaning": "～とる · ～ている의 방언형"
        },
        {
          "id": "p2",
          "plain": "わ"
        }
      ],
      "pronunciation": "민나 혼마 요오 야루와 멧챠 간밧토루와",
      "translation": "다들 정말 잘 해내고 있네, 정말 열심히 노력하고 있네",
      "grammar": [
        {
          "id": "g8",
          "target": "がんばっとる",
          "title": "～とる · ～ている의 방언형",
          "explanation": "がんばっている→がんばっとる. 진행이나 지속.",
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
          "form": "わしかて",
          "meaning": "～かて · ~도 역시"
        },
        {
          "id": "w1",
          "form": "{負|ま}けんよーにな",
          "meaning": "～ように · ~하도록 / ～ん · ～ない의 방언형"
        },
        {
          "id": "p2",
          "plain": " ひそかに"
        },
        {
          "id": "w3",
          "form": "{何|なに}かと",
          "meaning": "何かと · 여러모로"
        },
        {
          "id": "p4",
          "plain": "{努|つと}めるわ"
        }
      ],
      "pronunciation": "와시카테 마켄 요오니나 히소카니 나니카토 츠토메루와",
      "translation": "나도 뒤지지 않으려고 조용히 여러모로 노력하고 있어",
      "grammar": [
        {
          "id": "g9",
          "target": "わしかて",
          "title": "～かて · ~도 역시",
          "explanation": "わしかて=私だって. 君かて=君だって.",
          "triggers": [
            "w0"
          ]
        },
        {
          "id": "g10",
          "target": "負けんよーにな",
          "title": "～ように · ~하도록",
          "explanation": "負けないように→負けんよーに. 忘れないように, 遅れないように.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g11",
          "target": "負けんよーにな",
          "title": "～ん · ～ない의 방언형",
          "explanation": "負けない→負けん, 出来ない→出来ん, 分からない→分からん.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g12",
          "target": "何かと",
          "title": "何かと · 여러모로",
          "explanation": "何かと努める, 何かと忙しい, 何かと大変だ.",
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
          "id": "p0",
          "plain": "なんも"
        },
        {
          "id": "w1",
          "form": "{無|な}くたっていいや",
          "meaning": "～たって · ~해도 / ～ていい · ~해도 된다"
        },
        {
          "id": "p2",
          "plain": " "
        },
        {
          "id": "w3",
          "form": "{結果|けっか}なんぞ",
          "meaning": "～なんぞ · ~따위"
        },
        {
          "id": "p4",
          "plain": "かったりーわ"
        }
      ],
      "pronunciation": "난모 나쿠탓테 이이야 켓카난조 캇타리이와",
      "translation": "아무것도 얻지 못해도 괜찮아, 결과 따위는 귀찮아",
      "grammar": [
        {
          "id": "g13",
          "target": "無くたっていいや",
          "title": "～たって · ~해도",
          "explanation": "無くても→無くたって. 行ったっていい, 泣いたっていい.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g15",
          "target": "無くたっていいや",
          "title": "～ていい · ~해도 된다",
          "explanation": "허용. 食べてもいい, 無くてもいい, 無くたっていい. いいや는 혼잣말처럼 판단.",
          "triggers": [
            "w1"
          ]
        },
        {
          "id": "g14",
          "target": "結果なんぞ",
          "title": "～なんぞ · ~따위",
          "explanation": "なんて, など와 비슷하나 거칠거나 옛스러운 표현.",
          "triggers": [
            "w3"
          ]
        }
      ]
    },
    {
      "id": "l28",
      "tokens": [
        {
          "id": "p0",
          "plain": "Better sit back, take a deep breath"
        }
      ],
      "pronunciation": "",
      "translation": "잠시 편히 앉아 깊은숨을 쉬어 봐",
      "grammar": []
    },
    {
      "id": "l29",
      "tokens": [
        {
          "id": "p0",
          "plain": "And you'll know-know-know, know-know-know, know-know-know-know"
        }
      ],
      "pronunciation": "",
      "translation": "그러면 알게 될 거야",
      "grammar": []
    },
    {
      "id": "l30",
      "tokens": [
        {
          "id": "p0",
          "plain": "You've been workin' hard, workin' hard"
        }
      ],
      "pronunciation": "",
      "translation": "너는 지금까지 열심히 노력해 왔어",
      "grammar": []
    },
    {
      "id": "l31",
      "tokens": [
        {
          "id": "p0",
          "plain": "Maybe you don't understand"
        }
      ],
      "pronunciation": "",
      "translation": "어쩌면 너 자신은 알지 못할지도 몰라",
      "grammar": []
    },
    {
      "id": "l32",
      "tokens": [
        {
          "id": "p0",
          "plain": "But I know that you're workin' hard, workin' hard"
        }
      ],
      "pronunciation": "",
      "translation": "하지만 나는 네가 열심히 노력하고 있다는 것을 알아",
      "grammar": []
    },
    {
      "id": "l33",
      "tokens": [
        {
          "id": "p0",
          "plain": "Wish I could give you a hand"
        }
      ],
      "pronunciation": "",
      "translation": "내가 너를 도와줄 수 있으면 좋겠어",
      "grammar": []
    },
    {
      "id": "l34",
      "tokens": [
        {
          "id": "p0",
          "plain": "Baby, you've been workin' hard, workin' hard"
        }
      ],
      "pronunciation": "",
      "translation": "너는 정말 열심히 노력해 왔어",
      "grammar": []
    },
    {
      "id": "l35",
      "tokens": [
        {
          "id": "p0",
          "plain": "Trust the process and be brave, you've been workin' hard"
        }
      ],
      "pronunciation": "",
      "translation": "그 과정을 믿고 용기를 내, 너는 열심히 노력해 왔어",
      "grammar": []
    },
    {
      "id": "l36",
      "tokens": [
        {
          "id": "p0",
          "plain": "God, you've been workin' hard"
        }
      ],
      "pronunciation": "",
      "translation": "세상에, 너는 정말 열심히 노력해 왔구나",
      "grammar": []
    },
    {
      "id": "l37",
      "tokens": [
        {
          "id": "p0",
          "plain": "All we gonna do is to make you happy"
        }
      ],
      "pronunciation": "",
      "translation": "우리가 할 일은 너를 행복하게 만드는 것",
      "grammar": []
    },
    {
      "id": "l38",
      "tokens": [
        {
          "id": "p0",
          "plain": "All we gonna do is to make you lucky"
        }
      ],
      "pronunciation": "",
      "translation": "우리가 할 일은 네게 행운을 가져다주는 것",
      "grammar": []
    },
    {
      "id": "l39",
      "tokens": [
        {
          "id": "p0",
          "plain": "All we gonna do is, all we gonna do is"
        }
      ],
      "pronunciation": "",
      "translation": "우리가 할 일은, 우리가 할 일은",
      "grammar": []
    },
    {
      "id": "l40",
      "tokens": [
        {
          "id": "p0",
          "plain": "To make you, make you feel alive"
        }
      ],
      "pronunciation": "",
      "translation": "네가 살아 있음을 느끼게 해 주는 것",
      "grammar": []
    },
    {
      "id": "l41",
      "tokens": [
        {
          "id": "p0",
          "plain": "What we gonna do is to make you feel good"
        }
      ],
      "pronunciation": "",
      "translation": "우리가 할 일은 네 기분을 좋게 해 주는 것",
      "grammar": []
    },
    {
      "id": "l42",
      "tokens": [
        {
          "id": "p0",
          "plain": "What we gonna do is to make you feel, ah"
        }
      ],
      "pronunciation": "",
      "translation": "우리가 할 일은 네가 느끼게 해 주는 것",
      "grammar": []
    },
    {
      "id": "l43",
      "tokens": [
        {
          "id": "p0",
          "plain": "It's all about others, it's all about brothers"
        }
      ],
      "pronunciation": "",
      "translation": "결국 다른 사람들을 위한 것, 우리 형제들을 위한 것이야",
      "grammar": []
    },
    {
      "id": "l44",
      "tokens": [
        {
          "id": "p0",
          "plain": "Together, we can touch the sky"
        }
      ],
      "pronunciation": "",
      "translation": "함께라면 우리는 하늘에 닿을 수 있어",
      "grammar": []
    },
    {
      "id": "l45",
      "tokens": [
        {
          "id": "p0",
          "plain": "All we gonna do is to make you happy"
        }
      ],
      "pronunciation": "",
      "translation": "우리가 할 일은 너를 행복하게 만드는 것",
      "grammar": []
    },
    {
      "id": "l46",
      "tokens": [
        {
          "id": "p0",
          "plain": "All we gonna do is to make you lucky"
        }
      ],
      "pronunciation": "",
      "translation": "우리가 할 일은 네게 행운을 가져다주는 것",
      "grammar": []
    },
    {
      "id": "l47",
      "tokens": [
        {
          "id": "p0",
          "plain": "All we gonna do is, all we gonna do is"
        }
      ],
      "pronunciation": "",
      "translation": "우리가 할 일은, 우리가 할 일은",
      "grammar": []
    },
    {
      "id": "l48",
      "tokens": [
        {
          "id": "p0",
          "plain": "To make you, make you feel alive"
        }
      ],
      "pronunciation": "",
      "translation": "네가 살아 있음을 느끼게 해 주는 것",
      "grammar": []
    },
    {
      "id": "l49",
      "tokens": [
        {
          "id": "p0",
          "plain": "What we gonna do is to make you feel good"
        }
      ],
      "pronunciation": "",
      "translation": "우리가 할 일은 네 기분을 좋게 해 주는 것",
      "grammar": []
    },
    {
      "id": "l50",
      "tokens": [
        {
          "id": "p0",
          "plain": "What we gonna do is to make you feel, ah"
        }
      ],
      "pronunciation": "",
      "translation": "우리가 할 일은 네가 느끼게 해 주는 것",
      "grammar": []
    },
    {
      "id": "l51",
      "tokens": [
        {
          "id": "p0",
          "plain": "It's all about others, it's all about brothers"
        }
      ],
      "pronunciation": "",
      "translation": "결국 다른 사람들을 위한 것, 우리 형제들을 위한 것이야",
      "grammar": []
    },
    {
      "id": "l52",
      "tokens": [
        {
          "id": "p0",
          "plain": "Together, we can touch the sky"
        }
      ],
      "pronunciation": "",
      "translation": "함께라면 우리는 하늘에 닿을 수 있어",
      "grammar": []
    }
  ]
};
