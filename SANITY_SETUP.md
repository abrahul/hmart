# HMART Sanity CMS setup - Free plan

The website is fully wired for Sanity's Free plan, but a Sanity project must be created in the HMART account before the CMS can be used. No paid Sanity feature is required, and no credentials or tokens are committed to this repository.

> **Free-plan requirements:** Keep the dataset public, use no more than the two included webhooks, and remember that human users who edit or publish must have the **Administrator** role. Sanity's human **Editor** role is a Growth-plan feature.

## 1. Create the Sanity project

1. Sign in at `https://www.sanity.io/manage` and create a project for **HMART Building Solutions**.
2. Create or use the `production` dataset and set its visibility to **Public**. The Free plan does not support private datasets after any introductory Growth trial ends.
3. Add `http://localhost:3000` and the eventual Vercel URL to **API > CORS origins**. Enable credentials so authenticated Studio sessions work.
4. Invite the client under **Members** and assign the **Administrator** role. On the Free plan, **Viewer** is read-only and cannot edit or publish; Administrator is the only human role that can manage content.
5. If Sanity starts the project with a temporary Growth trial, do not depend on private datasets, Editor, Developer or Contributor roles. These are not retained when the project returns to Free.

## 2. Configure local environment variables

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SANITY_PROJECT_ID`: project ID from Sanity Manage.
- `NEXT_PUBLIC_SANITY_DATASET`: normally `production`.
- `NEXT_PUBLIC_SANITY_API_VERSION`: keep the provided fixed date unless the API is intentionally upgraded.
- `NEXT_PUBLIC_SITE_URL`: local URL in development and the canonical website URL in hosting.
- `SANITY_API_READ_TOKEN`: leave empty because the Free-plan dataset is public.
- `SANITY_API_WRITE_TOKEN`: a read/write API token used only for the one-time migration and optional workflow test. API-token roles are separate from human member roles, and read/write tokens are available on the Free plan. Do not add it to Vercel after migration unless a server process genuinely needs it.
- `SANITY_REVALIDATE_SECRET`: a long random secret shared only by the deployment and the signed Sanity webhook.

## 3. Migrate the current website content

Run:

```powershell
npm run sanity:seed
```

The command uploads the transparent HMART logo, all source-site product images and current illustrative page photography. It creates site settings, seven page documents, services, roofing/cladding products, construction products and gallery images. It creates no blog posts because the source blog is empty. Running it again updates the same seeded document IDs instead of duplicating content.

## 4. Open Studio and edit

Run `npm run dev`, then open `http://localhost:3000/studio`. Sanity prompts the user to log in; there is no custom password system or separate database.

To publish a change:

1. Choose a page, product, service, video, gallery image, site settings or blog post.
2. Edit the fields, main photo and alternative text. Products can also contain multiple ordered images under **Additional photos**; drag them to change their website order.
3. Click **Publish**. Drafts are not shown on the public site.
4. To remove a published item without deleting it, enable **Hide from website** and publish. To return a document to draft-only state, use Sanity's **Unpublish** action.

Products, services, videos and gallery images are ordered by dragging them up or down in their Studio lists. Page sections can also be reordered by dragging them in their array.

### Choose a website theme

**Site settings > Website design** controls layout, typography, spacing, buttons and card shapes. Choose **HMART Signature** (the existing design), **Minimal Studio**, **Industrial Bold**, **Editorial**, or **Soft Contemporary** using the illustrated preview cards. The home hero and category layouts change, while typography and component treatments apply across the public pages. Mobile layouts adapt automatically. Existing settings without a design retain HMART Signature.

Open **Site settings > Website theme**. Choose a palette from the dropdown or click one of the visual preview cards, then click **Publish**. The palette applies to all public pages, including navigation, buttons, backgrounds, product cards, contact forms and the footer. Photos, logos, content and page layouts stay the same.

Design and color are independent: 5 designs × 10 palettes give 50 combinations. Publish Site settings to apply both. The existing `siteSettings` webhook handles design changes too; no new webhook, content migration or reseeding is required.

