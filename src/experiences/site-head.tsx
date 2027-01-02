import Head from "next/head";
import { SITE_URL, type PublicPath } from "@/experiences/experience";
import {
  HOME_STRUCTURED_DATA,
  PAGE_META,
  SITE_NAME,
  SOCIAL_IMAGE_SIZE,
} from "@/experiences/page-meta";

interface SiteHeadProps {
  canonicalPath: PublicPath;
  /** Page background per mode, emitted as `media`-qualified `theme-color` metas */
  themeColor: { light: string; dark: string };
}

export default function SiteHead({ canonicalPath, themeColor }: SiteHeadProps) {
  const { title, description, image } = PAGE_META[canonicalPath];
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const imageUrl = `${SITE_URL}${image.src}`;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="icon" type="image/ico" href="/favicon.ico" />
      <link rel="canonical" href={canonicalUrl} />
      {/* Distinct keys stop next/head deduping the two metas by name */}
      <meta
        key="theme-color-light"
        name="theme-color"
        media="(prefers-color-scheme: light)"
        content={themeColor.light}
      />
      <meta
        key="theme-color-dark"
        name="theme-color"
        media="(prefers-color-scheme: dark)"
        content={themeColor.dark}
      />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content={String(SOCIAL_IMAGE_SIZE.width)} />
      <meta property="og:image:height" content={String(SOCIAL_IMAGE_SIZE.height)} />
      <meta property="og:image:alt" content={image.alt} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={image.alt} />

      {canonicalPath === "/" && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: HOME_STRUCTURED_DATA }}
        />
      )}
    </Head>
  );
}
