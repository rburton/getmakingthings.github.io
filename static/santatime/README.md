# Santa Hotline website

Moved here on 2026-12-10 from the `santahotlineapp` repo (santahotlineapp.com). Served at
https://getmakingthings.com/santatime/. No build step: five HTML files with inline styles, plus `assets/`.

```
index.html        Home: the six video-call characters, Talk to Santa, privacy summary.
                  App Store links go to https://apps.apple.com/app/6755404824 (app ID 6755404824)
privacy.html      Privacy policy. The app's Privacy sheet still loads https://santahotlineapp.com/privacy.html
                  and https://santahotlineapp.com/tos.html, so keep those in step until the app points here
tos.html          Terms of Use
support.html      Support and FAQ
disclaimers.html  Disclaimers
assets/img/*.jpg  Character headshots (640 px) and the North Pole background, cut from the old site's PNGs
assets/img/app-icon.jpg, assets/apple-touch-icon.png, assets/favicon.png
                  Cut from the shipping app icon (the clay Santa, 1.3.1)
```

Links between pages are relative, so the folder works under any path.

The icons change only when the app icon does:

```bash
ICON=../../../SantaTime/SantaTime/Assets.xcassets/AppIcon.appiconset/AppIcon.png
sips -s format jpeg -s formatOptions 85 -Z 512 $ICON --out assets/img/app-icon.jpg
sips -Z 180 $ICON --out assets/apple-touch-icon.png
sips -Z 64  $ICON --out assets/favicon.png
```

## Facts the copy depends on

From the SantaTime repo's CLAUDE.md. If the app changes, these pages change with it:

- **Free download, one $1.99 one-time unlock** (`to.version.SantaTime.fullaccess`) behind the parental gate.
  No in-app cancel; refunds go through Apple.
- **Video calls**: six characters (Santa, Mrs. Claus, Henry the Elf, Reindeer, Santa's Helpers, Flurry the Snowman).
- **Talk to Santa**: iPhone 15 Pro and later (8 GB), about 1.2 GB free for the one-time download, then offline.
  Names, wish lists and voice samples (up to 4 children) stay on the device; no audio or transcripts are stored.
- **Wording**: since the 1.3.0 Guideline 1.1 rejection, don't call Talk to Santa "live", "AI", "chat" or a
  "real conversation", and don't market "every reply is checked" or "tricky topics" (App Review can follow the
  support URL here).
- **Company**: Making Things LLC, support@getmakingthings.com.
