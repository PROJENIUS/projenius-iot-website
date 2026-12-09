# Website R&D Analysis

**Review date:** 2 December 2026  
**Scope:** Static code and configuration review of the public website, public API, admin dashboard, and admin API in this workspace. The report does not inspect local credential values or verify a deployed environment, live database, mail delivery, or browser rendering.

## 1. Executive summary

This is a React/Vite website for children's IoT and technology learning, backed by two Express/MongoDB services and a separate React admin application. The public website has a multi-page, component-based marketing experience and several data-driven sections. The admin service includes JWT authentication, staff permissions, content management, enquiry handling, notifications, and media uploads.

**Overall assessment: viable MVP, not production-ready without configuration and content-flow fixes.** The original review identified several P1 implementation gaps. A follow-up implementation now addresses the pricing contract, product CMS/storefront connection, and ambiguous enquiry submission described below. Production configuration, legal/privacy content, media persistence, SEO, and automated coverage remain open.

1. The public pricing table now uses the stored `title` and `description`; `duration` is available in both backend schemas and the admin form.
2. The public kit catalog now consumes `/api/products`, and the authenticated admin has a product manager and staff permission for maintaining listings and detail specifications.
3. Enquiry submission now reports API success or failure in the form and does not open WhatsApp automatically. Child name and age are optional; a missing production API URL is surfaced as an error.
4. The admin backend requires bootstrap and JWT environment variables that are absent from its `.env.example`. The setup guide still describes an older API-key/no-login admin flow.
5. Privacy and Terms pages explicitly contain placeholder text, while the enquiry flow collects parent and child details.

The public and admin frontend production builds both pass. No automated test or lint scripts are defined in the inspected package manifests.

## 2. System architecture

| Application | Stack | Responsibility |
|---|---|---|
| Public frontend | React 18, React Router 6, Vite 5, Lucide | Public marketing pages, course discovery, enquiries, blog, pricing, kits/projects, WhatsApp actions |
| Public backend | Express 4, Mongoose 8, Zod dependency, Nodemailer/Resend | Public content APIs, enquiry/review submissions, WhatsApp-click notifications, legacy key-protected content administration |
| Admin frontend | React 18, React Router 7, Vite 5 | Super Admin/staff login, dashboard, content editing, enquiries, reviews, permissions |
| Admin backend | Express 4, Mongoose 8, JWT, bcryptjs, Multer | Current authenticated admin API, staff access control, uploads, content CRUD |
| Database | MongoDB via Mongoose | Shared named collections for courses, products, blogs, pricing, projects, reviews, enquiries, and notifications |

There is no root `package.json`; each frontend/backend is a separate install/run/build unit. The admin frontend uses `/api/admin` as its default API base and provides a Vite proxy for local development. Its deployment proxy is in `admin-frontend/api/admin/[...path].js`.

The workspace has **two separate admin API implementations**:

- `website-backend/src/routes/admin.js` is protected by `x-admin-key`.
- `admin-backend/src/routes/admin.js` is the current JWT-based API used by the admin frontend.

Both use similarly named MongoDB models/collections, but the older API and setup guide make it unclear which service is canonical. The current admin UI routes to login and uses JWT sessions; this does not match the setup guide's description of an admin dashboard with no login.

## 3. Public website and data flows

### Public routes

The public app routes in `website-frontend/src/App.jsx` cover:

- `/` — home
- `/about`
- `/products` and `/products/:slug`
- `/courses` and `/courses/:courseId`
- `/pricing`
- `/faqs`
- `/contact`
- `/privacy`, `/terms`, `/help`, `/help/:slug`, and the not-found route

The UI uses shared navigation/footer, page-level components, individual CSS files, and global reveal/scroll animations. Several data sections include loading/error/empty states and the reveal system checks the reduced-motion preference.

### API-backed surfaces

The public backend exposes:

| Public resource | API | Current use |
|---|---|---|
| Courses | `GET /api/courses` | Home course cards and course detail data |
| Blogs | `GET /api/blogs`, `GET /api/blogs/:slug` | API remains available, but the public Blog page/routes have been removed |
| Pricing | `GET /api/pricing` | Pricing table |
| Projects | `GET /api/projects` | Project Lab and project showcase |
| Reviews/testimonials | `GET /api/reviews`, `GET /api/testimonials` | Home and product-page testimonial views |
| Enquiries | `POST /api/enquiries` | Contact form; stores enquiry, creates notification, attempts email |
| Reviews | `POST /api/reviews` | Public review submission, pending approval |
| WhatsApp clicks | `POST /api/whatsapp-click` | Records a click notification; does not confirm a message was sent |
| Products | `GET /api/products`, `GET /api/products/:slug` | Public catalog, home-page featured kits, and product detail page |

