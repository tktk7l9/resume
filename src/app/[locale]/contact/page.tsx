import { ArrowLeftIcon, MailIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { profile } from "@/data/profile";
import { isLocale, type Locale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) {
    return {};
  }
  const locale = rawLocale as Locale;
  const dict = await getDictionary(locale);

  return {
    metadataBase: new URL(siteUrl),
    title: dict.contact.metaTitle,
    description: dict.contact.metaDescription,
    alternates: {
      canonical: `/${locale}/contact`,
      languages: {
        ja: "/ja/contact",
        en: "/en/contact",
        "x-default": "/ja/contact",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "ja" ? "ja_JP" : "en_US",
      url: `${siteUrl}/${locale}/contact`,
      siteName: dict.meta.title,
      title: dict.contact.metaTitle,
      description: dict.contact.metaDescription,
      // An openGraph object replaces the layout's, share image included
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: dict.meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.contact.metaTitle,
      description: dict.contact.metaDescription,
      images: ["/opengraph-image"],
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) {
    notFound();
  }
  const locale = rawLocale as Locale;
  const dict = await getDictionary(locale);

  return (
    <section id="contact" className="mb-10 scroll-mt-4 md:scroll-mt-24">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-border">
        <span className="text-muted-foreground">
          <MailIcon className="w-5 h-5" />
        </span>
        <h2 className="text-xl font-bold text-foreground">
          {dict.contact.pageTitle}
        </h2>
      </div>

      <p className="mb-6 text-sm text-muted-foreground">
        {dict.contact.description}
      </p>

      <ContactForm locale={locale} dict={dict.contact} email={profile.email} />

      <div className="mt-8">
        <Link
          href={`/${locale}`}
          className="inline-flex min-h-11 items-center gap-1 text-sm text-foreground underline underline-offset-4 hover:opacity-80"
        >
          <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" />
          {dict.contact.backToResume}
        </Link>
      </div>
    </section>
  );
}
