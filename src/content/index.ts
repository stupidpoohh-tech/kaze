import type { Album, Song } from "./types";
import { matsuri } from "./songs/matsuri";
import { kirari } from "./songs/kirari";
import { sampleReading } from "./songs/sample-reading";

/**
 * 코드에 등록하는 곡 목록: 앨범 > 곡.
 * 앨범은 이 배열 순서대로, 곡은 각 앨범의 songs 순서(= 트랙 번호)대로 곡 선택 목록에 표시됩니다.
 *
 * 가사 자료가 아직 없는 곡은 todo("고정 ID", "제목")로 자리만 잡아 둡니다.
 * 자료를 만들면 src/content/songs/<id>.ts 를 추가하고 todo(...)를 그 곡으로 바꾸세요.
 * 곡 ID는 필기 저장 키이므로, 자리를 잡을 때 정한 ID를 그대로 쓰세요.
 */
const todo = (id: string, title: string): Song => ({ id, title, lines: [] });

export const albums: Album[] = [
  {
    id: "help-ever-hurt-never",
    title: "1집 · HELP EVER HURT NEVER",
    songs: [
      todo("hehn-01", "何なんw"),
      todo("hehn-02", "もうええわ"),
      todo("hehn-03", "優しさ"),
      todo("hehn-04", "キリがないから"),
      todo("hehn-05", "罪の香り"),
      todo("hehn-06", "調子のっちゃって"),
      todo("hehn-07", "特にない"),
      todo("hehn-08", "死ぬのがいいわ"),
      todo("hehn-09", "風よ"),
      todo("hehn-10", "さよならべいべ"),
      todo("hehn-11", "帰ろう"),
    ],
  },
  {
    id: "love-all-serve-all",
    title: "2집 · LOVE ALL SERVE ALL",
    songs: [
      kirari,
      matsuri,
      todo("lasa-03", "へでもねーよ"),
      todo("lasa-04", "やば。"),
      todo("lasa-05", "燃えよ"),
      todo("lasa-06", "ガーデン"),
      todo("lasa-07", "damn"),
      todo("lasa-08", "ロンリーラプソディ"),
      todo("lasa-09", "それでは、"),
      todo("lasa-10", "青春病"),
      todo("lasa-11", "旅路"),
    ],
  },
  {
    id: "prema",
    title: "3집 · Prema",
    songs: [
      todo("prema-01", "Casket Girl"),
      todo("prema-02", "I Need U Back"),
      todo("prema-03", "Hachikō"),
      todo("prema-04", "Love Like This"),
      todo("prema-05", "Prema"),
      todo("prema-06", "It Ain't Over"),
      todo("prema-07", "You"),
      todo("prema-08", "Okay, Goodbye"),
      todo("prema-09", "Forever Young"),
    ],
  },
  {
    id: "pre-prema",
    title: "Pre: Prema",
    songs: [
      todo("pre-prema-01", "grace"),
      todo("pre-prema-02", "Feelin' Go(o)d"),
      todo("pre-prema-03", "Workin' Hard"),
      todo("pre-prema-04", "It's Alright"),
      todo("pre-prema-05", "花"),
      todo("pre-prema-06", "満ちてゆく"),
      todo("pre-prema-07", "真っ白"),
    ],
  },
  {
    id: "single",
    title: "싱글",
    songs: [
      todo("single-01", "grace"),
      todo("single-02", "golden hour"),
      todo("single-03", "Workin' Hard"),
      todo("single-04", "花"),
      todo("single-05", "満ちてゆく"),
      todo("single-06", "Feelin' Go(o)d"),
      todo("single-07", "真っ白"),
      todo("single-08", "My Place"),
      todo("single-09", "Comets + Gold"),
      todo("single-10", "You (feat. UMI)"),
    ],
  },
  // 기능 확인용 예문. 필요 없으면 이 줄을 지워도 됩니다(검증 스크립트는 이 곡을 씁니다).
  { id: "sample", title: "샘플", songs: [sampleReading] },
];

/** 모든 등록 곡(앨범 이름·트랙 번호를 채운 상태). */
export const songs: Song[] = albums.flatMap((a) =>
  a.songs.map((s, i) => ({ ...s, album: a.title, track: s.track ?? i + 1 })),
);