The 10 themes are **Heritage** (the original look), **Ocean Blue**, **Forest Green**, **Sandstone**, **Graphite**, **Clay & Copper**, **Coastal Teal**, **Burgundy**, **Indigo**, and **Olive & Gold**. Existing documents without a theme use Heritage; no content migration or reseeding is needed. Selecting a theme saves a draft until you publish. This changes the website palette, not the Studio interface.

The existing `siteSettings` webhook refreshes the theme after publishing. Without the webhook, the cached website refreshes within the existing one-hour cache window; reload the website after it refreshes to see the change. Deploy this code first so the new field and website styles are available.

To add a video, open **Videos**, create a document, paste its YouTube URL, choose **Roofing Materials**, **Construction Materials** or **Gallery**, and publish. Return to the Videos list and drag it into the desired position. Gallery videos and photos each use the order of their corresponding Studio list. The site accepts standard YouTube watch, share, Shorts and embed URLs. Videos use privacy-enhanced YouTube embeds and never autoplay.

## 5. Make published edits refresh the website

In **Sanity Manage > API > Webhooks**, create a webhook with:

- URL: `https://YOUR-DEPLOYMENT.example/api/revalidate`
- Dataset: `production`
- Trigger on: create, update and delete
- Filter: `_type in ["siteSettings", "pageContent", "service", "roofingProduct", "constructionProduct", "video", "galleryImage", "blogPost"]`
- HTTP method: POST
- Secret: exactly the same value as `SANITY_REVALIDATE_SECRET`
- Enable the webhook/signature option

This uses one of the two GROQ-powered webhooks included with the Free plan. No second webhook is required for this website.

The endpoint verifies Sanity's cryptographic signature against the raw request body. Missing, malformed or forged signatures return `401`; if no secret is configured the endpoint returns `503`. A valid event immediately expires the shared Sanity cache and invalidates the root site layout, which covers every public route (including Gallery and individual blog posts). The next visitor waits for fresh published content from the Content Lake API. A one-hour ISR fallback is also configured in case a webhook delivery is delayed.

After publishing a test change, open the webhook's **Attempts log** from its three-dot menu in Sanity Manage. The latest delivery must return `200` with `"ok": true`. A `401` means the webhook secret differs from Vercel's `SANITY_REVALIDATE_SECRET`; a `503` means that variable is missing from the Production environment. After changing a Vercel environment variable, redeploy the Production deployment because environment changes do not alter an already-built deployment.

## 6. Verify the full publish workflow

With the environment variables configured, run:

```powershell
npm run sanity:test-workflow
```

This creates a temporary service draft, uploads a photo, publishes it, verifies the published query, edits and republishes it, unpublishes it, verifies that it disappears, and cleans up the test document and asset. To test the website revalidation endpoint too, set `SANITY_WORKFLOW_TEST_URL` to a running local or preview deployment URL and ensure its `SANITY_REVALIDATE_SECRET` matches.

## 7. Local checks

```powershell
npm run typecheck
npm run build
npm run dev
```

The interactive browser audit can run against a started server:

```powershell
$env:PREVIEW_URL='http://localhost:3000'
npm run verify:site
```

It checks all seven routes at 1440px and 390px, horizontal overflow, mobile navigation, material filtering, product-to-enquiry prefill and WhatsApp message review.

Run `npm run verify:themes` against the same started server to check all 10 palettes on desktop and mobile, default handling, key text contrast pairs, inherited button/footer colors and horizontal overflow. This test applies palettes locally in the browser; it does not publish or modify CMS content.

Run `npm run verify:designs` to check the five designs across the public routes at desktop, tablet and mobile sizes, their distinct hero layouts, mobile navigation and all 50 design/palette combinations. Screenshots are saved under `.next/verification/designs`. These checks also leave CMS content unchanged.

## 8. Free-plan limits to monitor

The current Free plan is suitable for this website, but the project administrator should occasionally check **Sanity Manage > Usage**. The main included limits are:

- 20 user seats
- 2 public datasets
- 10,000 documents
- 2 GROQ-powered webhooks
- 1,000,000 API CDN requests per month
- 250,000 uncached API requests per month
- 100 GB of assets and 100 GB of bandwidth

Free projects do not incur automatic overage charges. When a hard limit is reached, the affected operation can be blocked until usage resets, content is removed or the project is upgraded. Vercel hosting and domain costs are separate from Sanity.
