// All copy and data for the site lives here, so a translation later only touches this file.

export const profile = {
  name: "Pham Linh Quan",
  role: "Video Editor & Motion Designer",
  location: "Da Nang, Vietnam",
  workMode: "Remote only",
  intro:
    "I built a YouTube channel from zero to 29.2M views, doing everything myself: idea, script, edit, voiceover, sound and captions. I also edit Reels for US creator brands.",
  email: "phamlinhquan270403@gmail.com",
  phone: "+84 333 512 771",
  phoneHref: "tel:+84333512771",
};

export const stats = [
  { value: "29.2M", label: "total views on BeatFrame" },
  { value: "26K", label: "subscribers, from zero" },
  { value: "9.9M", label: "views on the top video" },
  { value: "181", label: "videos, made solo" },
];

export const ticker = [
  "29.2M views",
  "26K subscribers",
  "Top video 9.9M",
  "181 videos",
  "10+ videos / week",
  "US creator brands",
  "Premiere Pro",
  "After Effects",
];

export type Video = {
  slug: string;
  title: string;
  tag: string;
  orientation?: "vertical" | "horizontal" | "portrait";
};

export type WorkGroup = {
  id: string;
  title: string;
  meta: string;
  description: string;
  link?: { label: string; href: string };
  videos: Video[];
};