The frontend's `usePublicContent` hook normalizes the configured API URL, handles aborts/errors, and expects list-shaped data. Production requires `VITE_API_BASE_URL` to be set for dynamic content.

### Static and CMS-managed content

Courses, blogs, pricing, projects, and approved reviews have database-backed API paths. Many brand/marketing sections, FAQ copy, course detail curriculum, and workshop/gallery content remain hard-coded or asset-backed. The workshop gallery is embedded in Products & Kits; therefore the CMS does not currently control every public content surface.

## 4. Admin capabilities

The current admin UI provides Super Admin and staff sign-in, forced first-login password changes, overview metrics, and routes for:

- Courses
- Blogs
- Pricing
- Products & kits
- Projects
- Student testimonials
- Enquiries
- Notifications
- Reviews
- Staff/permissions and security settings (Super Admin only)

The backend adds product CRUD and image/video upload endpoints. Staff receive page permissions; the backend checks them for API requests. Super Admin and staff passwords are bcrypt-hashed, JWTs expire after eight hours, and token-version checks support session revocation. Login attempts are rate-limited.

The uploaded files are stored on local disk under `admin-backend/uploads`. The `MediaPage` component attempts to save records through `POST /api/admin/media`, but there is no corresponding route in the current admin backend and the page is not registered in the current app router. `MediaPicker` does use the implemented `/media/upload` endpoint.

## 5. Verified findings and recommendations

| Priority | Finding | Impact and recommended action |
|---|---|---|
| **P1 — addressed** | **Pricing field mismatch.** The public table maps `title` and `description` from the API, and `duration` is now represented in the admin form and both schemas. | Verify pricing records in the live database and confirm the intended display for every configured plan. |
| **P1 — addressed** | **Products are connected end-to-end.** The public catalog and home-page feature section fetch published products; product detail pages expose age range, application, components, and specifications; the authenticated admin can create, edit, publish, and delete products. | Exercise create/edit/publish and product detail flows against the deployed API and MongoDB before release. |
| **P1 — addressed** | **Contact submission has one clear outcome.** The form displays an inline success/error state after the API response and no longer opens WhatsApp automatically. Child name and age are optional, and optional age is validated only when supplied. | Verify submission, persistence, duplicate prevention, and notification/email outcomes against the live API. |
| **P1 — mitigated** | **Production contact API configuration.** The form no longer falls back to localhost in production and presents the configuration failure to the visitor. | Configure `VITE_API_BASE_URL` for production; the frontend and backend must still be deployed with compatible origins. |
| **P1** | **Admin setup template is incomplete.** `admin-backend/src/server.js` requires `SUPER_ADMIN_EMAIL`, `ADMIN_JWT_SECRET`, and `STAFF_JWT_SECRET`; initial Super Admin creation also requires `SUPER_ADMIN_INITIAL_PASSWORD`. These are absent from `admin-backend/.env.example`. | A fresh setup using the example template cannot start the current admin service. Document and validate all required variables in the example/setup instructions. |
| **P1** | **Privacy and Terms are placeholders.** `website-frontend/src/pages/Legal/Legal.jsx` explicitly says both pages must be replaced with approved text. | The form collects parent/child names, child age, phone, email, course interest, and message. Publish an approved privacy notice (purpose, retention, access, contact and relevant third parties) and terms before collecting real enquiries. |
| **P2** | **Two admin APIs and stale setup documentation.** `README-SETUP.md` describes an API-key/no-login dashboard, while the current `admin-frontend/src/App.jsx` and `admin-backend` implement login/JWT. The API-key middleware belongs to the older public backend routes; the current admin backend's normal route auth is JWT. | Operators may deploy/configure the wrong service or assume the key is the current admin's authentication mechanism. Select one supported admin service, update setup/API documentation, and retire or clearly isolate the legacy route set. |
| **P2** | **Environment examples do not fully align across services.** The older `website-backend` admin routes use `ADMIN_API_KEY`, but its example does not list it. The admin frontend's proxy expects `ADMIN_API_KEY`, while the admin backend also requires JWT/bootstrap variables. | Separate deployment configuration is easy to misconfigure. Maintain one documented variable table per service and distinguish legacy API-key settings from current JWT settings. |
| **P2** | **Brand naming is inconsistent.** HTML/site config use “IoT Web”; public components and messages use “TechSprout Kids” and “ProJenius/ProJenius Kids”. | Trust, search snippets, email/WhatsApp messages, and admin identity can appear to refer to different businesses. Choose one canonical brand and audit visible text, page titles, message templates, and metadata. |
| **P2** | **Large images increase transfer cost.** The successful production build emits several PNGs around 1.5–2.4 MB, including hero/learning images. The build output also contains a large CSS bundle (about 375 kB before gzip). | First-load performance may suffer, especially on mobile. Re-encode large photographs/illustrations to appropriately sized WebP/AVIF, use responsive image sizes, and review duplicated/global CSS. |
| **P2** | **SEO is mostly a single-page baseline.** The public HTML has a generic title and description; route-specific metadata is not evident in the inspected app. | Search/social previews can be generic, and client-rendered route content is less discoverable than pre-rendered pages. Add per-route title/description/canonical/social metadata and evaluate prerender/SSR for public landing/content pages. |
| **P2** | **No automated test/lint scripts are defined in the four package manifests.** The frontend builds pass, but endpoint integration, auth, form behavior, and CMS field mapping are not covered by a repository test command. | Regressions in important journeys can pass production builds. Add focused tests for the contact-to-enquiry flow, public/admin field contracts, and auth/permission boundaries; add a CI build for all four apps. |
| **P3** | **Content management is only partial.** Many homepage/marketing sections, FAQ answers, kit catalog entries, and workshop assets are static. | Content updates may require code changes even where an admin content workflow is expected. Decide which sections must be CMS-managed and document the rest as deliberately static. |
| **P3** | **Media persistence is local-disk based and the library page is incomplete.** Uploads are stored on the server filesystem; a media-library save endpoint is not present in the current backend. | Local files may not be durable or shared across instances/serverless deployments, and the media-library UI call will fail if exposed. Use managed object storage for production uploads and either implement or remove the unfinished media library. |

