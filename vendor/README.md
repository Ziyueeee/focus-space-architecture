UI SDK @ui-sdk/core and @ui-sdk/web 0.1.0-beta.17; bundled with esbuild 0.28.2.
Entries: sdk/cta-controls.js (button, inline dialog). Official web.css scoped to ui-button and the contextual dialog to preserve existing controls; MIT license included.
Local bundle avoids CDN requirements. Rebuild using these pinned packages and esbuild --bundle --format=iife --minify --outfile=vendor/ui-sdk.js sdk/cta-controls.js.
