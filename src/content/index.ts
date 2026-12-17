import { hana } from "./songs/hana";
import { michite } from "./songs/michite";
import { masshiro } from "./songs/masshiro";
import { goldenHour } from "./songs/goldenHour";
import { myPlace } from "./songs/myPlace";
import { cometsGold } from "./songs/cometsGold";
import { youSong } from "./songs/youSong";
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
 * 곡 ID는 필기 저장 키이므로, 자리를 잡을 때 정한 ID를 그대로 쓰세요.
 */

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
    songs: premaSongs.map((song) => song.id === "prema-07" ? youSong : song),
  },
  {
    id: "pre-prema",
    title: "Pre: Prema",
    songs: [
      grace,
      feelinGood,
      workinHard,
      itsAlright,
      hana,
      michite,
      masshiro,
    ],
  },
  {
    id: "single",
    title: "싱글",
    songs: [
      { ...grace, id: "single-01" },
      goldenHour,
      { ...workinHard, id: "single-03" },
      { ...hana, id: "single-04" },
      { ...michite, id: "single-05" },
      { ...feelinGood, id: "single-06" },
      { ...masshiro, id: "single-07" },
      myPlace,
      cometsGold,
      { ...youSong, id: "single-10", title: "You (feat. UMI)" },
    ],
  },
];

/** 모든 등록 곡(앨범 이름·트랙 번호를 채운 상태). */
export const songs: Song[] = albums.flatMap((a) =>
  a.songs.map((s, i) => ({ ...s, album: a.title, track: s.track ?? i + 1 })),
);
