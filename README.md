# Animation Skills

**A public, agent-friendly reference for animation, motion, and visual storytelling.** This repository is intended for people and AI agents who need practical motion patterns, implementation guidance, and a carefully sourced path from a visual idea to working animation or AI-assisted illustration.

**Maintainer:** RaminSangsefidi<br>
**Research snapshot:** 2026-12-08

> **خلاصه:** این مخزن برای یادگیری و پیاده‌سازی انیمیشن با کد و کمک هوش مصنوعی ساخته شده است. بخش نخست دربارهٔ حرکت‌های انیمیشن است؛ سه بخش مستقل دیگر به بازطراحی فایل‌های کاربر، طراحی زیرنویس و تصویرسازی AI می‌پردازند.

## بخش‌های مخزن

این جدول، بخش‌های محتوایی مخزن را نشان می‌دهد؛ منظور از «بخش» پوشه/ماژول آموزشی است، نه شاخهٔ Git.

| بخش | هدف |
| --- | --- |
| [**حرکت‌های انیمیشن**](skills/animation-motions/SKILL.md) | بخش نخست و اولویت اصلی: انتخاب نوع حرکت، محرک، زمان‌بندی، easing، توالی، انتقال حالت، حرکت دوبعدی/سه‌بعدی و نمونه‌های کدنویسی قابل‌تطبیق. مرجع Reanimation در [این راهنما](skills/animation-motions/reanimation-reference.md) توضیح داده شده است. |
| [**بازطراحی فایل‌های کاربر**](skills/file-redesign/SKILL.md) | بررسی فایل و هدف کاربر، حفظ محتوا و فایل اصلی، بازطراحی محدود و قابل‌برگشت و اعتبارسنجی نتیجه؛ همراه با [قالب brief](skills/file-redesign/templates/redesign-brief.md). |
| [**طراحی زیرنویس**](skills/subtitle-design/SKILL.md) | راهنمای عملی زمان‌بندی، شکست سطر، خوانایی، تایپوگرافی، زیرنویس واژه‌به‌واژه، حرکت متن و خروجی‌های رایج ویدئویی. |
| [**تصویرسازی AI و روایت بصری**](skills/ai-illustration/SKILL.md) | مسیر داستان‌محور از هدف عاطفی و shot list تا نور/ترکیب‌بندی، توجه بصری، نقد انسانی، استوری‌بورد، animatic و کاربرد مسئولانهٔ ابزارهای تصویرساز؛ همراه با [رفرنس‌ها](references/README.md) و [راهنمای حقوق تصویر و حریم خصوصی](docs/legal/image-rights-and-privacy.md). |

### مسیر یادگیری تصویرسازی و روایت بصری

داستان و هدف عاطفی ← shot list و دوربین/نور/ترکیب‌بندی ← بررسی محتاطانهٔ توجه بصری ← ارزیابی زیبایی‌شناختی و نقد انسانی ← استوری‌بورد، بازخورد و animatic ← هدایت سبک و تصویرسازی AI.

پوشهٔ [رفرنس‌های بصری](references/README.md) راهنما و مطالعات شماتیک اصیل برای عکس، بنر، فریم ویدیو و استوری‌بورد دارد؛ عکس شخص ثالث یا still فیلم در آن بسته‌بندی نشده است. [راهنمای حقوق و حریم خصوصی](docs/legal/image-rights-and-privacy.md) آموزشی است و جایگزین مشاورهٔ حقوقی نیست. فهرست‌های پژوهشی ۳۰ مخزن انیمیشن و ۵۰ مخزن زیرنویس در ادامهٔ همین README حفظ شده‌اند.

## استفاده توسط دستیارهای هوش مصنوعی

راهنماهای Markdown این مخزن برای ابزارهای مختلف قابل‌استفاده‌اند؛ اما بارگذاری خودکار فایل‌های راهنما به محیط و تنظیمات همان ابزار بستگی دارد و نباید فرض شود که همهٔ چت‌بات‌ها خودکار تمام فایل‌ها را می‌خوانند.