## 6. Security, privacy, and operations notes

### Positive controls observed

- Helmet, CORS allowlists, JSON body limits, and API rate limiting are configured in both backends.
- Admin login has a separate rate limiter.
- Admin accounts use bcrypt password hashes; JWT signing secrets are required to be at least 32 bytes and distinct.
- Staff permissions are checked server-side, not only hidden in the UI.
- Public reviews are not published until approved.
- The root ignore rules exclude `.env` files and build/dependency directories.

### Production checks still needed

- Verify HTTPS, exact production origin allowlists, secret rotation, least-privilege MongoDB credentials, and database backups.
- Confirm public submissions are rate-limited appropriately for abuse/spam and that enquiry access/retention is defined.
- Use durable object storage and explicit upload quotas/monitoring if uploads are enabled in production.
- Keep admin access limited to trusted identities and review the browser token-storage threat model; the current frontend stores JWTs in `sessionStorage`.
- Validate actual delivery and failure monitoring for Resend/SMTP. Enquiry email tasks use `Promise.allSettled`, so an enquiry can be accepted even if email delivery fails.
- Review current API response/error logging and deployment monitoring with real environment settings.

## 7. Recommended implementation order

1. **Production gate:** Complete the legal/privacy text, settle the canonical brand, and fill production URLs/origins/secrets using the correct service-specific environment variables.
2. **Content correctness — implemented:** Align pricing display with `title`/`description` and add a stored/admin-editable duration.
3. **Commerce/content parity — implemented:** Connect product CRUD to an authenticated admin page and consume public product records on the storefront.
4. **Enquiry journey — implemented:** Use API-first submission, optional child fields, and explicit production configuration errors; confirm live delivery behavior before launch.
5. **Architecture cleanup:** Declare one admin backend as canonical, align the setup guide and `.env.example` files, and isolate/deprecate the legacy key-protected API.
6. **Production quality:** Move media to durable storage, optimize large images, add route-level SEO, and introduce focused automated tests plus CI builds.

## 8. Validation performed

- `website-frontend`: `npm run build` passed before the latest route, page-composition, gallery, carousel, and timeline changes. The build was not rerun because permission to run it had previously been declined. The current gallery and review-carousel interactions were checked in the local browser preview.
- `admin-frontend`: `npm run build` — **passed** (Vite production build).
- `node --check` on the changed public/admin backend model, route, and permission files — **passed**.
- Earlier browser smoke check (before removal of the standalone Gallery and Blog routes): `/about`, `/courses`, `/products`, and `/gallery` rendered. In the current preview, the 3D gallery rendered five photos at desktop width and a contained stacked layout at 390px; category filtering and pagination worked, with no page-level horizontal overflow. Review-carousel scrolling was checked with four temporary browser-only review records: two complete cards were visible on desktop and one on mobile, with the next control advancing by a card. API-backed product, project, course, and review requests remain unavailable in this local setup (CORS mismatch between `127.0.0.1:5173` and `localhost:5000`).
- Backend runtime, MongoDB behavior, mail delivery, deployment proxy behavior, and real-data product/enquiry flows were **not** exercised.

