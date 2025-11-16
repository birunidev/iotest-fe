import { Html, Head, Main, NextScript } from "next/document";
import { DocumentContext, DocumentInitialProps } from "next/document";

interface MyDocumentProps extends DocumentInitialProps {
  locale?: string;
}

export default function Document({ locale }: MyDocumentProps) {
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <Html lang={locale || "en"} dir={dir}>
      <Head />
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

Document.getInitialProps = async (
  ctx: DocumentContext
): Promise<MyDocumentProps> => {
  const initialProps = await ctx.defaultGetInitialProps(ctx);
  const locale = ctx.locale || "en";
  return {
    ...initialProps,
    locale,
  };
};