| ابزار | روش استفادهٔ قابل‌اتکا |
| --- | --- |
| **Claude Code** | از [`CLAUDE.md`](CLAUDE.md) شروع می‌کند؛ آن فایل agent را به [`AGENTS.md`](AGENTS.md) و راهنمای متناسب با کار ارجاع می‌دهد. |
| **ChatGPT** | [`AGENTS.md`](AGENTS.md) و راهنمای مهارت مرتبط را به Project/agent/workspace اضافه کنید یا همراه درخواست ارائه کنید؛ [پرامپت قابل‌کپی](docs/agents/portable-prompt.md) برای ابزارهایی که فایل‌ها را خودکار نمی‌خوانند آماده است. |
| **DeepSeek** | در IDE یا agent متصل به مخزن، [`AGENTS.md`](AGENTS.md) و فایل مهارت مرتبط را به instructions/context اضافه کنید؛ [پرامپت قابل‌کپی](docs/agents/portable-prompt.md) راهنمای شروع است. خود مدل به‌تنهایی تضمین نمی‌کند که فایل‌های مخزن را ببیند. |
| **OpenAI Codex** | [`AGENTS.md`](AGENTS.md) راهنمای canonical مخزن است؛ از agent بخواهید پیش از تغییر کد، بخش مرتبط را هم بخواند. |
| **Gemini CLI** | [`GEMINI.md`](GEMINI.md) آن را به راهنمای اصلی و مهارت مرتبط ارجاع می‌دهد. |
| **Cursor و GitHub Copilot** | از [قانون Cursor](.cursor/rules/animation-skills.mdc) و [دستورالعمل Copilot](.github/copilot-instructions.md) استفاده می‌شود؛ رفتار auto-discovery به محیط و تنظیمات ابزار بستگی دارد. |

**قاعدهٔ استفاده:** پیش از تولید انیمیشن، راهنمای مربوط به همان نوع کار و نمونهٔ نزدیک را بررسی کنید؛ تا جای ممکن از دانش و الگوهای همین مخزن استفاده کنید، اما هیچ الگو را کورکورانه کپی نکنید. راهنما را با چارچوب، پلتفرم، هدف طراحی، دسترس‌پذیری و محدودیت‌های درخواست تطبیق دهید.

## پژوهش حرکت و انیمیشن: ۳۰ مخزن

فهرست زیر از مخازن عمومی GitHub و توضیحات/مستندات عمومی آن‌ها برای ساخت نقشهٔ یادگیری حرکت تهیه شده است. این‌ها **منابع مطالعه** هستند، نه وابستگی‌های اجباری و نه تأیید کیفیت یا امنیت هر مخزن. اولویت، انتقال ایده‌ها و روش‌هاست؛ کد، تصویر یا دارایی را بدون بررسی مجوز همان مخزن کپی نکنید.