export const work: WorkGroup[] = [
  {
    id: "beatframe",
    title: "BeatFrame",
    meta: "YouTube · own channel · 2025 → now",
    description:
      "English-language rap and music entertainment channel. Built from zero, fully solo: ideas, script, editing, voiceover, SFX, captions.",
    link: { label: "youtube.com/@Beatframe999", href: "https://www.youtube.com/@Beatframe999" },
    videos: [
      { slug: "beatframe-eminem", title: "Eminem diss", tag: "Short" },
      { slug: "beatframe-kanye", title: "Kanye", tag: "Short" },
      { slug: "beatframe-travis", title: "Travis Scott moment", tag: "Short" },
      { slug: "beatframe-kanye-taylor", title: "Kanye vs Taylor", tag: "Short" },
      { slug: "beatframe-eminem-mariah", title: "Eminem vs Mariah", tag: "Short" },
      { slug: "beatframe-kendrick-control", title: "Kendrick: \"Control\"", tag: "Short" },
    ],
  },
  {
    id: "history",
    title: "History explainers",
    meta: "Long-form YouTube · motion graphics · 2026",
    description:
      "Documentary-style history explainers: a full 10-minute episode on the Fall of Rome and a 2-minute Viking opening (illustrated scenes, parallax, weather and light effects, kinetic titles, map animation), animated charts and archival footage for a business-history piece, and paper maps with collage cut-outs for a geography story.",
    videos: [
      { slug: "history-fall-of-rome", title: "The Fall of Rome", tag: "Full episode · 10 min", orientation: "horizontal" },
      { slug: "history-vikings-2min", title: "The Vikings", tag: "Opening · 2 min", orientation: "horizontal" },
      { slug: "history-crash-1929", title: "The Crash of 1929", tag: "History doc", orientation: "horizontal" },
      { slug: "history-louisiana-purchase", title: "The Louisiana Purchase", tag: "Map explainer", orientation: "horizontal" },
    ],
  },
  {
    id: "youtube-longform",
    title: "YouTube explainers & compilations",
    meta: "Long-form YouTube · explainers, faceless, compilations · 2026",
    description:
      "Full YouTube edits across formats: an 8-minute Spider-Man web-shooter explainer mixing film clips and comic panels, an 8-minute stick-figure explainer on why Android gave up on Face ID, an SNL compilation with name call-outs and punch-line captions, a cinematic Tom Platz bio-doc opener, a German faceless DIY video and a picture-led explainer on the Sleipnir crane vessel.",
    videos: [
      { slug: "explainer-webshooters", title: "Spider-Man's web-shooters", tag: "Explainer · 8 min", orientation: "horizontal" },
      { slug: "explainer-face-id", title: "Why Android gave up on Face ID", tag: "Explainer · 8 min", orientation: "horizontal" },
      { slug: "snl-off-script", title: "SNL: when the cast goes off script", tag: "Compilation", orientation: "horizontal" },
      { slug: "platz-s1", title: "Tom Platz", tag: "Cinematic bio-doc", orientation: "horizontal" },
      { slug: "faceless-rammbrunnen", title: "Driven well (German)", tag: "Faceless", orientation: "horizontal" },
      { slug: "explainer-sleipnir", title: "Sleipnir, the giant crane ship", tag: "Explainer", orientation: "horizontal" },
    ],
  },
  {
    id: "motion-graphics",
    title: "Motion graphics",
    meta: "Faceless course video · 2026",
    description:
      "A faceless online-course intro built entirely from motion graphics: UI mock-ups, kinetic type, a lesson timeline and progress states, all timed to the voiceover in a lime-on-black brand palette.",
    videos: [
      { slug: "motion-course-restructure", title: "Online course intro", tag: "Motion graphics", orientation: "horizontal" },
    ],
  },
  {
    id: "creators",
    title: "US creator Reels",
    meta: "Instagram · via a creative agency · 2024 → 2025",
    description:
      "Short-form Reels for creator and coach brands, including Bashiri Smith (207K Instagram followers) and Justin Phan.",
    videos: [
      { slug: "bashi-152", title: "Bashiri Smith", tag: "Reel" },
      { slug: "bashi-156", title: "Bashiri Smith", tag: "Reel" },
      {
        slug: "justin-biggest-month",
        title: "Justin Phan",
        tag: "Video",
        orientation: "horizontal",
      },
    ],
  },
  {
    id: "ai-higgsfield",
    title: "AI videos / Higgsfield",
    meta: "AI-generated video · Higgsfield · 2026",
    description:
      "Selected AI video work created with Higgsfield: full direct-response ads (a live-action-style drama, a Pixar-style story ad and a UGC-style health ad, shown here with one hook each), short-form hooks and longer visual storytelling pieces.",
    videos: [
      { slug: "drama-ad-pawn-shop", title: "Drama ad: the pawn shop", tag: "AI drama · hook" },
      { slug: "song-ad-coroner", title: "Pixar-style ad: the coroner", tag: "AI ad · hook" },
      { slug: "ai-ad-toenail", title: "AI ad: toenail fungus", tag: "AI ad · full" },
      { slug: "ai-ad-hook-01", title: "Ad hook 01", tag: "AI video" },
      { slug: "ai-ad-hook-02", title: "Ad hook 02", tag: "AI video" },
      { slug: "ai-mwh-16", title: "MWH #16", tag: "AI video" },
      { slug: "ai-mwh-17", title: "MWH #17", tag: "AI video" },
      { slug: "ai-mwh-18", title: "MWH #18", tag: "AI video" },
      { slug: "ai-mwh-19", title: "MWH #19", tag: "AI video" },
    ],
  },
  {
    id: "car-planet-uk",
    title: "Car Planet UK",
    meta: "Client work · Instagram Reels · 2026",
    description: "Short-form Reels created for Car Planet UK, designed to showcase vehicles with a quick, social-first edit.",
    link: { label: "@carplanetuk on Instagram", href: "https://www.instagram.com/carplanetuk/" },
    videos: [
      { slug: "carplanet-01", title: "Car Planet reel 01", tag: "Client reel" },
      { slug: "carplanet-02", title: "Car Planet reel 02", tag: "Client reel" },
      { slug: "carplanet-03", title: "Car Planet reel 03", tag: "Client reel" },
      { slug: "carplanet-04", title: "Car Planet reel 04", tag: "Client reel" },
      { slug: "carplanet-05", title: "Car Planet reel 05", tag: "Client reel" },
      { slug: "carplanet-06", title: "Car Planet reel 06", tag: "Client reel" },
    ],
  },
  {
    id: "talking-head",
    title: "Talking-head Reels",
    meta: "Client work · via a creative agency · 2026",
    description:
      "Talking-head Reels for business and wellness creators, including Michael Argento and Natasha Zuvela: kinetic captions, animated graphics and B-roll that keep the message moving.",
    videos: [
      { slug: "argento-01", title: "Michael Argento: finances ranked", tag: "Client reel" },
      { slug: "argento-02", title: "Michael Argento: 7-8-figure finances", tag: "Client reel" },
      { slug: "natasha-zuvela-01", title: "Natasha Zuvela", tag: "Client reel" },
    ],
  },
  {
    id: "tiktok-vn",
    title: "Vietnamese TikTok talking-head",
    meta: "TikTok · Vietnamese · 2026",
    description:
      "Story-driven talking-head videos in Vietnamese: tight cuts, word-by-word captions, comment pop-ups, B-roll and illustrated cutaways.",
    videos: [
      { slug: "tiktok-chong-no-co-bac", title: "Husband's gambling debt", tag: "Talking head" },
      { slug: "tiktok-phuc-phan-me-chong", title: "The daughter-in-law is the family's luck", tag: "Talking head" },
      { slug: "tiktok-con-gai-tho-bo-me-de", title: "Can a married daughter honour her parents?", tag: "Talking head" },
    ],
  },
  {
    id: "viet-duc-home",
    title: "Việt Đức Home",
    meta: "Real estate & interiors · TikTok / Reels · 2026",
    description:
      "Short-form videos for a door manufacturer: a factory tour with paper-style title cards and an on-site install walkthrough with HUD-style callouts.",
    videos: [
      { slug: "vietduc-factory", title: "Factory tour", tag: "Brand video" },
      { slug: "vietduc-hud", title: "On-site install, HUD style", tag: "Brand video" },
    ],
  },
  {
    id: "ngoc-property",
    title: "Ngọc Property",
    meta: "Real estate · TikTok / Reels · 2026",
    description:
      "A real-estate explainer for a property consultant on how the new expressway changes demand for small hotels in Vũng Tàu: satellite map zooms with an animated route, kinetic titles, drive-through and on-site B-roll, and a colour grade from log footage.",
    videos: [
      { slug: "vt01-cao-toc", title: "The expressway is getting closer", tag: "Real estate" },
    ],
  },
  {
    id: "thu-cuc",
    title: "Thu Cúc TCI hospital",
    meta: "Healthcare · TikTok / Reels · Vietnamese · 2026",
    description:
      "Doctor-led explainers on knee osteoarthritis for a hospital: talking-head cuts, branded callout cards for each key point, word-by-word captions and examination B-roll.",
    videos: [
      { slug: "thucuc-tham-kham", title: "Knee check-up: three goals", tag: "Healthcare" },
      { slug: "thucuc-bao-ton", title: "Conservative treatment", tag: "Healthcare" },
      { slug: "thucuc-thuoc", title: "Why pills alone aren't enough", tag: "Healthcare" },
    ],
  },
  {
    id: "thai-anh-dental",
    title: "Thái Anh Dental",
    meta: "Dental clinic · Facebook ads · 4:5 · 2026",
    description:
      "Two 4:5 Facebook ad versions for a dental clinic's braces offer: one with a fixed offer banner, one with a cream-and-gold frame and animated price callouts, both cut to a voiceover.",
    videos: [
      { slug: "thaianh-banner", title: "Braces offer, fixed banner", tag: "Facebook ad", orientation: "portrait" },
      { slug: "thaianh-gold-frame", title: "Braces offer, gold frame", tag: "Facebook ad", orientation: "portrait" },
    ],
  },
  {
    id: "vlog",
    title: "Vlogs",
    meta: "Long-form · YouTube vlog · 2026",
    description:
      "Two long-form vlogs: a day-in-the-life edit with handwritten-style titles, and an 8-minute Toronto travel vlog with city B-roll, small subtitles and a camera-screen photo ending. Pacing and music keep long, casual footage easy to watch.",
    videos: [
      { slug: "vlog-toronto", title: "Toronto travel vlog", tag: "Vlog · 8 min", orientation: "horizontal" },
      { slug: "vlog-edit", title: "Lifestyle vlog", tag: "Vlog", orientation: "horizontal" },
    ],
  },
  {
    id: "ads",
    title: "Ads & product shorts",
    meta: "Client work · short-form",
    description: "Direct-response ads, product shorts and creator reels.",
    videos: [
      { slug: "fiesta-condom-ad", title: "Fiesta: what to do if it breaks", tag: "TikTok ad" },
      { slug: "jic-duct-cleaning-ad", title: "J.I.C duct cleaning", tag: "Ad" },
      { slug: "archie-proof-ad", title: "Proof ad", tag: "Ad" },
      { slug: "archie-lead-form-ad", title: "Lead form ad", tag: "Ad" },
      { slug: "nikhil-1", title: "Creator reel", tag: "Reel" },
      { slug: "ryse-gadget", title: "Coolest gadget ever", tag: "Product" },
      { slug: "ryse-8k", title: "Someone quote me 8K", tag: "Product" },
      { slug: "ryse-wait", title: "Wait, don't", tag: "Product" },
      { slug: "ryse-cost", title: "Why it costs so much", tag: "Product" },
    ],
  },
];

