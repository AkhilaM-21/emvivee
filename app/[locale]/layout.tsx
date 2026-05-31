import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CookieBanner } from "@/components/layout/CookieBanner";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "ar")) {
    notFound();
  }

  const messages = await getMessages();
  const isRtl = locale === "ar";

  return (
    <NextIntlClientProvider messages={messages}>
      {/*
        Apply dir and lang at the wrapper div level — server-rendered, no flash.
        Root layout has <html lang="en"> with suppressHydrationWarning so
        the client-side lang/dir on html element is updated by HtmlAttributes.
      */}
      <div
        dir={isRtl ? "rtl" : "ltr"}
        lang={locale}
        style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
      >
        <ScrollProgress />
        <Header />
        <main style={{ flex: 1 }}>
          {children}
        </main>
        <Footer />
        <CookieBanner />
      </div>
    </NextIntlClientProvider>
  );
}
