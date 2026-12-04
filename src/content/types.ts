/**
 * 가사 콘텐츠 데이터 구조.
 *
 * UI 컴포넌트는 이 타입만 읽습니다. 곡을 추가할 때는 src/content/songs/ 아래에
 * 데이터 파일을 하나 만들고 src/content/index.ts 목록에 등록하면 됩니다.
 */

/** 앨범(예: 1집). 곡 선택 목록은 앨범 > 곡 순서로 보여 줍니다. */
export interface Album {
  /** 고정 ID. */
  id: string;
  /** 표시 이름(예: "1집 · 앨범명"). */
  title: string;
  /** 트랙 순서대로 나열한 곡. */
  songs: Song[];
}

/** 곡 하나. */
export interface Song {
  /** Original-only lyrics have no study annotations or translation. */
  format?: "lyrics-only";
  /** 고정 ID. URL(#/songs/<id>)과 필기 저장 키에 쓰이므로 한 번 정하면 바꾸지 않습니다. */
  id: string;
  title: string;
  /** 앨범 이름. 코드에 등록하는 곡은 Album.songs에 넣으면 자동으로 채워집니다. */
  album?: string;
  /** 앨범 안 트랙 번호(선택). */
  track?: number;
  /** 곡 순서대로 나열한 소절. 반복되는 후렴도 등장할 때마다 별도 소절로 넣습니다. */
  lines: Line[];
  /** Section labels appear outside the lyric/ink regions; line identities stay unchanged. */
  sections?: { startLineId: string; title: string }[];
}

/** 소절(가사 한 줄). */
export interface Line {
  /** 곡 안에서 고유한 고정 ID. 등장 위치마다 다르게 붙입니다(예: l01, l02 …). 필기 저장 키입니다. */
  id: string;
  /** 단어와 문장부호를 원문 순서대로. 화면에서는 띄어쓰기 없이 이어 붙여 표시합니다. */
  tokens: Token[];
  /** 소절 전체의 한글 발음. */
  pronunciation: string;
  /** 소절 전체의 자연스러운 한국어 번역. */
  translation: string;
  /** 이 소절에 등록된 문법 설명(선택). */
  grammar?: GrammarNote[];
}

export type Token = Word | Punct | Plain;

/** 누를 수 있는 단어. 활용형은 활용된 형태 전체를 한 단어로 입력합니다(예: 読んだ). */
export interface Word {
  /** 소절 안에서 고유한 고정 ID. 필기 위치를 이 단어에 연결하므로 바꾸지 않습니다. */
  id: string;
  /**
   * 원문 표기 + 후리가나. 한자 구간만 {한자|읽기}로 감쌉니다.
   *   "{読|よ}んだ"        → 読 위에만 よ
   *   "{手|て}{紙|がみ}"   → 글자별 후리가나
   *   "{昨日|きのう}"      → 숙자훈처럼 두 글자에 한 읽기
   *   "そろそろ"           → 히라가나만이면 표기 없이 그대로
   * 원문 표기는 여기서 괄호를 걷어낸 값이므로 따로 입력하지 않습니다.
   */
  form: string;
  /** 단어 전체 히라가나 읽기. 생략하면 form에서 자동으로 만듭니다(예: かえろう). */
  reading?: string;
  /** 기본형(사전형). 활용이 없는 단어는 생략하면 원문 표기를 그대로 씁니다. */
  base?: string;
  /** 이 문맥에서의 한국어 뜻. */
  meaning: string;
}

/** 문장부호(。、！？ 등). 누를 수 없습니다. */
export interface Punct {
  punct: string;
}

/**
 * 누를 수 없는 원문 조각(가져오기에서 단어로 지정되지 않은 부분).
 * plain은 Word.form과 같은 {한자|읽기} 표기를 씁니다.
 */
export interface Plain {
  /** 소절 안에서 고유한 고정 ID(필기 연결용). */
  id: string;
  plain: string;
}

/** 문법 설명 하나. */
export interface GrammarNote {
  /** 소절 안에서 고유한 ID. */
  id: string;
  /** 누르면 이 설명을 보여 줄 단어 ID 목록. 이 단어들에 점선 밑줄이 표시됩니다. */
  triggers: string[];
  /** 설명 대상 표현(예: "家に帰る", "〜(よ)う"). */
  target: string;
  /** 설명을 펼쳤을 때 원문에서 함께 옅게 강조할 단어 ID 목록(선택). 여러 단어에 걸친 구절에 씁니다. */
  span?: string[];
  /** 짧은 문법 제목(선택. 예: "～たい는 '~하고 싶다'"). */
  title?: string;
  /** 초급자용 한국어 설명 한두 문장. */
  explanation: string;
}

export const isWord = (t: Token): t is Word => "form" in t;
export const isPlain = (t: Token): t is Plain => "plain" in t;
