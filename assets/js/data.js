/* ---------------------------------------------------------------------------
   Gideok Moon — EPK content
   Everything editable lives here. Edit this file, reload, done.
   No build step, no dependencies.
--------------------------------------------------------------------------- */

/* The biography comes in three lengths, one story in the order working
   musicians' bios use: who and where, then the sound, then what he plays now
   (solo, bands), then where he comes from (Seoul, records, festivals), and
   training last, in one line. Short stops after the current projects, Long
   adds venues, partners and dates. Keep the three in step: a fact changed in
   one is changed in all. Medium is the ~100-word bio used in applications.

   INTRO is not one of the three. It is the artistic statement at the top of
   the front page, and opens the Long bio's first paragraph. */
var INTRO = [
  "Gideok Moon is a drummer who explores the space between acoustic and electronic sound, the familiar and the unfamiliar, certainty and uncertainty.",
  "Rooted in jazz and expanded through free improvisation, he works inside familiar forms to expose what they were built to conceal."
];

var BIO_SHORT = "Gideok Moon is a drummer, improviser and composer from Korea, based in Bern. Rooted in jazz and expanded through free improvisation, he moves between acoustic and electronic sound. He plays in his solo project ieum, the trio i!i!o and the quartet EDGE, and released his solo debut Alla Prima in 2022.";

var BIO_MEDIUM = "Gideok Moon is a drummer, improviser and composer from Korea, based in Bern. Rooted in jazz and expanded through free improvisation, he moves between acoustic and electronic sound. His solo project ieum explores electroacoustic improvisation, and in Bern he plays in the trio i!i!o and the quartet EDGE. In Seoul he is a founding member of the collective MoIM and worked with improvisers around the Mung Music label, home of his debut Alla Prima (2022). He has played the Jarasum Jazz Festival. He studied jazz at Kyung Hee University and is completing a Master of Music Performance at the HKB.";

var BIO_LONG = [
  "Gideok Moon is a drummer, improviser and composer from Korea, based in Bern. Rooted in jazz and expanded through free improvisation, he moves between acoustic and electronic sound, and works inside familiar forms to expose what they were built to conceal.",
  "His solo project ieum explores electroacoustic improvisation. In Bern he plays in the trio i!i!o and the quartet EDGE, at venues including PROGR, BeJazz and Offy, and was on the organising team of the Pop-up Festival 2026 at Bern University of the Arts (HKB). With saxophonist Sangbeom Kim he plays in the duo Life and Sound, whose live album Mealworm came out in 2025.",
  "In Seoul he is a founding member of MoIM, an improvisation collective formed in 2023, and worked with improvisers around the Mung Music label, home of his solo debut Alla Prima (2022). He played the 20th Jarasum Jazz Festival with a guitar quartet, and the Jazz Korea Festival at the Korean Cultural Centre in Germany. He studied jazz at Kyung Hee University and is completing a Master of Music Performance (Jazz and Contemporary Music) at the HKB."
];