export const experience = [
  {
    years: "2025 → now",
    role: "Founder & Video Editor",
    place: "BeatFrame, YouTube",
    note: "26K subscribers, 29.2M views. Fully solo.",
  },
  {
    years: "2024 → 2025",
    role: "Freelance Video Editor",
    place: "Creative agency, US clients",
    note: "Reels for creator and coach brands.",
  },
  {
    years: "2023 → 2024",
    role: "Video Editor",
    place: "Story-content studio, Vietnam",
    note: "Narrated story videos for Miss Review (225K subscribers). 10+ videos per week.",
    link: { label: "Miss Review", href: "https://www.youtube.com/@Missreview102" },
  },
  {
    years: "2021 → 2023",
    role: "College diploma, Graphic Design",
    place: "FPT Polytechnic",
    note: "",
  },
];

export const skills = [
  "Long-form YouTube",
  "Reels / TikTok / Shorts",
  "Storytelling & pacing for retention",
  "Motion graphics & VFX",
  "Voiceover & sound design",
  "Captions",
];

export const tools = [
  "Premiere Pro",
  "After Effects",
  "CapCut",
  "Photoshop",
  "Illustrator",
  "AI voice tools",
];

export const socials = [
  { label: "YouTube / BeatFrame", href: "https://www.youtube.com/@Beatframe999" },
  { label: "YouTube / Miss Review", href: "https://www.youtube.com/@Missreview102" },
  { label: "Instagram / @27_aprjl", href: "https://www.instagram.com/27_aprjl/" },
  { label: "Threads / @27_aprjl", href: "https://www.threads.com/@27_aprjl" },
  { label: "Bashiri Smith on IG", href: "https://www.instagram.com/bashi_fuirkashi/reels/" },
  { label: "Justin Phan on IG", href: "https://www.instagram.com/justinphans/" },
];