## 9. Key source references

- Public route composition: [website-frontend/src/App.jsx](./website-frontend/src/App.jsx)
- Public content fetch/config: [website-frontend/src/hooks/usePublicContent.js](./website-frontend/src/hooks/usePublicContent.js)
- Contact/enquiry journey: [website-frontend/src/components/Contact/ContactForm/ContactForm.jsx](./website-frontend/src/components/Contact/ContactForm/ContactForm.jsx), [website-backend/src/routes/public.js](./website-backend/src/routes/public.js)
- Pricing display and admin form: [website-frontend/src/components/Pricing/PricingTable/PricingTable.jsx](./website-frontend/src/components/Pricing/PricingTable/PricingTable.jsx), [admin-frontend/src/components/pricing/PricingForm.jsx](./admin-frontend/src/components/pricing/PricingForm.jsx), [admin-backend/src/models/Content.js](./admin-backend/src/models/Content.js)
- Admin routes/auth: [admin-frontend/src/App.jsx](./admin-frontend/src/App.jsx), [admin-backend/src/routes/admin.js](./admin-backend/src/routes/admin.js), [admin-backend/src/middleware/staffAuth.js](./admin-backend/src/middleware/staffAuth.js)
- Product catalog: [website-frontend/src/components/Products/ProductCatalog/ProductCatalog.jsx](./website-frontend/src/components/Products/ProductCatalog/ProductCatalog.jsx)
- Legal placeholders: [website-frontend/src/pages/Legal/Legal.jsx](./website-frontend/src/pages/Legal/Legal.jsx)
- Setup guidance: [website-frontend/README-SETUP.md](./website-frontend/README-SETUP.md)

## 10. Follow-up implementation notes

- The home hero now pairs real workshop/kit photos with a CSS-drawn sensor board; the learning section is a keyboard-operable five-stage connected journey with current-step feedback.
- The workshop gallery uses existing IoT/workshop image assets in a framed 3D arc of photo cards, with category filters, pagination, and a contained grid/stack fallback on smaller screens. It is embedded in Products & Kits; there is no separate Gallery route or navigation item.
- The public Blog listing/detail routes and their primary-navigation/footer links have been removed. The backend API and orphaned source modules remain untouched.
- The site information architecture places student/college/maker pathways and course outcomes on Courses; learning skills, approach, experience, and mentor-support information on About; and kit learning, project examples, workshop imagery, and institutional/workshop services on Products & Kits. The product hero focuses on kits, and the homepage includes learning topics and live, API-backed project/review metrics.
- The Courses route now has a page-level `<main>` wrapper, and the global/body/page wrappers clip horizontal overflow without creating nested vertical scroll containers. Hash navigation targets the in-page experience gallery.
- Yellow enrollment CTAs now use a high-contrast teal/blue palette. Additional material prices display “Price on request” pending confirmed current prices; review ratings are rendered from actual review data rather than fixed five-star decoration.
- Student reviews use a manually controlled, scroll-snapping carousel with full cards visible (two at a time on larger screens, one on phones), no blur or marquee, and reduced-motion-aware scrolling.
- Shared lift/tilt/pop card interactions use perspective depth, and the kit process has a connected, animated timeline that adapts to a vertical mobile layout.
- Shared cards now use varied lift, tilt, pop, and gallery-image zoom interactions, with reduced-motion support inherited from the global stylesheet.
- The About page avoids unsubstantiated numeric trust counters and now explicitly includes skill-building, learner impact, experience, and mentor-support content without inventing named staff or awards.
- Product schemas in both backend services now include `components`, `specifications`, `ageRange`, and `application`. The admin product editor supports image upload and line-based list fields; the staff permission is enforced by both the UI and admin API middleware.
- The public product catalog is data-driven and shows loading, error, and empty states instead of invented fallback records. The same catalog component provides a compact featured-kit section on the home page.
- The revised contact path does not create a second WhatsApp submission and does not require child name/age to submit an enquiry.
- Remaining production blockers include approved privacy/terms copy, complete environment templates/setup guidance, selecting and documenting the canonical admin service, durable media storage, route-level SEO, and automated integration tests.
