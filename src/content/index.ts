import { grace } from "./songs/grace";
import { feelinGood } from "./songs/feelinGood";
import { workinHard } from "./songs/workinHard";
import { itsAlright } from "./songs/itsAlright";
import { tabiji } from "./songs/tabiji";
import { seishunbyou } from "./songs/seishunbyou";
import { soredewa } from "./songs/soredewa";
import { lonelyrhapsody } from "./songs/lonelyrhapsody";
import { damn } from "./songs/damn";
import { garden } from "./songs/garden";
import { moeyo } from "./songs/moeyo";
import { yaba } from "./songs/yaba";
import { hedemoneeyo } from "./songs/hedemoneeyo";
import { kaerou } from "./songs/kaerou";
import { sayonarabebe } from "./songs/sayonarabebe";
import { kazeyo } from "./songs/kazeyo";
import { tokuninai } from "./songs/tokuninai";
import { choushi } from "./songs/choushi";
import { tsuminokaori } from "./songs/tsuminokaori";
import { kiriganai } from "./songs/kiriganai";
import { yasashisa } from "./songs/yasashisa";
import { moehwa } from "./songs/moehwa";
import { nannan } from "./songs/nannan";
import { shinunoga } from "./songs/shinunoga";
import { premaSongs } from "./songs/prema";
import type { Album, Song } from "./types";
import { matsuri } from "./songs/matsuri";
import { kirari } from "./songs/kirari";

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
      nannan,
      moehwa,
      yasashisa,
      kiriganai,
      tsuminokaori,
      choushi,
      tokuninai,
      shinunoga,
      kazeyo,
      sayonarabebe,
      kaerou,
    ],
  },
  {
    id: "love-all-serve-all",
    title: "2집 · LOVE ALL SERVE ALL",
    songs: [
      kirari,
      matsuri,
      hedemoneeyo,
      yaba,
      moeyo,
      garden,
      damn,
      lonelyrhapsody,
      soredewa,
      seishunbyou,
      tabiji,
    ],
  },
  {
    id: "prema",
    title: "3집 · Prema",
    songs: premaSongs,
  },
  {
    id: "pre-prema",
    title: "Pre: Prema",
    songs: [
      grace,
      feelinGood,
      workinHard,
      itsAlright,
      todo("pre-prema-05", "花"),
      todo("pre-prema-06", "満ちてゆく"),
      todo("pre-prema-07", "真っ白"),
    ],
  },
  {
    id: "single",
    title: "싱글",
    songs: [
      { ...grace, id: "single-01" },
      todo("single-02", "golden hour"),
      { ...workinHard, id: "single-03" },
      todo("single-04", "花"),
      todo("single-05", "満ちてゆく"),
      { ...feelinGood, id: "single-06" },
      todo("single-07", "真っ白"),
      todo("single-08", "My Place"),
      todo("single-09", "Comets + Gold"),
      todo("single-10", "You (feat. UMI)"),
    ],
  },
];

/** 모든 등록 곡(앨범 이름·트랙 번호를 채운 상태). */
export const songs: Song[] = albums.flatMap((a) =>
  a.songs.map((s, i) => ({ ...s, album: a.title, track: s.track ?? i + 1 })),
);