export type Locale = "en" | "vi";

export type PortfolioLabels = {
  language: string;
  vietnamese: string;
  english: string;
  work: string;
  about: string;
  contact: string;
  available: string;
  selectedWork: string;
  hoverHint: string;
  experience: string;
  whatIDo: string;
  tools: string;
  madeIn: string;
  play: string;
  stop: string;
  clickForSound: string;
  seek: string;
  soundOn: string;
  soundOff: string;
};

export type PortfolioContent = {
  profile: typeof profile;
  stats: typeof stats;
  ticker: typeof ticker;
  work: typeof work;
  experience: typeof experience;
  skills: typeof skills;
  tools: typeof tools;
  socials: typeof socials;
  labels: PortfolioLabels;
};

const enLabels: PortfolioLabels = {
  language: "Language",
  vietnamese: "Tiếng Việt",
  english: "English",
  work: "Work",
  about: "About",
  contact: "Contact",
  available: "Available for remote work",
  selectedWork: "Selected work",
  hoverHint: "Hover to preview. Click for sound.",
  experience: "Experience",
  whatIDo: "What I do",
  tools: "Tools",
  madeIn: "Made in Da Nang",
  play: "Play",
  stop: "Stop",
  clickForSound: "Click for sound",
  seek: "Seek video",
  soundOn: "Turn sound on",
  soundOff: "Turn sound off",
};

