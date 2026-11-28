# persian-video: اسکیل رایگان ادیت ویدئوی فارسی با هوش مصنوعی

<p align="center"><img src="docs/test-shahnameh.jpg" alt="Claude Code (left) and Antigravity (right), same Persian prompt" width="900"></p>

یه اسکیل رایگان که به ایجنت هوش مصنوعی‌تون یاد می‌ده ویدئوی **فارسی** رو با [HyperFrames](https://github.com/heygen-com/hyperframes) ادیت کنه:

- حروفِ چسبیده و راست‌به‌چپ، با فونت فارسی داخل خود پروژه
- زیرنویسِ هم‌زمان با صدا، با املای درست (زمان از صدا، املا از متن)
- بدونِ اعراب روی صفحه، با نیم‌فاصله و ی و ک فارسی
- سیستمِ طراحی کانال که یه بار با مصاحبه ساخته می‌شه
- هر یادداشتِ شما یه قانونِ تاریخ‌دار می‌شه، تا اون اشتباه دیگه تکرار نشه
- یه چکِ خودکار که قبل از رندر، اشتباه‌های فارسی رو پیدا می‌کنه

با **Antigravity**، **Claude Code** و **Codex** کار می‌کنه. ساختهٔ کانال [Mr MP | هوش مصنوعی و کسب‌وکار](https://www.youtube.com/@MrMpAI).

> اگه به کارتون اومد، به این ریپازیتوری ⭐ ستاره بدین و برای کسی که ویدئو می‌سازه بفرستین.

## نصب

اول این دو تا رو خودتون نصب کنین (این‌طوری سهمیهٔ ایجنت سرِ نصب هدر نمی‌ره):

- [Node.js](https://nodejs.org) نسخهٔ ۲۲ یا جدیدتر
- [FFmpeg](https://ffmpeg.org) (روی ویندوز: `winget install Gyan.FFmpeg`)

بعد توی پوشهٔ پروژه‌تون:

```
npx skills add heygen-com/hyperframes
npx skills add Mrmppro/persian-video-skill
```

## استفاده، در سه پیام

**۱. برند (یه بار برای همیشه):**
```
با من مصاحبه کن و سیستم طراحی کانالم رو بساز. گزینه‌ها رو قابل کلیک بده.
```

**۲. ادیت:** صدا (`voice.wav`)، متن (`script.txt`) و تصویرها (`assets/`) رو توی پوشه بذارین و بگین:
```
صدای این ویدئو رو گذاشتم، با سیستم طراحی کانال ادیتش کن. هر جا شک داشتی از من بپرس، حدس نزن.
```

**۳. یادداشت با زمان:**
```
۰:۱۴ نوشته کوچیکه. ۰:۲۸ صدا پریده. فقط همین‌ها رو درست کن و به RULES.md اضافه‌شون کن.
```

یه نمونهٔ کامل و تست‌شده (داستان رستم و سهراب، با فایل برند و پرامپت دقیق) توی [`examples/shahnameh`](examples/shahnameh) هست.

## چی توشه

| فایل | کارش |
|---|---|
| `skills/persian-video/SKILL.md` | دستورالعمل اصلی |
| `references/persian-text.md` | راست‌به‌چپ، فونت، چسبیدن حروف، اعراب، نیم‌فاصله، عددها |
| `references/captions.md` | زیرنویس: زمان از ترنسکریپت، املا از متن |
| `references/brand-interview.md` | مصاحبهٔ برند در دو دور |
| `references/notes-to-rules.md` | تبدیل یادداشت به قانون |
| `templates/brand.md`, `templates/RULES.md` | قالب فایل برند و قانون‌ها |
| `scripts/check-persian.mjs` | چک خودکار: اعراب، ی و ک عربی، rtl، فونت، فاصلهٔ حروف |
| `fonts/` | فونت وزیرمتن (لایسنس OFL) |
| `examples/` | نمونه‌های تست‌شده |

چکِ فارسی رو هر وقت خواستین خودتون هم اجرا کنین:
```
node .agents/skills/persian-video/scripts/check-persian.mjs .
```
(مسیر بسته به ایجنتتون ممکنه `.claude/skills/...` باشه.)

## قابلیت‌های بعدی

این نسخهٔ اوله. قابلیتی که می‌خواین رو توی [Issues](https://github.com/Mrmppro/persian-video-skill/issues) یا زیر ویدئوی کانال بنویسین: ساخت انیمیشن، Short و ریلز خودکار، تامنیل و عنوان، موزیک و افکت، ادیت فیلم جلوی دوربین. هر کدوم بیشتر خواسته بشه، اول همون اضافه می‌شه.

---

**English:** a free skill that teaches an AI agent (Antigravity, Claude Code, Codex) to edit Persian (Farsi) videos with
[HyperFrames](https://github.com/heygen-com/hyperframes): right-to-left text that joins, captions with correct spelling, no
diacritics on screen, a brand built by interview, notes saved as dated rules, and an automatic Persian check before render.
Install: `npx skills add heygen-com/hyperframes` then `npx skills add Mrmppro/persian-video-skill`.

MIT licence. Vazirmatn font: SIL Open Font Licence (`skills/persian-video/fonts/OFL.txt`).