| # | مخزن | موضوع و نکتهٔ قابل‌آموزش |
| ---: | --- | --- |
| 1 | [aarthificial/reanimation](https://github.com/aarthificial/reanimation) | مرجع آغازین این پروژه: انیماتور Unity برای انیمیشن سنتیِ cel/sprite؛ نمودار درختی برای انتخاب حرکت، به‌همراه حرکت‌های موقت، کنترل درصدی، override و event. مجوز اعلام‌شدهٔ مخزن MIT است؛ در صورت برداشتن کد، متن مجوز و حق‌نشر آن باید حفظ شود. |
| 2 | [3b1b/manim](https://github.com/3b1b/manim) | صحنه‌سازی انیمیشن توضیحی با Python؛ برای تبدیل یک ایده به صحنه، زمان‌بندی مرحله‌ای و حرکت دوربین. |
| 3 | [greensock/GSAP](https://github.com/greensock/GSAP) | timelineهای دقیق، توالی و stagger؛ مناسب یادگیری کنترل زمان‌بندی و حرکت‌های وب. |
| 4 | [motiondivision/motion](https://github.com/motiondivision/motion) | انیمیشن‌های declarative برای React و JavaScript؛ انتقال ورود/خروج، layout و تعامل. |
| 5 | [juliangarnier/anime](https://github.com/juliangarnier/anime) | موتور JavaScript برای keyframe، easing و timeline روی DOM و SVG. |
| 6 | [motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas) | ساخت ویدئوی توضیحی با کد؛ سازمان‌دهی صحنه‌ها، زمان‌بندی و همگام‌سازی متن/تصویر. |
| 7 | [theatre-js/theatre](https://github.com/theatre-js/theatre) | ابزار طراحی motion برای وب؛ مطالعهٔ keyframe، timeline و گردش کار بصری/کدی. |
| 8 | [remotion-dev/remotion](https://github.com/remotion-dev/remotion) | تولید ویدئو به‌صورت برنامه‌نویسی با React؛ مفید برای صحنه‌های frame-based و خروجی قابل‌تکرار. |
| 9 | [animate-css/animate.css](https://github.com/animate-css/animate.css) | مجموعهٔ حرکت‌های CSS آماده؛ برای مقایسهٔ الگوهای ورود، خروج و تاکید، نه استفادهٔ بی‌هدف از presetها. |
| 10 | [cssanimation/css-animation-101](https://github.com/cssanimation/css-animation-101) | آموزش مفاهیم پایهٔ CSS animation، keyframes و timing؛ مرجع یادگیری مرحله‌ای. |
| 11 | [Popmotion/popmotion](https://github.com/Popmotion/popmotion) | primitiveهای composable برای tween، spring و تعامل؛ مناسب فهمیدن اجزای سازندهٔ حرکت. |
| 12 | [pmndrs/react-spring](https://github.com/pmndrs/react-spring) | حرکت مبتنی بر spring برای React؛ مطالعهٔ پیوستگی، physics و انتقال میان مقدارها. |
| 13 | [software-mansion/react-native-reanimated](https://github.com/software-mansion/react-native-reanimated) | انیمیشن React Native و اجرای حرکت نزدیک به UI/native thread؛ همراه با الگوهای gesture و تعامل. |
| 14 | [airbnb/lottie-web](https://github.com/airbnb/lottie-web) | نمایش انیمیشن‌های Lottie در وب؛ مطالعهٔ مرز میان طراحی موشن و runtime. |
| 15 | [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | راهنمای motion برای agentها؛ timing، easing، choreography و اصول انیمیشن سازگارشده برای UI. |
| 16 | [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) | صحنه‌های Three.js با React؛ برای یادگیری ساختار صحنه و به‌روزرسانی حرکت سه‌بعدی. |
| 17 | [mrdoob/three.js](https://github.com/mrdoob/three.js) | کتابخانهٔ سه‌بعدی وب؛ مرجع animation mixer، keyframe، دوربین و صحنه. |
| 18 | [pixijs/pixijs](https://github.com/pixijs/pixijs) | renderer دوبعدی وب؛ برای sprite، texture animation و جلوه‌های تعاملی. |
| 19 | [konvajs/konva](https://github.com/konvajs/konva) | scene graph برای Canvas؛ حرکت، transform و تعامل روی عناصر گرافیکی. |
| 20 | [svgdotjs/svg.js](https://github.com/svgdotjs/svg.js) | ساخت، دستکاری و متحرک‌سازی SVG؛ مناسب حرکت‌های برداری سبک. |
| 21 | [mojs/mojs](https://github.com/mojs/mojs) | ابزار motion graphics وب؛ شکل‌ها، burstها و توالی جلوه‌ها. |
| 22 | [tweenjs/tween.js](https://github.com/tweenjs/tween.js) | موتور tween مستقل؛ برای فهم interpolation، easing و به‌روزرسانی مقدارها. |
| 23 | [formkit/auto-animate](https://github.com/formkit/auto-animate) | انتقال خودکار تغییرات layout در رابط کاربری؛ نمونه‌ای از حرکت کم‌هزینه و محدود به نیاز. |
| 24 | [barbajs/barba](https://github.com/barbajs/barba) | الگوهای انتقال بین صفحه‌ها و چرخهٔ عمر route در وب. |
| 25 | [swup/swup](https://github.com/swup/swup) | انتقال صفحه برای وب‌سایت‌های server-rendered؛ بررسی هماهنگی حرکت با ناوبری. |
| 26 | [jlmakes/scrollreveal](https://github.com/jlmakes/scrollreveal) | الگوهای ظاهرشدن هنگام اسکرول؛ برای محرک scroll و کنترل شدت حرکت. |
| 27 | [oblador/react-native-animatable](https://github.com/oblador/react-native-animatable) | مجموعهٔ حرکت‌های declarative برای React Native؛ برای بررسی API و presetهای موبایل. |
| 28 | [sghall/react-move](https://github.com/sghall/react-move) | انیمیشن داده‌محور React؛ برای اتصال تغییر داده به transitionهای قابل‌ترکیب. |
| 29 | [ibelick/motion-primitives](https://github.com/ibelick/motion-primitives) | مجموعهٔ componentهای متحرک React؛ برای تحلیل حرکت در UIهای قابل‌استفادهٔ مجدد. |
| 30 | [Glazzes/reanimated2-animations](https://github.com/Glazzes/reanimated2-animations) | نمونه‌های React Native Reanimated با توضیح تکنیک‌ها؛ برای مطالعهٔ gesture، تعامل و پیاده‌سازی موبایل. |

### برداشت اولیه از Reanimation

`aarthificial/reanimation` یک کتابخانهٔ Unity برای انیمیشن سنتیِ مبتنی بر cel است؛ بنابراین مرجع مستقیمی برای همهٔ فناوری‌های این مخزن نیست. ارزش اصلی آن برای بخش حرکت، تفکیک حرکت‌ها و انتقال‌ها در یک نمودار، پشتیبانی از حرکت موقت/درصدی، overrideها و eventهاست. این مفاهیم باید با نیاز پروژه و چارچوب انتخابی بازتفسیر شوند. [راهنمای انتقال این ایده‌ها](skills/animation-motions/reanimation-reference.md) مشخص می‌کند چه چیزی را می‌توان آموخت و چه چیزی نباید کورکورانه کپی شود. در این مخزن کد یا asset آن پروژه کپی نشده است.

## پژوهش طراحی و پیاده‌سازی زیرنویس: ۵۰ مخزن

این فهرست، طراحی زیرنویس را به کل زنجیرهٔ کار گسترش می‌دهد: ویرایش و تایپوگرافی، مدل داده و renderer، زمان‌بندی و هم‌ترازی گفتار، و ساخت کپشن‌های متحرک. راهنمای اجرایی این بخش در [`skills/subtitle-design/SKILL.md`](skills/subtitle-design/SKILL.md) و prompt قابل‌استفاده برای ابزارهای چت در [`docs/agents/portable-prompt.md`](docs/agents/portable-prompt.md) قرار دارد. مخازن برای **مطالعه و مقایسه** فهرست شده‌اند؛ وضعیت نگهداری و مجوز هر مورد ممکن است تغییر کند.

| # | مخزن | حوزه و نکتهٔ قابل‌آموزش |
| ---: | --- | --- |
| 1 | [SubtitleEdit/subtitleedit](https://github.com/SubtitleEdit/subtitleedit) | مرجع گستردهٔ ویرایش زیرنویس؛ مطالعهٔ گردش کار ویرایش، کنترل خطا و پشتیبانی از قالب‌ها. |
| 2 | [TypesettingTools/Aegisub](https://github.com/TypesettingTools/Aegisub) | ویرایش پیشرفته و typesetting؛ مفاهیم قالب ASS، جای‌گذاری و کنترل ظاهر. |
| 3 | [maxrd2/SubtitleComposer](https://github.com/maxrd2/SubtitleComposer) | ویرایشگر Qt/KDE؛ مطالعهٔ تعامل با متن و timeline. |
| 4 | [URUWorks/TeroSubtitler](https://github.com/URUWorks/TeroSubtitler) | ویرایشگر چندسکویی؛ بررسی ابزارهای ویرایش و مدیریت زیرنویس. |
| 5 | [otsaloma/gaupol](https://github.com/otsaloma/gaupol) | ویرایش فایل‌های زیرنویس متنی؛ نمونه‌ای برای ویرایش سطر و زمان. |
| 6 | [subtitleeditor/subtitleeditor](https://github.com/subtitleeditor/subtitleeditor) | ابزار GTK برای ساخت و ویرایش؛ بررسی گردش کار دسکتاپ. |
| 7 | [patui/Nosub](https://github.com/patui/Nosub) | ویرایشگر C++؛ منبعی برای مقایسهٔ ابزارهای جدیدتر و تجربهٔ کاربری. |
| 8 | [bubblesub/bubblesub](https://github.com/bubblesub/bubblesub) | ویرایشگر extensible برای ASS در Linux؛ مفید برای بررسی نیازهای typesetting. |
| 9 | [tin2tin/Subtitle_Editor](https://github.com/tin2tin/Subtitle_Editor) | اتصال به Blender VSE؛ import/export، transcription و تغییر گروهی سبک متن. |
| 10 | [BYU-ARCLITE/subtitle-timeline-editor](https://github.com/BYU-ARCLITE/subtitle-timeline-editor) | رابط شبیه timeline تدوین ویدئو برای افزودن زیرنویس به صدا/تصویر. |
| 11 | [laubonghaudoi/subtitle-editor](https://github.com/laubonghaudoi/subtitle-editor) | ویرایشگر مبتنی بر وب؛ مرجع تجربهٔ کاربری بدون نصب نرم‌افزار دسکتاپ. |
| 12 | [pepri/subtitles-editor](https://github.com/pepri/subtitles-editor) | افزونهٔ VS Code برای فایل SRT؛ بررسی ابزارهای ویرایش در محیط توسعه. |
| 13 | [b8mi/subtitle-studio](https://github.com/b8mi/subtitle-studio) | timeline بصری، ویرایش timestamp، اعتبارسنجی و undo/redo. |
| 14 | [dotslashgabut/lyricseditor](https://github.com/dotslashgabut/lyricseditor) | زمان‌بندی واژه‌ای برای lyrics و زیرنویس؛ مناسب مطالعهٔ تدوین دقیق متن با صدا. |
| 15 | [x007xyz/flycut-caption](https://github.com/x007xyz/flycut-caption) | component React برای ویرایش بصری زیرنویس و اتصال به تشخیص گفتار. |
| 16 | [libass/libass](https://github.com/libass/libass) | renderer قابل‌حمل ASS/SSA؛ مرجع فنی برای style و رندر دقیق زیرنویس. |
| 17 | [libass/JavascriptSubtitlesOctopus](https://github.com/libass/JavascriptSubtitlesOctopus) | نمایش زیرنویس ASS در JavaScript/وب؛ مطالعهٔ سازگاری ویژگی‌های ASS در مرورگر. |
| 18 | [weizhenye/ASS](https://github.com/weizhenye/ASS) | renderer سبک ASS در JavaScript؛ بررسی پیاده‌سازی متن زمان‌دار در وب. |
| 19 | [gsantiago/subtitle.js](https://github.com/gsantiago/subtitle.js) | parse و دستکاری streamهای زیرنویس؛ جداسازی داده از نمایش. |
| 20 | [tkarabela/pysubs2](https://github.com/tkarabela/pysubs2) | کتابخانهٔ Python برای ویرایش فایل و تبدیل قالب‌ها. |
| 21 | [cdown/srt](https://github.com/cdown/srt) | parse، اصلاح و ساخت فایل SRT؛ نمونه‌ای برای pipeline دادهٔ زیرنویس. |
| 22 | [asticode/go-astisub](https://github.com/asticode/go-astisub) | مدیریت چند قالب از جمله SRT، SSA/ASS، TTML و WebVTT. |
| 23 | [videojs/video.js](https://github.com/videojs/video.js) | چارچوب player؛ مطالعهٔ ادغام track و کنترل زیرنویس در پخش‌کننده. |
| 24 | [zhw2590582/ArtPlayer](https://github.com/zhw2590582/ArtPlayer) | player وب؛ بررسی تجربهٔ پخش و اتصال زیرنویس به ویدئو. |
| 25 | [smacke/ffsubsync](https://github.com/smacke/ffsubsync) | هم‌زمان‌سازی خودکار زیرنویس با ویدئو؛ برای کنترل drift زمانی. |
| 26 | [kaegi/alass](https://github.com/kaegi/alass) | هم‌ترازی زیرنویس مستقل از زبان؛ مطالعهٔ اصلاح اختلاف زمان. |
| 27 | [sc0ty/subsync](https://github.com/sc0ty/subsync) | همگام‌سازی بر پایهٔ گفتار؛ مرجع دیگری برای اصلاح timing. |
| 28 | [denizsafak/AutoSubSync](https://github.com/denizsafak/AutoSubSync) | ابزار همگام‌سازی خودکار؛ بررسی ورودی/خروجی و workflow اصلاح زمان. |
| 29 | [openai/whisper](https://github.com/openai/whisper) | تشخیص گفتار چندزبانه برای تولید پیش‌نویس transcript؛ متن خام نیاز به بازبینی دارد. |
| 30 | [SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper) | پیاده‌سازی سریع‌تر Whisper؛ برای مطالعهٔ اجرای transcription محلی. |
| 31 | [m-bain/whisperX](https://github.com/m-bain/whisperX) | timestamp واژه‌ای و diarization؛ پایه‌ای برای کپشن‌های همگام با گفتار. |
| 32 | [linto-ai/whisper-timestamped](https://github.com/linto-ai/whisper-timestamped) | timestamp واژه‌ای و confidence؛ مفید برای طراحی و بازبینی زمان‌بندی. |
| 33 | [jhj0517/Whisper-WebUI](https://github.com/jhj0517/Whisper-WebUI) | رابط وب برای مدل Whisper و کار با زیرنویس؛ الگوی تعامل با تنظیمات مدل. |
| 34 | [YaoFANGUK/video-subtitle-generator](https://github.com/YaoFANGUK/video-subtitle-generator) | تولید محلی زیرنویس از صوت/ویدئو؛ بررسی مسیر ASR تا فایل خروجی. |
| 35 | [YaoFANGUK/video-subtitle-extractor](https://github.com/YaoFANGUK/video-subtitle-extractor) | OCR برای استخراج زیرنویس hardcoded؛ ورودی قابل استفاده برای بازطراحی/بازنویسی. |
| 36 | [francozanardi/pycaps](https://github.com/francozanardi/pycaps) | ساخت زیرنویس ویدئویی متحرک با Python و CSS؛ منبع مستقیم برای تفکیک محتوا از style. |
| 37 | [francozanardi/tscaps](https://github.com/francozanardi/tscaps) | تدوین و رندر متن، کپشن و گرافیک با HTML/CSS/JS؛ بررسی رویکرد مبتنی بر وب و کد. |
| 38 | [nicolaigaina/ai-video-captions](https://github.com/nicolaigaina/ai-video-captions) | کپشن‌های متحرک واژه‌ای و چند سبک؛ مقایسهٔ karaoke، تاکید و خروجی ویدئو. |
| 39 | [Vibha-Ramprakash/claude-caption-styles](https://github.com/Vibha-Ramprakash/claude-caption-styles) | نمونه‌های style کپشن متحرک برای ویدئوهای کوتاه؛ بررسی بسته‌بندی الگو برای agent. |
| 40 | [leogaudin/opencaptions](https://github.com/leogaudin/opencaptions) | کپشن متحرک واژه‌به‌واژه؛ مطالعهٔ رندر محلی و همگام‌سازی. |
| 41 | [neutral-Stage/remotion-captioneer](https://github.com/neutral-Stage/remotion-captioneer) | componentهای کپشن متحرک برای Remotion با همگام‌سازی واژه‌ای. |
| 42 | [muneebkhan08/Capite](https://github.com/muneebkhan08/Capite) | کپشن واژه‌زمان‌دار با styleهای متنوع و خروجی MP4/SRT/VTT/ASS. |
| 43 | [sebetancurch/auto-caption](https://github.com/sebetancurch/auto-caption) | caption karaoke، timestampهای Whisper و خروجی ASS/FFmpeg؛ مطالعهٔ مسیر render. |
| 44 | [glenwrhodes/KillerSubtitles](https://github.com/glenwrhodes/KillerSubtitles) | زیرنویس متحرک واژه‌به‌واژه با outline؛ بررسی تاکید و خوانایی روی تصویر. |
| 45 | [oriastanjung/caption-your-video](https://github.com/oriastanjung/caption-your-video) | تولید کپشن متحرک با زمان‌بندی محلی و رندر ویدئو؛ مطالعهٔ workflow یک‌مرحله‌ای. |
| 46 | [geeklee/srt-whiteboard-animation](https://github.com/geeklee/srt-whiteboard-animation) | تبدیل SRT به انیمیشن دست‌نویس whiteboard؛ بررسی حرکت قلم و آشکارسازی تدریجی. |
| 47 | [remotion-dev/remotion](https://github.com/remotion-dev/remotion) | رندر برنامه‌نویسی‌شدهٔ ویدئو با React؛ پایه‌ای برای componentهای subtitle و خروجی frame-based. |
| 48 | [mifi/editly](https://github.com/mifi/editly) | تدوین ویدئو به شکل declarative؛ برای بررسی ترکیب لایه‌ها و overlay زمان‌دار. |
| 49 | [Huanshere/VideoLingo](https://github.com/Huanshere/VideoLingo) | برش، ترجمه و هم‌ترازی زیرنویس به‌همراه dubbing؛ مطالعهٔ workflow چندمرحله‌ای. |
| 50 | [WEIFENG2333/VideoCaptioner](https://github.com/WEIFENG2333/VideoCaptioner) | ابزار مبتنی بر LLM برای تولید، بخش‌بندی، اصلاح و ترجمهٔ زیرنویس؛ بررسی گردش کار بازبینی انسانی. |

## اصول استفاده از منابع

1. از مخزن مرجع فقط همان چیزی را بیاموزید که با مسئلهٔ کاربر و فناوری انتخابی ارتباط دارد.
2. پیش از استفادهٔ مستقیم از کد، فونت، تصویر یا asset، مجوز و attribution همان پروژه را بررسی کنید؛ جدول بالا به معنای انتقال مجوز نیست.
3. برای هر خروجی، توضیح دهید چرا نوع حرکت، timing، easing، قالب زیرنویس و روش رندر انتخاب شده‌اند.
4. نمونه‌ها را با دسترس‌پذیری، کاهش حرکت (`prefers-reduced-motion`)، خوانایی، safe area، زبان و جهت نوشتار سازگار کنید.
5. اولویت با نتیجهٔ قابل‌فهم، قابل‌ویرایش و قابل‌نگهداری است؛ جلوهٔ بیشتر همیشه طراحی بهتر نیست.