window.SITE = {

  /* -- Identity ---------------------------------------------------------- */
  artist: {
    name: "Gideok Moon",
    roles: "Drummer · Improviser · Composer",
    base: "Bern · Seoul",
    /* Printed on the page, so both are public and scrapers will find them. That
       is the trade for letting a promoter write or call without a form in the
       way; swapping back to a form is what hides them again. */
    email: "gideok@gideokmoon.com",
    phone: "+41 77 466 82 20",
    instagram: "https://www.instagram.com/gideok_moon/",
    youtube: "https://youtube.com/@moonkiduk0312",
    soundcloud: "https://soundcloud.com/zubdm7hopa2g",
    /* The one track the front page plays. Any track address from the profile works:
       Improvisation I–IV, All in One, Save the Nature. */
    soundcloudTrack: "https://soundcloud.com/zubdm7hopa2g/improvisation"
  },

  /* -- Hero -------------------------------------------------------------- */
  /* The front page is this photograph and a few lines; everything else has a
     page of its own. */
  hero: {
    image: "assets/img/press/gideok-moon-03.jpg",

    /* Deliberately not the press bio. The nav already names the projects and the
       line under this already says drummer, Bern and Seoul, so it says only what
       none of them can — and stops. The self-contained version press needs is in
       `bios`. */
    intro: INTRO
  },

  /* -- Work -------------------------------------------------------------- */
  /* Each project also has its own page, so a single project can be sent to a
     promoter on its own without handing over the whole site.
       page  — the file that project's page lives in. The front page links to
               it; the page itself renders from this same entry via work.js.
       blurb — the short line the front page shows.
       about — the full text, one string per paragraph. Only the project page
               shows it, and it is skipped entirely when empty.
     Live dates and releases point back here with their own `work` key, so each
     project page collects its own history rather than repeating it by hand. */
  works: [
    {
      id: "solo",
      page: "solo.html",
      name: "ieum",
      nameSub: "이음",
      kind: "Solo",
      image: "assets/img/work-solo.jpg",
      videoId: "QkKhPn7cosU",
      /* Strands of the project shown under it on the Solo page, each with its
         own video. */
      subs: [
        { title: "Pure Data", videoId: "aT-ix8pIMXw" }
      ],
      lineup: ["Gideok Moon, drums, Pure Data, resonance speaker"],
      /* From the ieum dossier (2026-12). What is built is said as built: the
         Mudaeruk set used a resonance speaker on the drumhead, and transducers
         inside the shells are the work in progress. */
      about: [
        "He writes the patches from the ground up in Pure Data, an open-source environment anyone can open, change and share. He avoids commercial presets and closed devices because he wants to understand every step of the signal path, so that the tools stay out of the way when he plays.",
        "The sound does not go to a mixer or a PA. It goes into a speaker on the drumhead, so the wood and skin act as its membrane and filter its overtones. Stick pressure, muting and tuning change the electronic sound as he plays, and the drum's vibration comes back into his hands.",
        "On stage there are no drum microphones, no PA, no subwoofer and no projection. What the audience hears comes from the kit itself. He first played ieum this way at Mudaeruk in Seoul in August 2026, with a resonance speaker on the drum, and is now building transducers into the shells."
      ],
      text: "ieum (이음) is Korean for \"connection\", and can also be read as \"different sounds\". The project joins an acoustic drum kit to electronic sound that Gideok Moon builds himself in Pure Data, and plays it through the drums instead of a PA.",

      /* Not shown on the site. The longer account, kept here with the project for
         proposals and applications (the application-format skill reads this
         file as the master record). */
      proposal: [
        "In performance, a resonance speaker set on the drumhead sends the electronic sound through the head, the shell and the snare wires, so it comes from the instrument itself rather than from a PA beside it. When electronics are added to a drum kit, the sound usually goes out through a mixer and loudspeakers, and what comes back never quite blends with the acoustic drums. ieum turns this around. The electronic sounds come from Pure Data patches Gideok Moon builds himself and runs as phone apps, played like one more small percussion instrument. The kit needs no microphones, no mixer and no external speakers.",
        "Playing this way changes the playing itself: a sound can be set on one drum, moved from surface to surface, and shaped by touch. He first performed this way at Mudaeruk in Seoul in August 2026, with a Bluetooth resonance speaker placed on the drum. The next step is to build transducers into the kit himself, DIY, and the work continues as research into more volume, several speakers at once, and sensors that let the electronics be controlled entirely from the kit, without touching a computer."
      ],
      proposalKo: [
        "이음은 한국어로 '서로 다른 음(異音)', 또는 '연결'을 뜻합니다. 즉흥연주자 문기덕에게 앞으로 나아간다는 것은 낯선 것과의 연결을 끊임없이 시도하는 일입니다. 이음은 드럼 자체가 스피커가 되는 일렉트로어쿠스틱 프로젝트입니다. 드럼 헤드 위에 올린 레조넌스 스피커가 전자음을 헤드와 셸, 스네어 와이어로 울려서, 소리가 옆에 놓인 PA가 아니라 악기 자체에서 나옵니다.",
        "드럼에 전자음을 더하면 소리는 보통 믹서와 외부 스피커로 나가고, 그렇게 돌아온 소리는 어쿠스틱 드럼과 잘 섞이지 않습니다. 이음은 그 방향을 뒤집습니다. 전자음은 문기덕이 직접 만든 Pure Data 패치를 휴대폰 앱으로 빌드해 작은 타악기처럼 연주합니다. 마이크도, 믹서도, 외부 스피커도 필요 없습니다.",
        "이렇게 연주하면 연주 방식도 달라집니다. 소리를 한 드럼에 올려두고, 표면에서 표면으로 옮기고, 손으로 다듬을 수 있습니다. 2026년 8월 서울 무대륙에서 블루투스 레조넌스 스피커를 드럼 위에 올려 처음 이렇게 공연했습니다. 다음 단계는 트랜스듀서를 드럼에 직접 내장하는 DIY 작업입니다. 지금은 음량 확보, 여러 스피커를 동시에 쓰는 법, 컴퓨터를 만지지 않고 드럼에서 바로 제어하는 센서 작업을 연구하고 있습니다."
      ],
      status: "In development"
    },
    {
      /* The first solo album, told as a project of its own on the Solo page.
         With a videoId the page embeds it; without one it shows the album
         itself in that place. */
      id: "alla-prima",
      page: "solo.html",
      name: "Alla Prima",
      kind: "Solo album",
      videoId: "6Bdca3_gqm4",   /* Maybe Tomorrow — official video */
      lineup: ["Gideok Moon, drums"],
      text: "Gideok Moon's first solo album, improvised and recorded to cassette in the summer of 2022. It takes its name from alla prima, the painting technique of finishing a canvas in a single session with no sketch underneath.",
      about: [
        "In The Unbearable Lightness of Being, Milan Kundera describes a life as a draft with no finished work, a sketch for nothing. He read it the other way round: if no finished version is coming, then every choice and every gesture is already the painting.",
        "At a time when expressing himself felt difficult, he drew on that technique and on Fluxus, with its disregard for the borders between art forms, and improvised on the thoughts and feelings that particular books and texts had left with him."
      ],
      credits: [
        "Released September 8, 2022 · Mung Music",
        "Recorded by Sunjae Lee on a Tascam 424 at Stellive, summer 2022",
        "Mixing, mastering and artwork by Sunjae Lee"
      ],
      status: "First solo album · 2022"
    },
    {
      id: "iio",
      page: "iio.html",
      name: "i!i!o",
      kind: "Trio",
      image: "assets/img/work-iio.jpg",
      videoId: "pu-4o3zFFOM",
      about: [
        "In i!i!o, the vocals and drums are also fed directly into the NIMB. This creates a system in which all three musicians influence each other and can either give up or take control. During performances, we listen closely to the feedback and respond to it in real time. We shape the music through our individual voices, but add extended techniques and make decisions together during the improvisation.",
        "We understand this practice as something between composition and improvisation. It is also a form of artistic research into alternative forms of embodied mastery. We work with its unpredictability and develop ways of responding to it together instead of trying to fully control our instruments."
      ],
      lineup: [
        "Gideok Moon, drums",
        "Tobias Rüetschi, no-input mixing board",
        "Jessie Chen, voice"
      ],
      text: "We met during our independent studies at HKB. We work with free improvisation. In our music, we experiment with the negotiation of control through improvisation. For that, we make heavy use of feedback-based instruments. Our trio combines voice, drums and a No-Input Mixing Board (NIMB). A NIMB is created by using any audio mixing board in an unconventional way: its outputs are connected back into its inputs. This creates feedback and a wide range of sounds. The sounds can be influenced through the controls of the mixer, but their effect changes continuously. This means the NIMB produces a nonlinear and unpredictable sound environment.",

      /* The short version, in the trio's own words. Not shown on the site —
         it is the lead paragraph of the PDF press kit. */
      short: "A central part of i!i!o's output is the interest in exploring the fundamentals of improvisation. A non-linear setup like ours creates a situation where we are in a constant state of exploration and re-learning. This raises questions about traditional notions of control and expertise. But still, we see ourselves making some kind of progress in playing together as a group. We think this alternative form of artistic knowledge is something worth exploring, presenting to audiences and to document through a variety of forms.",
      more: "assets/press/iiio-epk.pdf",
      moreDe: "assets/press/iiio-epk-de.pdf",   /* German press kit */
      moreKo: "assets/press/iiio-epk-ko.pdf",   /* Korean press kit */

      /* The fields below turn a project page into the press kit itself, so a
         venue reads it on the page instead of downloading the PDF. Any project
         can carry them; a page draws only the parts it has. */
      tagline: "Free improvisation trio · Bern, Switzerland",
      members: [
        { name: "Gideok Moon", role: "drums",
          bio: "Drummer, improviser and composer from Korea, based in Bern, active in Korea's free improvisation scene. Releases include the solo album Alla Prima (2022, Mung Music) and the duo album Mealworm (2025). Completed a Bachelor of Music (Postmodern Music) at Kyung Hee University; studying for a Master of Music Performance (Jazz and Contemporary Music) at Bern University of the Arts (HKB)." },
        { name: "Jessie Chen", role: "voice",
          bio: "Vocalist and sound artist currently based in Europe, where she researches and develops her artistic practice. In her work she seeks to move beyond formal boundaries and to discover a wide range of expression through voice and body. In 2024 Jessie moved to Europe to focus on contemporary vocal performance. She completed her master's degree at the Hochschule für Musik Dresden and is currently pursuing an artistic research PhD in music in Bern and Freiburg." },
        { name: "Tobias Rüetschi", role: "no-input mixing board",
          bio: "Musician and artist based in Bern and Winterthur. Works with no-input mixing and sonic DIY techniques, treating noise as material and the creative misuse of technology as method. Studied fine arts in Zurich; currently pursuing an artistic research PhD in music in Bern and Freiburg." }
      ],
      technical: [
        { k: "The trio brings", v: "Mixing board (used as a no-input instrument), patch cables, limiter, three microphones with stands" },
        { k: "From the venue", v: "PA and monitors suited to the room; a drum kit (house kit welcome, flexible setup)" },
        { k: "Set length", v: "30–60 minutes, flexible" }
      ],
      links: [
        { k: "Audio",     text: "youtube.com/@tttober", url: "https://www.youtube.com/@tttober" },
        { k: "Instagram", text: "@iiiio.trio",          url: "https://www.instagram.com/iiiio.trio/" }
      ]
    },
    {
      id: "life-and-sound",
      page: "life-and-sound.html",
      name: "Life and Sound",
      kind: "Duo",
      image: "assets/img/work-life-and-sound.jpg",
      videoId: "5WSILESP-bE",
      about: [],
      lineup: [
        "Gideok Moon, drums",
        "Sangbeom Kim, saxophone"
      ],
      text: "A duo re-identifying the trivial and overlooked moments of daily life, moving across textures from subtone to chaos. The live album Mealworm (2025) captures the unfiltered dialogue of their shared presence."
    },
    {
      id: "edge",
      page: "projects.html",
      name: "EDGE",
      kind: "Quartet",
      image: "assets/img/work-edge.svg",
      videoId: "",
      about: [],
      lineup: [
        "Gideok Moon, drums",
        "Lukas Mohl",
        "Nil Flückiger",
        "Mattia Facchini"
      ],
      text: "A Bern-based quartet working the border between written material and open improvisation. It plays PROGR, Offy and the HKB Pop-up Festival 2026.",
      status: "Active in Bern"
    }
  ],

  /* -- Releases ---------------------------------------------------------- */
  /* role: "leader" | "sideman"  ·  link: album.link (all streaming services) */
  releases: [
    {
      title: "Alla Prima",
      work: "alla-prima",
      videoId: "3IXsqH7luTc",
      track: "the REAL",
      year: 2022,
      credited: "Gideok Moon",
      role: "leader",
      label: "Mung Music",
      note: "Solo debut",
      image: "assets/img/release-alla-prima.jpg",
      /* Bandcamp rather than album.link: this is the label's own page for the
         record, where it can be bought as well as heard. */
      link: "https://mungmusic.bandcamp.com/album/alla-prima"
    },
    {
      title: "Mealworm",
      work: "life-and-sound",
      year: 2025,
      credited: "Life and Sound",
      role: "leader",
      label: "",
      note: "Duo, live",
      image: "assets/img/release-mealworm.jpg",
      link: "https://album.link/s/5YguBUjfXNCNwGeVCc6DqB"
    },
    {
      title: "SOund RE;search LAB",
      videoId: "NKE673GASb4",
      year: 2024,
      credited: "Yoonhwa Choi Trio",
      role: "sideman",
      label: "",
      note: "",
      image: "assets/img/release-sore-lab.jpg",
      link: "https://album.link/s/1dTUNADWtPSpvqwBkBeUCI"
    },
    {
      title: "The Lake",
      videoId: "J8XbOPTZLJ8",
      year: 2023,
      credited: "Seongmin Ahn",
      role: "sideman",
      label: "",
      note: "Best Domestic Jazz Albums of 2023, Yeo In-kyung",
      image: "assets/img/release-the-lake.jpg",
      link: "https://album.link/s/4EZNQM0bwPb2ZSSAjMxk0f"
    },
    {
      title: "Go for Launch",
      year: 2022,
      credited: "Hanseong Kang",
      role: "sideman",
      label: "",
      note: "",
      image: "assets/img/release-go-for-launch.jpg",
      link: "https://album.link/s/2ayrQicFDgSBA66t7Z97TG"
    },
    {
      title: "Kind Warmth",
      year: 2021,
      credited: "Bo-Kyung Seo",
      role: "sideman",
      label: "",
      note: "",
      image: "assets/img/release-kind-warmth.jpg",
      link: "https://album.link/s/1gcMpkQYdiQ16bBubLybmr"
    }
  ],

  /* -- Live -------------------------------------------------------------- */
  /* One list, newest first. Every date lives here exactly once.
       date    — sorting only, YYYY-MM-DD. Use the first day of a run.
       label   — what actually gets printed.
       players — who else was on stage. Optional.
       video   — a URL makes the row a link with a "Video ↗" tag. Optional.
       info    — a second link (festival page, event listing). Optional.
       tickets — a reservation or ticket link → a "Tickets ↗" button. Optional.
       home    — true puts the date on the front page. Keep it to ~8:
                 the three most recent, three that have video, and the
                 marquee festivals — so the section shows current activity,
                 something to actually watch, and the biggest names, which
                 don't always overlap. Vary the project on each row.
     performances.html renders all of them, grouped by year, on its own. */
  live: {
    dates: [
      { date: "2027-01-28", label: "Jan 28, 2027", project: "Colin Vallon & Patrice Moret project — PLAYTIME Festival",
        venue: "PROZESS, Bern",
        players: "Colin Vallon, Patrice Moret, Juliette Milone, Anton Martinez" },

      { date: "2027-01-26", label: "Jan 26, 2027", project: "i!i!o — HKB Live at Prozess, PLAYTIME Festival", work: "iio",
        venue: "PROZESS, Bern",
        players: "Tobias Rüetschi, Jessie Chen" },

      { date: "2027-01-24", label: "Jan 24, 2027", project: "i!i!o", work: "iio",
        venue: "ONO, Bern",
        tickets: "https://www.onobern.ch/events/iio/",
        players: "Tobias Rüetschi, Jessie Chen" },

      { date: "2027-01-07", label: "Jan 7, 2027", project: "i!i!o", work: "iio",
        venue: "Blackbird Coffee, Taipei",
        players: "Tobias Rüetschi, Jessie Chen" },

      { date: "2027-01-06", label: "Jan 6, 2027", project: "i!i!o", work: "iio",
        venue: "Absence Space, Tainan",
        players: "Tobias Rüetschi, Jessie Chen" },

      { date: "2026-12-27", label: "Dec 27, 2026", project: "i!i!o — Evening with 산맥 (Sanmaek)", work: "iio",
        venue: "Mudaeruk, Seoul",
        tickets: "https://forms.gle/62t1EPVDhgzdfMZN9",
        players: "Tobias Rüetschi, Jessie Chen" },

      { date: "2026-12-23", label: "Dec 23, 2026", project: "i!i!o — Evening with Jena Jang", work: "iio",
        venue: "Dotolim, Seoul",
        tickets: "https://docs.google.com/forms/d/e/1FAIpQLScKnBNaiFvSpzbhAacPikl6dN8hig7Gpa5RqGrgZrOe-2Fzsg/viewform",
        players: "Tobias Rüetschi, Jessie Chen" },

      { date: "2026-11-05", label: "Nov 5, 2026", project: "Grapes of Wrath — Chrut u Rüebe",
        venue: "BeJazz, Bern",
        players: "Lukas Mohl, Louis Waeber" },

      { date: "2026-10-10", label: "Oct 10, 2026", project: "Kolotoč — sub drums",
        venue: "Bern",
        info: "https://www.instagram.com/kolotoc_music/" },

      { date: "2026-09-19", label: "Sep 19, 2026", project: "Kolotoč — sub drums",
        venue: "Wendelplatz",
        info: "https://www.instagram.com/kolotoc_music/" },

      { date: "2026-08-27", label: "Aug 27, 2026", project: "Trio",
        venue: "Nangman Live, Seoul",
        players: "Zach Hahn, Seajun Kwon" },

      { date: "2026-08-19", label: "Aug 19, 2026", project: "Quintet",
        venue: "Club Evans, Seoul", home: true,
        players: "Sangbeom Kim, Junpyo Hong, Seongmin Ahn, Seungmin Hong" },

      /* Same night as the solo set below — the second half of the evening. */
      { date: "2026-08-18", label: "Aug 18, 2026", project: "Trio",
        venue: "Mudaeruk, Seoul",
        players: "Eunyoung Kim, Junpyo Hong",
        video: "https://youtu.be/8r6nQQHQ8D0" },

      { date: "2026-08-18", label: "Aug 18, 2026", project: "Solo",
        venue: "Mudaeruk, Seoul", work: "solo", home: true,
        video: "https://youtu.be/QkKhPn7cosU" },

      { date: "2026-07-03", label: "Jul 3, 2026", project: "Low Current — Night 01",
        venue: "Cocoon, Berlin",
        players: "Jung-Jae Kim, Laurie Rothwell, Ju Ray'm, Alper Elmaci, Elia Baioni, Justin Remfrey, Alessandro Rizzato" },

      { date: "2026-05-31", label: "May 31, 2026", project: "EDGE — HKB Pop-up Festival 2026", work: "edge",
        venue: "PROGR, Bern", home: true,
        players: "Lukas Mohl, Nil Flückiger, Mattia Facchini" },

      { date: "2026-05-30", label: "May 30, 2026", project: "Moon / Milone / Martinez — HKB Pop-up Festival 2026",
        venue: "PROGR, Bern",
        players: "Juliette Milone, Anton Martinez" },

      { date: "2026-05-22", label: "May 22, 2026", project: "i!i!o — Tobias Rüetschi Diploma Concert", work: "iio",
        venue: "PROGR 369, Bern",
        players: "Tobias Rüetschi, Jessie Chen" },

      { date: "2026-05-06", label: "May 6, 2026", project: "EDGE",
        venue: "Offy, Bern", work: "edge",
        players: "Lukas Mohl, Nil Flückiger, Mattia Facchini",
        info: "https://www.instagram.com/offy_the.off.space/" },

      { date: "2026-04-27", label: "Apr 27, 2026", project: "Too Much and Never Enough",
        venue: "HKB Auditorium, Bern",
        players: "Juliette Milone, Sonya Chernysh, Nataniel Edelman, Anton Martinez, Vadim Saukin, Maria Amor Oró, Matea Botella, Michael Cina" },

      { date: "2026-04-10", label: "Apr 10, 2026", project: "i!i!o — OFFKULTURWOCHE", work: "iio",
        venue: "Offy, Bern",
        players: "Tobias Rüetschi, Jessie Chen",
        info: "https://www.instagram.com/offy_the.off.space/" },

      { date: "2026-03-31", label: "Mar 31 – Apr 4, 2026", project: "IN WALKED INDIGO",
        venue: "BernJazzfest — Jazztent, Bern", home: true,
        players: "Louis Waeber, Anton Martinez, Benjamin Jaton",
        info: "https://www.mariansjazzroom.ch/jazzfestival-jazzzelt" },

      { date: "2026-03-26", label: "Mar 26, 2026", project: "i!i!o — Chrut u Rüebe", work: "iio",
        venue: "BeJazz, Bern",
        players: "Tobias Rüetschi, Jessie Chen" },

      { date: "2026-02-26", label: "Feb 26, 2026", project: "Literary Improvisation — Chrut u Rüebe",
        venue: "BeJazz, Bern",
        players: "Lukas Mohl" },

      { date: "2026-01-20", label: "Jan 20, 2026", project: "Tuesday Jam",
        venue: "5EmE Etage, Bern",
        players: "Sonya Chernysh, Philipp Keifer, Benjamin Jaton" },

      { date: "2026-01-18", label: "Jan 18, 2026", project: "Composer's Night — Playtime Festival",
        venue: "PROZESS, Bern",
        players: "Lukas Mohl" },

      { date: "2026-01-14", label: "Jan 14, 2026", project: "Improvisation Night — Playtime Festival",
        venue: "HKB, Bern",
        players: "Amilcar, Tobias, Jessie, Beatriz" },

      { date: "2025-09-29", label: "Sep 29, 2025", project: "The Music of Alice Coltrane",
        venue: "HKB, Bern" },

      { date: "2025-07-29", label: "Jul 29, 2025", project: "Double Duo",
        venue: "Mudaeruk, Seoul", home: true,
        players: "Sangbeom Kim, Junyoung Song, Sunjae Lee",
        video: "https://youtu.be/tYTp0qWtqRg" },

      { date: "2025-07-11", label: "Jul 11, 2025", project: "Dotolim 213th Concert",
        venue: "Dotolim, Seoul", home: true,
        players: "Sunjae Lee, Sangtae Jin",
        video: "https://youtu.be/8yBSWr8nqTk" },

      { date: "2025-07-10", label: "Jul 10, 2025", project: "Seongmin Ahn Quartet",
        venue: "Club Evans, Seoul",
        video: "https://youtu.be/e8ivwRzo0n0" },

      { date: "2025-04-11", label: "Apr 11, 2025", project: "Dotolim 203rd Concert",
        venue: "Dotolim, Seoul",
        players: "Sangbeom Kim, Yeji Kim, Joyul",
        video: "https://youtu.be/aILOVxToonA" },

      { date: "2025-01-22", label: "Jan 22, 2025", project: "Jimin Lee Quartet",
        venue: "Club Evans, Seoul" },

      { date: "2024-12-28", label: "Dec 28, 2024", project: "Sequence — Moremusic.site",
        venue: "Moss, Seoul",
        players: "Yunseon Yi, Sangbeom Kim",
        video: "https://youtu.be/Axpbl1YfazE" },

      { date: "2024-11-20", label: "Nov 20–21, 2024", project: "MoIM × LIQUID SOUND Improvisation Concert",
        venue: "Oil Tank Culture Park T4, Seoul", home: true,
        players: "Extended ensemble",
        video: "https://youtu.be/5WSILESP-bE" },

      { date: "2024-10-26", label: "Oct 26, 2024", project: "Life and Sound",
        venue: "Munrae Record, Seoul", work: "life-and-sound",
        players: "Minseok Choi" },

      { date: "2024-10-24", label: "Oct 24, 2024", project: "Modern Jazz Chamber",
        venue: "Banpo Simsan Art Hall, Seoul",
        video: "https://youtu.be/2ane9Fu8BFY" },

      { date: "2024-08-18", label: "Aug 18, 2024", project: "Composition Workshop Concert",
        venue: "d/p, Seoul",
        players: "Led by Okkyung Lee" },

      { date: "2024-05-03", label: "May 3, 2024", project: "Gimhae Jazz Concert",
        venue: "Gimhae Cultural Center" },

      { date: "2024-03-30", label: "Mar 30, 2024", project: "24-Hour Project",
        venue: "Seoul",
        players: "Sangbeom Kim",
        video: "https://youtu.be/mDZcsyY35eM" },

      { date: "2023-10-06", label: "2023", project: "Jarasum Jazz Festival",
        venue: "Gapyeong, Korea", home: true,
        players: "Seongmin Ahn Guitar Quartet" },

      { date: "2023-10-01", label: "Oct 1, 2023", project: "Life and Sound Vol. 1: “Again, Being”", work: "life-and-sound",
        venue: "Yeonhui Art Theater, Seoul",
        players: "Sangbeom Kim",
        video: "https://youtu.be/yNSgjeVHoWc" },

      { date: "2022-07-03", label: "Jul 3, 2022", project: "Seo Bokyung House Concert",
        venue: "Ansan, Korea" },

      { date: "2021-10-01", label: "2021", project: "Jazz Korea Festival",
        venue: "Korean Cultural Centre, Germany",
        players: "Yi Yunseon Trio",
        video: "https://youtu.be/vr7PGfFp9g4" }
    ],
    allUrl: "performances.html",
    venues: "PROGR · BeJazz · Offy · Bern Jazz Festival · Cocoon Berlin · Jarasum Jazz Festival · Dotolim · Club Evans · Korean Cultural Centre Germany"
  },

  /* -- Press quotes ------------------------------------------------------ */
  press: [
    {
      quote: "A standout emerging artist who consistently fulfils his role with an earnest and sincere attitude.",
      source: "Hyunjun Kim",
      detail: "Jazz critic"
    },
    {
      quote: "Profound musicianship and sound that belies his young age.",
      source: "MM Jazz",
      detail: "on The Lake, 2023"
    }
  ],

  /* -- Press materials --------------------------------------------------- */
  bios: [
    { id: "short",  label: "Short",  text: BIO_SHORT },
    { id: "medium", label: "Medium", text: BIO_MEDIUM },
    { id: "long",   label: "Long",   text: BIO_LONG.join("\n\n") }
  ],

  /* Drop the original files into assets/img/press/ using these filenames. */
  /* Credits are the photographers named in each file's EXIF copyright tag —
     confirm the spelling each one prefers before this goes out to press. */
  photos: [
    { label: "Cymbal, solo set",    file: "assets/img/press/gideok-moon-01.jpg", credit: "Seenjoong Keem" },
    { label: "Live at the kit",     file: "assets/img/press/gideok-moon-02.jpg", credit: "Minhyuk Park" },
    { label: "24Hours, THC",        file: "assets/img/press/gideok-moon-03.jpg", credit: "Seenjoong Keem" },
    { label: "Brushes, close-up",   file: "assets/img/press/gideok-moon-04.jpg", credit: "Seenjoong Keem" }
  ],

  /* -- Bottom player ----------------------------------------------------- */
  player: [
    { title: "ieum",                project: "Solo",                    videoId: "qGxmenckIXY" },
    { title: "rolls",               project: "Solo — improvisation",    videoId: "HHCQX0VbYiA" },
    { title: "Live at PROGR",       project: "i!i!o",                   videoId: "pu-4o3zFFOM" },
    { title: "MoIM × LIQUID SOUND", project: "Life and Sound",          videoId: "5WSILESP-bE" },
    { title: "SOund RE;search LAB", project: "Yoonhwa Choi Trio",       videoId: "NKE673GASb4" },
    { title: "The Lake",            project: "Seongmin Ahn Quartet",    videoId: "J8XbOPTZLJ8" }
  ],

  /* -- Page banners ------------------------------------------------------ */
  /* The letterbox photograph under the nav, on every page but the front one —
     which has the full-height shot instead. Keyed by file name.
       image   — a file, or
       videoId — use that video's own thumbnail, so a project page opens on the
                 group actually playing rather than on a stock portrait.
       label   — the chip in the corner. It captions the picture, so it should
                 name the moment rather than repeat the page title.
     There are only four press photos, so a couple of these repeat. More
     photographs is the fix; nothing in the code needs to change. */

  /* `label` is not printed on the picture any more — it is the accessible name,
     what a screen reader reads where everyone else sees the photograph. */
  banners: {
    "solo.html":           { image: "assets/img/head/solo.jpg",            label: "Sticks down, snare" },
    "iio.html":            { image: "assets/img/head/iio.jpg",             label: "i!i!o — the trio, photo by Juliette Milone", credit: "Juliette Milone" },
    "life-and-sound.html": { image: "assets/img/head/life-and-sound.jpg",  label: "Life and Sound" },
    "projects.html":       { image: "assets/img/head/projects.jpg",        label: "Instruments, laid out" },
    "albums.html":         { image: "assets/img/head/albums.jpg",          label: "The kit, set up" },
    "performances.html":   { image: "assets/img/head/performances.jpg",    label: "Mid-set" },
    "epk.html":            { image: "assets/img/head/epk.jpg",             label: "Sticks" }
  },

  /* -- Booking ----------------------------------------------------------- */
  /* Contact is the address and phone in `artist` — write or call, no form in
     between. The Web3Forms key that used to live here is gone with the form. */
  booking: {
    line: "Available for concerts, festivals, residencies and recording sessions."
  }
};