export const localizedContent: Record<Locale, PortfolioContent> = {
  en: { profile, stats, ticker, work, experience, skills, tools, socials, labels: enLabels },
  vi: {
    profile: {
      ...profile,
      location: "Đà Nẵng, Việt Nam",
      workMode: "Làm việc từ xa",
      intro:
        "Tôi xây dựng kênh YouTube từ 0 đến 29,2 triệu lượt xem và tự đảm nhiệm toàn bộ quy trình: ý tưởng, kịch bản, dựng, voice-over, âm thanh và phụ đề. Tôi cũng dựng Reels cho các thương hiệu creator tại Mỹ.",
    },
    stats: [
      { value: "29.2M", label: "lượt xem trên BeatFrame" },
      { value: "26K", label: "người đăng ký từ con số 0" },
      { value: "9.9M", label: "lượt xem video cao nhất" },
      { value: "181", label: "video tự sản xuất" },
    ],
    ticker: ["29.2M lượt xem", "26K người đăng ký", "Video top 9.9M", "181 video", "10+ video / tuần", "Creator tại Mỹ", "Premiere Pro", "After Effects"],
    work: [
      {
        id: "beatframe",
        title: "BeatFrame",
        meta: "YouTube · kênh cá nhân · 2025 → nay",
        description: "Kênh giải trí rap và âm nhạc bằng tiếng Anh. Xây dựng từ số 0, tự thực hiện toàn bộ: ý tưởng, kịch bản, dựng, voice-over, SFX và phụ đề.",
        link: { label: "youtube.com/@Beatframe999", href: "https://www.youtube.com/@Beatframe999" },
        videos: [
          { slug: "beatframe-eminem", title: "Eminem diss", tag: "Short" },
          { slug: "beatframe-kanye", title: "Kanye", tag: "Short" },
          { slug: "beatframe-travis", title: "Khoảnh khắc Travis Scott", tag: "Short" },
          { slug: "beatframe-kanye-taylor", title: "Kanye vs Taylor", tag: "Short" },
          { slug: "beatframe-eminem-mariah", title: "Eminem vs Mariah", tag: "Short" },
          { slug: "beatframe-kendrick-control", title: "Kendrick: \"Control\"", tag: "Short" },
        ],
      },
      {
        id: "history",
        title: "Video giải thích lịch sử",
        meta: "YouTube long-form · motion graphics · 2026",
        description:
          "Video giải thích lịch sử phong cách phim tài liệu: tập hoàn chỉnh 10 phút về sự sụp đổ của La Mã và phần mở đầu 2 phút về người Viking (cảnh minh họa, parallax, hiệu ứng thời tiết và ánh sáng, chữ chuyển động, bản đồ động), biểu đồ động và tư liệu lưu trữ cho câu chuyện lịch sử kinh doanh, cùng bản đồ giấy và cắt dán collage cho câu chuyện địa lý.",
        videos: [
          { slug: "history-fall-of-rome", title: "Sự sụp đổ của La Mã", tag: "Tập đầy đủ · 10 phút", orientation: "horizontal" },
          { slug: "history-vikings-2min", title: "Người Viking", tag: "Mở đầu · 2 phút", orientation: "horizontal" },
          { slug: "history-crash-1929", title: "Sụp đổ chứng khoán 1929", tag: "Phim tài liệu", orientation: "horizontal" },
          { slug: "history-louisiana-purchase", title: "Thương vụ Louisiana", tag: "Giải thích bản đồ", orientation: "horizontal" },
        ],
      },
      {
        id: "youtube-longform",
        title: "Video giải thích & tổng hợp YouTube",
        meta: "YouTube long-form · giải thích, faceless, tổng hợp · 2026",
        description:
          "Các bản dựng YouTube hoàn chỉnh ở nhiều định dạng: video 8 phút giải thích web-shooter của Spider-Man kết hợp cảnh phim và khung truyện tranh, video 8 phút dùng người que giải thích vì sao Android bỏ Face ID, video tổng hợp SNL có chú thích tên và phụ đề câu chốt, phần mở đầu phim tiểu sử Tom Platz phong cách điện ảnh, video faceless tiếng Đức về tự làm giếng, và video giải thích bằng hình ảnh về tàu cẩu Sleipnir.",
        videos: [
          { slug: "explainer-webshooters", title: "Web-shooter của Spider-Man", tag: "Giải thích · 8 phút", orientation: "horizontal" },
          { slug: "explainer-face-id", title: "Vì sao Android bỏ Face ID", tag: "Giải thích · 8 phút", orientation: "horizontal" },
          { slug: "snl-off-script", title: "SNL: khi diễn viên ra khỏi kịch bản", tag: "Tổng hợp", orientation: "horizontal" },
          { slug: "platz-s1", title: "Tom Platz", tag: "Phim tiểu sử", orientation: "horizontal" },
          { slug: "faceless-rammbrunnen", title: "Giếng đóng (tiếng Đức)", tag: "Faceless", orientation: "horizontal" },
          { slug: "explainer-sleipnir", title: "Sleipnir, tàu cẩu khổng lồ", tag: "Giải thích", orientation: "horizontal" },
        ],
      },
      {
        id: "motion-graphics",
        title: "Motion graphics",
        meta: "Video khóa học không lộ mặt · 2026",
        description:
          "Phần mở đầu khóa học online không lộ mặt, dựng hoàn toàn bằng motion graphics: giao diện mô phỏng, chữ chuyển động, timeline bài học và trạng thái tiến độ, khớp theo voice-over với bảng màu xanh chanh trên nền đen.",
        videos: [
          { slug: "motion-course-restructure", title: "Mở đầu khóa học online", tag: "Motion graphics", orientation: "horizontal" },
        ],
      },
      {
        id: "creators",
        title: "Reels cho creator Mỹ",
        meta: "Instagram · qua agency sáng tạo · 2024 → 2025",
        description: "Reels ngắn cho các thương hiệu creator và coach, gồm Bashiri Smith (207K followers Instagram) và Justin Phan.",
        videos: [
          { slug: "bashi-152", title: "Bashiri Smith", tag: "Reel" },
          { slug: "bashi-156", title: "Bashiri Smith", tag: "Reel" },
          { slug: "justin-biggest-month", title: "Justin Phan", tag: "Video", orientation: "horizontal" },
        ],
      },
      {
        id: "ai-higgsfield",
        title: "Video AI / Higgsfield",
        meta: "Video tạo bằng AI · Higgsfield · 2026",
        description:
          "Các video AI tiêu biểu tạo bằng Higgsfield: quảng cáo chuyển đổi hoàn chỉnh (drama phong cách người thật, quảng cáo kể chuyện kiểu Pixar và quảng cáo sức khỏe kiểu UGC, mỗi video đăng một hook), hook video ngắn và các tác phẩm kể chuyện hình ảnh dài hơn.",
        videos: [
          { slug: "drama-ad-pawn-shop", title: "Drama ad: tiệm cầm đồ", tag: "Drama AI · hook" },
          { slug: "song-ad-coroner", title: "Quảng cáo kiểu Pixar: bác sĩ pháp y", tag: "Quảng cáo AI · hook" },
          { slug: "ai-ad-toenail", title: "Quảng cáo AI: nấm móng chân", tag: "Quảng cáo AI · bản đầy đủ" },
          { slug: "ai-ad-hook-01", title: "Ad hook 01", tag: "Video AI" },
          { slug: "ai-ad-hook-02", title: "Ad hook 02", tag: "Video AI" },
          { slug: "ai-mwh-16", title: "MWH #16", tag: "Video AI" },
          { slug: "ai-mwh-17", title: "MWH #17", tag: "Video AI" },
          { slug: "ai-mwh-18", title: "MWH #18", tag: "Video AI" },
          { slug: "ai-mwh-19", title: "MWH #19", tag: "Video AI" },
        ],
      },
      {
        id: "car-planet-uk",
        title: "Car Planet UK",
        meta: "Dự án khách hàng · Instagram Reels · 2026",
        description: "Reels ngắn thực hiện cho Car Planet UK, tập trung giới thiệu xe bằng nhịp dựng nhanh, tối ưu cho mạng xã hội.",
        link: { label: "@carplanetuk trên Instagram", href: "https://www.instagram.com/carplanetuk/" },
        videos: [
          { slug: "carplanet-01", title: "Car Planet reel 01", tag: "Reel khách hàng" },
          { slug: "carplanet-02", title: "Car Planet reel 02", tag: "Reel khách hàng" },
          { slug: "carplanet-03", title: "Car Planet reel 03", tag: "Reel khách hàng" },
          { slug: "carplanet-04", title: "Car Planet reel 04", tag: "Reel khách hàng" },
          { slug: "carplanet-05", title: "Car Planet reel 05", tag: "Reel khách hàng" },
          { slug: "carplanet-06", title: "Car Planet reel 06", tag: "Reel khách hàng" },
        ],
      },
      {
        id: "talking-head",
        title: "Reels talking-head",
        meta: "Dự án khách hàng · qua agency sáng tạo · 2026",
        description:
          "Reels talking-head cho các creator lĩnh vực kinh doanh và sức khỏe, gồm Michael Argento và Natasha Zuvela: phụ đề động, đồ họa chuyển động và B-roll giữ nhịp cho thông điệp.",
        videos: [
          { slug: "argento-01", title: "Michael Argento: xếp hạng tài chính", tag: "Reel khách hàng" },
          { slug: "argento-02", title: "Michael Argento: tài chính doanh nghiệp 7-8 con số", tag: "Reel khách hàng" },
          { slug: "natasha-zuvela-01", title: "Natasha Zuvela", tag: "Reel khách hàng" },
        ],
      },
      {
        id: "tiktok-vn",
        title: "Talking-head TikTok tiếng Việt",
        meta: "TikTok · tiếng Việt · 2026",
        description:
          "Video talking-head kể chuyện bằng tiếng Việt: cắt gọn, phụ đề từng chữ, bình luận pop-up, B-roll và hình minh họa.",
        videos: [
          { slug: "tiktok-chong-no-co-bac", title: "Chồng nợ cờ bạc", tag: "Talking head" },
          { slug: "tiktok-phuc-phan-me-chong", title: "Phúc phần mẹ chồng ở con dâu", tag: "Talking head" },
          { slug: "tiktok-con-gai-tho-bo-me-de", title: "Con gái lấy chồng thờ bố mẹ đẻ", tag: "Talking head" },
        ],
      },
      {
        id: "viet-duc-home",
        title: "Việt Đức Home",
        meta: "Bất động sản & nội thất · TikTok / Reels · 2026",
        description:
          "Video ngắn cho nhà sản xuất cửa: tham quan xưởng với title card phong cách giấy, và video lắp đặt thực tế với chú thích kiểu HUD.",
        videos: [
          { slug: "vietduc-factory", title: "Tham quan xưởng", tag: "Video thương hiệu" },
          { slug: "vietduc-hud", title: "Lắp đặt thực tế, bản HUD", tag: "Video thương hiệu" },
        ],
      },
      {
        id: "ngoc-property",
        title: "Ngọc Property",
        meta: "Bất động sản · TikTok / Reels · 2026",
        description:
          "Video giải thích bất động sản cho chuyên viên tư vấn: cao tốc mới thay đổi nhu cầu khách sạn nhỏ ở Vũng Tàu ra sao. Bản đồ vệ tinh zoom kèm tuyến đường chuyển động, chữ động, B-roll trên xe và tại dự án, chỉnh màu từ footage log.",
        videos: [
          { slug: "vt01-cao-toc", title: "Cao tốc càng gần", tag: "Bất động sản" },
        ],
      },
      {
        id: "thu-cuc",
        title: "Bệnh viện Thu Cúc TCI",
        meta: "Y tế · TikTok / Reels · tiếng Việt · 2026",
        description:
          "Video bác sĩ giải thích về thoái hóa khớp gối cho bệnh viện: cắt talking-head, thẻ chú thích theo nhận diện thương hiệu cho từng ý chính, phụ đề từng chữ và B-roll thăm khám.",
        videos: [
          { slug: "thucuc-tham-kham", title: "Thăm khám khớp gối: 3 mục tiêu", tag: "Y tế" },
          { slug: "thucuc-bao-ton", title: "Điều trị bảo tồn", tag: "Y tế" },
          { slug: "thucuc-thuoc", title: "Thuốc chỉ kiểm soát triệu chứng", tag: "Y tế" },
        ],
      },
      {
        id: "thai-anh-dental",
        title: "Nha khoa Thái Anh",
        meta: "Nha khoa · quảng cáo Facebook · 4:5 · 2026",
        description:
          "Hai phiên bản quảng cáo Facebook 4:5 cho ưu đãi niềng răng của phòng khám nha khoa: một bản có banner ưu đãi cố định, một bản khung viền kem vàng với chú thích giá chuyển động, cả hai dựng theo voice-over.",
        videos: [
          { slug: "thaianh-banner", title: "Ưu đãi niềng răng, banner cố định", tag: "Quảng cáo Facebook", orientation: "portrait" },
          { slug: "thaianh-gold-frame", title: "Ưu đãi niềng răng, khung viền vàng", tag: "Quảng cáo Facebook", orientation: "portrait" },
        ],
      },
      {
        id: "vlog",
        title: "Vlog",
        meta: "Video dài · vlog YouTube · 2026",
        description:
          "Hai vlog dài: một vlog một ngày đời thường với chữ viết tay, và vlog du lịch Toronto 8 phút với B-roll thành phố, phụ đề nhỏ và đoạn kết dạng màn hình máy ảnh. Nhịp dựng và nhạc giúp video dài, tự nhiên vẫn dễ xem.",
        videos: [
          { slug: "vlog-toronto", title: "Vlog du lịch Toronto", tag: "Vlog · 8 phút", orientation: "horizontal" },
          { slug: "vlog-edit", title: "Vlog đời sống", tag: "Vlog", orientation: "horizontal" },
        ],
      },
      {
        id: "ads",
        title: "Quảng cáo & video sản phẩm",
        meta: "Dự án khách hàng · video ngắn",
        description: "Quảng cáo chuyển đổi trực tiếp, video sản phẩm và reels cho creator.",
        videos: [
          { slug: "fiesta-condom-ad", title: "Fiesta: rách bao thì làm gì", tag: "Quảng cáo TikTok" },
          { slug: "jic-duct-cleaning-ad", title: "J.I.C vệ sinh ống gió", tag: "Ad" },
          { slug: "archie-proof-ad", title: "Quảng cáo proof", tag: "Ad" },
          { slug: "archie-lead-form-ad", title: "Quảng cáo lead form", tag: "Ad" },
          { slug: "nikhil-1", title: "Creator reel", tag: "Reel" },
          { slug: "ryse-gadget", title: "Món gadget thú vị nhất", tag: "Sản phẩm" },
          { slug: "ryse-8k", title: "Báo giá tôi 8K", tag: "Sản phẩm" },
          { slug: "ryse-wait", title: "Khoan đã", tag: "Sản phẩm" },
          { slug: "ryse-cost", title: "Vì sao giá cao", tag: "Sản phẩm" },
        ],
      },
    ],
    experience: [
      { years: "2025 → nay", role: "Founder & Video Editor", place: "BeatFrame, YouTube", note: "26K người đăng ký, 29,2M lượt xem. Tự thực hiện toàn bộ." },
      { years: "2024 → 2025", role: "Freelance Video Editor", place: "Creative agency, khách hàng Mỹ", note: "Reels cho các thương hiệu creator và coach." },
      { years: "2023 → 2024", role: "Video Editor", place: "Studio nội dung kể chuyện, Việt Nam", note: "Video kể chuyện có voice-over cho Miss Review (225K người đăng ký). 10+ video mỗi tuần.", link: { label: "Miss Review", href: "https://www.youtube.com/@Missreview102" } },
      { years: "2021 → 2023", role: "Cao đẳng Thiết kế đồ họa", place: "FPT Polytechnic", note: "" },
    ],
    skills: ["YouTube long-form", "Reels / TikTok / Shorts", "Kể chuyện & nhịp dựng giữ chân người xem", "Motion graphics & VFX", "Voice-over & thiết kế âm thanh", "Phụ đề"],
    tools: ["Premiere Pro", "After Effects", "CapCut", "Photoshop", "Illustrator", "Công cụ AI voice"],
    socials,
    labels: {
      language: "Ngôn ngữ",
      vietnamese: "Tiếng Việt",
      english: "English",
      work: "Dự án",
      about: "Giới thiệu",
      contact: "Liên hệ",
      available: "Sẵn sàng làm việc từ xa",
      selectedWork: "Dự án tiêu biểu",
      hoverHint: "Di chuột để xem trước. Nhấn để bật tiếng.",
      experience: "Kinh nghiệm",
      whatIDo: "Tôi làm gì",
      tools: "Công cụ",
      madeIn: "Thực hiện tại Đà Nẵng",
      play: "Phát",
      stop: "Dừng",
      clickForSound: "Nhấn để bật tiếng",
      seek: "Tua video",
      soundOn: "Bật tiếng",
      soundOff: "Tắt tiếng",
    },
  },
};
