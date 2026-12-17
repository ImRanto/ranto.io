import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin(
  './src/i18n/request.ts'
);

const noIndexHeader = [
  {
    key: "X-Robots-Tag",
    value: "noindex, nofollow, noarchive",
  },
];

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: "/cv",
        headers: noIndexHeader,
      },
      {
        source: "/:locale/cv",
        headers: noIndexHeader,
      },
      {
        source: "/cv.png",
        headers: noIndexHeader,
      },
      {
        source: "/:file*.pdf",
        headers: noIndexHeader,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
