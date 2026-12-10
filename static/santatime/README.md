# Santa Hotline website

Moved here on 2026-12-10 from the `santahotlineapp` repo. Served at https://getmakingthings.com/santatime/ and
https://santahotlineapp.com/. No build step: five HTML files with inline styles, plus `assets/`.

```
index.html        Home: hero with Santa's greeting video, the six friends waving, Talk to Santa, the grown-ups'
                  wish list, how it works, the 9 App Store screenshots, safety, price, parents' questions.
                  App Store links go to https://apps.apple.com/app/id6755404824. No web fonts, no requests
                  to anyone else; one small script (gallery arrows, snow, play the waving clips on screen)
privacy.html      Privacy policy. The app's Privacy sheet loads https://santahotlineapp.com/privacy.html
                  and /tos.html: santahotlineapp.com serves a copy of this folder (see below)
tos.html, support.html, disclaimers.html
assets/img/store/01-09.jpg   The live 1.3.0 App Store set (SantaTime marketing/screenshots/2026-11-29-resubmit), 540 px
assets/img/screens/*.jpg     Raw app captures from that set's source/assets, 600 px
assets/video/*.mp4           santa-call: santa-greeting-2 (12 s, cropped to drop the Veo mark, 432 px, no audio);
                             <friend>-waving: the app's waving clips at 360 px; posters in assets/img/*-waving.jpg
assets/img/og.jpg            1200x630 share image; assets/img/kid.jpg is the store set's kid photo
assets/img/app-icon.jpg, assets/apple-touch-icon.png, assets/favicon.png
                  Cut from the shipping app icon (the clay Santa, 1.3.1)
```

## santahotlineapp.com

The `santahotlineapp` repo (GitHub Pages, CNAME santahotlineapp.com) serves the same pages. This folder is
the source: after changing it, copy it over and push both.

```bash
rsync -a --delete --exclude README.md --exclude CNAME --exclude .git --exclude .gitignore \
  ./ ../../../santahotlineapp/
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
