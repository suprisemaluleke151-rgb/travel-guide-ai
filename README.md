# Travel Guide

A static, responsive travel-planning prototype. It needs no build step and can be published on GitHub Pages or another static host.

## Included

- Destination guide cards, trip budget sketch and interest-based ideas.
- Flight, hotel and map searches that hand off to Google Travel and Maps.
- A reference currency-rate lookup, device-saved checklist and downloadable offline trip card.
- A book-and-plane app icon, privacy notice, and an offline app shell.
- Hidden Google AdSense placements, disabled until an approved publisher account, slot IDs and consent setup are provided.

The AI assistant and travel-brand partnerships are on hold. The website does not send trip details to an AI service. Booking links are searches, not in-app reservations or affiliate links.

## Publish the static app with GitHub Pages

1. Create a GitHub repository and upload all files in this project, including `api/`, `privacy.html`, `launch.css`, `ads.js`, `ads-config.js`, `icon.svg`, `manifest.webmanifest` and `service-worker.js`.
2. Open repository **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder, then save.
5. Use the URL shown in the Pages settings. Offline app-shell caching works after the first visit over HTTPS.

The existing `/api` source is retained for later, but GitHub Pages will not run it. No OpenAI key or paid API is needed for this static launch.

## Google AdSense setup (not active)

The two ad placements stay hidden until all of these are done:

1. Create an AdSense account, add this site, and wait for Google to approve it.
2. Create ad units and copy your publisher ID (`ca-pub-…`) and slot IDs.
3. Configure a Google-certified consent message/CMP for the audiences and ad types you plan to serve. Google requires a certified CMP integrated with TCF when personalized ads are served in the EEA, UK or Switzerland.
4. Update `privacy.html` to reflect the enabled advertising and consent behavior. Add the exact publisher and slot IDs to `ads-config.js`, then set `enabled` and `consentConfigured` to `true`. Add the publisher's `ads.txt` line at the site root if AdSense requests it.
5. Republish and verify through your AdSense account that the ads and consent message behave correctly.

Do not use another publisher's IDs or guess these values. An AdSense account requires original content and a good visitor experience; Google reviews sites before serving ads. This prototype may need more original destination content before approval. Empty ad slots make no money.

References: [AdSense site readiness](https://support.google.com/adsense/answer/7299563), [Google consent requirements](https://support.google.com/adsense/answer/13554116), [publisher ID and ads.txt](https://support.google.com/adsense/answer/12171612).

## Current limits

- Destination notes are a small curated starter set. Budget rates are generic ZAR placeholders and exclude flights, insurance, visas, taxes and personal spending.
- Currency conversion uses published reference rates; a bank or card provider may use a different rate and add fees. The last fetched rate is saved locally for offline use.
- Flight and hotel actions open provider searches. They do not track referrals or earn commissions until an approved affiliate program replaces them with its links.
- Checklist items are general prompts, not official immigration, medical or safety advice. Confirm current information with official authorities and providers.
- Checklist ticks, the offline trip card and the last currency rate are stored in local browser storage. Downloaded trip cards are plain text and are not encrypted. Do not save secrets there.
- AI and partner API code are intentionally inactive. The AI code has no key in the repository and is not part of the GitHub Pages runtime.
