/**
 * @jest-environment node
 */
import MyDocument from "@/pages/_document";
import styled from "@emotion/styled";
import {
  AppCacheProvider,
  DocumentHeadTags,
  DocumentHeadTagsProps,
  EmotionCacheProviderProps,
} from "@mui/material-nextjs/v16-pagesRouter";
import type { AppType } from "next/app";
import type { ComponentType, JSX } from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";

// Derived, because @next/next/no-document-import-in-page bars importing
// next/document outside pages/_document.
type DocumentContext = Parameters<typeof MyDocument.getInitialProps>[0];
type DocumentInitialProps = Awaited<
  ReturnType<DocumentContext["defaultGetInitialProps"]>
>;

const StyledBox = styled.div`
  color: rgb(1, 2, 3);
`;

function TestApp(props: EmotionCacheProviderProps): JSX.Element {
  return (
    <AppCacheProvider {...props}>
      <StyledBox>atlas</StyledBox>
    </AppCacheProvider>
  );
}

/**
 * Builds the document context Next.js passes to `_document`'s getInitialProps
 * during static export, rendering TestApp as the page.
 * @returns Document context.
 */
function makeContext(): DocumentContext {
  return {
    defaultGetInitialProps: async (
      context: DocumentContext
    ): Promise<DocumentInitialProps> => ({
      ...(await context.renderPage()),
      styles: [],
    }),
    renderPage: async ({
      enhanceApp,
    }: {
      enhanceApp: (App: AppType) => AppType;
    }): Promise<{ head: JSX.Element[]; html: string }> => {
      const App = enhanceApp(TestApp as unknown as AppType) as ComponentType;
      return { head: [], html: renderToString(<App />) };
    },
  } as unknown as DocumentContext;
}

describe("_document getInitialProps with @mui/material-nextjs", () => {
  it("renders the page with the request's Emotion cache and returns its style tags", async () => {
    // AppCacheProvider logs this error outside a Next.js router in development.
    const consoleError = console.error;
    const spy = jest
      .spyOn(console, "error")
      .mockImplementation((...args: unknown[]) => {
        if (String(args[0]).includes("not compatible with the App router"))
          return;
        consoleError(...args);
      });
    try {
      const props = (await MyDocument.getInitialProps(
        makeContext()
      )) as DocumentHeadTagsProps & DocumentInitialProps;
      // The page renders with the cache that documentGetInitialProps created.
      const [, hash] = props.html.match(/class="mui-([a-z0-9]+)"/) ?? [];
      expect(hash).toBeDefined();
      // DocumentHeadTags puts the insertion point and the page's styles in the head.
      const head = renderToStaticMarkup(<DocumentHeadTags {...props} />);
      expect(head).toContain(
        '<meta name="emotion-insertion-point" content=""/>'
      );
      expect(head).toContain(`<style data-emotion="mui ${hash}">`);
      expect(head).toContain("color:rgb(1, 2, 3)");
    } finally {
      spy.mockRestore();
    }
  });
});
