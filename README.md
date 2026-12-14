# Dotcom Savvy Marketing – Our Work (portfolio site)

A static website (no build step) for GitHub Pages.

## Put it online
1. Create a new GitHub repository (for example `dotcomsavvy-work`).
2. Upload everything in this folder (`index.html`, `data.js`, `assets/`).
3. Go to **Settings → Pages**, choose **Deploy from a branch → main → / (root)**, and save.
4. Your site appears at `https://<your-username>.github.io/<repo-name>/`.

## Add each client's logo
Save the logo as a PNG in `assets/logos/`, named exactly like the Instagram handle, for example `assets/logos/ecmotors_manjeri.png`.
Until a logo is added, the site shows a coloured monogram.

## Add insights and best videos
Open `data.js` and fill the numbers for each client:

```js
{ handle: "ecmotors_manjeri", name: "EC Motors, Manjeri", category: "Automobile",
  insights: { followers: 12500, posts: 240, avgViews: 18000, reach: 96000, engagement: 4.2 },
  videos: [
    { title: "Showroom reel",      url: "https://www.instagram.com/reel/XXXXXXXX/", views: 182000 },
    { title: "Offer announcement", url: "https://www.instagram.com/reel/YYYYYYYY/", views: 96500 },
    { title: "Delivery day",       url: "https://www.instagram.com/reel/ZZZZZZZZ/", views: 54000 }
  ] }
```

- Videos are sorted by views automatically; the top 3 are shown and the best one gets a **TOP VIDEO** badge.
- Leave a number as `null` to hide it. Add `thumb: "assets/thumbs/name.jpg"` to a video to show a cover image.
- Insights such as reach and engagement come from each page's Instagram Professional dashboard or Meta Business Suite.
- The top banner numbers (clients, industries, combined followers, best video views) update by themselves.
