# A very loong webcast

A static, customizable webcast site built for GitHub Pages. No build tools or server are required.

## Publish

GitHub Pages publishes the site directly from a repository branch, at `https://haymayia.github.io/webcast/`. In **Settings → Pages → Build and deployment**, select **Deploy from a branch**, then select the publishing branch and `/ (root)`. GitHub Pages serves static files only; it does not run a backend.

## Customize

- Edit `config.js` to set the title, status, description, cover image and alt text, and a direct browser-playable video URL (such as MP4 or WebM). The temporary placeholder uses the video ID in `youtubeVideoId`; set a direct video URL when the broadcast is ready (it takes precedence). GitHub Pages does not provide a live streaming server.
- Edit `index.html` for text and `style.css` for layout, colors, and typography.
- Visitors can choose their appearance, accent color, text size, shape, layout, typeface, player size, and cover image fit. Their choices are stored locally in their browser.

The original Google Sites page exposed the title and unconfirmed status, but its embedded content was not accessible as page text during migration. If there is additional content in those embeds, it will need to be supplied separately to preserve it.
