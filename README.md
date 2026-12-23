# Midnight Run

**[Watch Midnight Run](https://outrunfilms.github.io/midnight-run/) · [Download the source and seven 4K wallpapers](https://github.com/OutrunFilms/midnight-run/archive/refs/heads/main.zip)**

[![The Levin and the RX-7 passing Tokyo Tower and Rainbow Bridge under a full moon](artwork/01-tokyo-bay.png)](https://outrunfilms.github.io/midnight-run/)

Eight cars, seven stops across Japan. The cars swap places and the scenery shuffles on every lap. Look for a sleeping cat at the hillside shop.

## Play it offline

Unzip the download and open **index.html** in a browser. Everything runs locally. Turn your phone sideways for the widest view.

- Tap the picture or press **Space** to pause and resume.
- Press **F** for full screen where supported.
- Pause for the download link.

## Wallpapers

Each image is a 3840 × 2160 PNG. Open the image and save it at full size.

[Tokyo Bay](artwork/01-tokyo-bay.png) · [Mount Fuji](artwork/02-mount-fuji.png) · [Fuji Speedway](artwork/03-fuji-speedway.png) · [Kyoto](artwork/04-kyoto.png) · [Shibuya Crossing](artwork/05-shibuya-crossing.png) · [Daikoku PA](artwork/06-daikoku-pa.png) · [Hillside 7-Eleven](artwork/07-hillside-7-eleven.png)

## Under the bonnet

The complete animation and editable pixel art live in [index.html](index.html). The browser draws the cars and scenery on a 640 × 360 canvas. Search for `var garage=` to find the cars, `function scenery()` for the locations and `function render(` for the animation.

To make a different wallpaper, edit the shot times and car numbers in [render-artwork.cjs](render-artwork.cjs). With Node.js installed, run the following in this folder. This optional step replaces the seven PNGs in `artwork/`.

```sh
npm install --no-save @napi-rs/canvas
node render-artwork.cjs
```

**Al Clark / Outrun Films**
