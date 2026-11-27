# اسکیل ادیت ویدئوی فارسی (persian-video)

یه اسکیل رایگان که به ایجنت هوش مصنوعی‌تون یاد می‌ده ویدئوی **فارسی** رو با HyperFrames ادیت کنه:
حروف چسبیده و راست‌به‌چپ، زیرنویس هم‌زمان با صدا با املای درست، بدون اعراب روی صفحه، یه سیستم طراحی برند که
یه بار با مصاحبه ساخته می‌شه، و هر یادداشت شما که به یه قانون تاریخ‌دار تبدیل می‌شه تا دیگه تکرار نشه.

با **Antigravity**، **Claude Code** و **Codex** کار می‌کنه.

ساختهٔ کانال [Mr MP | هوش مصنوعی و کسب‌وکار](https://www.youtube.com/@MrMpAI).

## نصب

اول این‌ها رو خودتون نصب کنین (این‌طوری سهمیهٔ ایجنت سر نصب هدر نمی‌ره):

- [Node.js](https://nodejs.org) نسخهٔ ۲۲ یا جدیدتر
- [FFmpeg](https://ffmpeg.org) (روی ویندوز: `winget install Gyan.FFmpeg`)

بعد توی پوشهٔ پروژه‌تون:

```
npx skills add heygen-com/hyperframes
npx skills add Mrmppro/persian-video-skill
```

## استفاده

۱. به ایجنت بگین: «با من مصاحبه کن و سیستم طراحی کانالم رو بساز.»
۲. صدا (`voice.wav`)، متن (`script.txt`) و تصویرهاتون (`assets/`) رو توی پوشه بذارین و بگین:
   «این ویدئو رو با سیستم طراحی کانال ادیت کن. هر جا شک داشتی از من بپرس، حدس نزن.»
۳. یادداشت‌هاتون رو با زمان بدین: «۰:۱۴ متن کوچیکه». ایجنت فقط همون تیکه رو درست می‌کنه و یادداشت رو به `RULES.md` اضافه می‌کنه.

## چی توشه

| فایل | کارش |
|---|---|
| `skills/persian-video/SKILL.md` | دستورالعمل اصلی |
| `references/persian-text.md` | راست‌به‌چپ، فونت، چسبیدن حروف، اعراب، نیم‌فاصله، عددها |
| `references/captions.md` | زیرنویس: زمان از ترنسکریپت، املا از متن |
| `references/brand-interview.md` | مصاحبهٔ برند در دو دور |
| `references/notes-to-rules.md` | تبدیل یادداشت به قانون |
| `scripts/check-persian.mjs` | چک خودکار: اعراب، ی و ک عربی، rtl، فونت، فاصلهٔ حروف |
| `fonts/` | فونت وزیرمتن (لایسنس OFL) |

---

**English:** a free skill that teaches an AI agent (Antigravity, Claude Code, Codex) to edit Persian videos with
[HyperFrames](https://github.com/heygen-com/hyperframes): right-to-left text that joins, captions with correct
spelling, no diacritics on screen, a brand built by interview, and notes saved as dated rules.

MIT licence. Vazirmatn font: SIL Open Font Licence (`fonts/OFL.txt`).
