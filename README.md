# amofrad.github.io
Personal academic website, published at https://alimofrad.com.

## Google Analytics 4

The web stream uses Measurement ID `G-QH09NEZTQ5`.

The shared `analytics.js` script runs on the production HTTPS domain only. Set
`measurementId` to the public `G-…` ID from the site's GA4 web stream to enable it.
A blank ID leaves analytics and its preference controls disabled. Local previews
never load the Google tag.

Visitors choose whether to enable analytics. The tag loads only after acceptance;
choices are remembered for 180 days. The footer lets visitors change their choice.
Declining clears GA cookies, disables collection, and reloads an active tag out of
the page. The privacy notice is in `privacy.html`. Google signals and advertising
personalization are disabled in the tag configuration.

### GA4 property setup

1. Use a web stream for `https://alimofrad.com`.
2. In **Admin → Data streams → the website stream → Enhanced measurement**, keep
   **Page views**, **Outbound clicks**, and **File downloads** enabled. No extra
   custom click handler is needed: GA4 reports PDF link clicks as `file_download`
   and external links as `click`. A PDF click does not prove the file was read;
   opening a PDF directly cannot run the site's tag.
3. Leave Google signals, user-provided data collection, and advertising features
   disabled. The site doesn't send a User-ID or custom personal information.
4. Publish the site, visit it in a fresh browser session, accept analytics, and
   check **Reports → Realtime**. Test a CV link and an outbound paper link. Regular
   reports can take longer to populate. A consent banner or content blocker can
   prevent tag detection in automated installation checks.

Only visits that allow analytics and successfully load the tag are counted.
Analytics starts after installation; it cannot reconstruct earlier traffic.
Approximate location reports do not expose individual visitors' raw IP addresses.

Google's setup guide: https://support.google.com/analytics/answer/9304153
Enhanced measurement: https://support.google.com/analytics/answer/9216061
