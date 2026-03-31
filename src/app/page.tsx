import Banner from "./components/Banner";
import Image from "next/image";
import About from "./components/home/About";
import Services from "./components/home/Services";
import { Metadata } from "next";
import Link from "next/link";
import ReviewsWidget from "./components/ReviewsWidget";
import { getBaseMetadata, siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = getBaseMetadata(
  "Painting Company Template",
  siteConfig.hero.description
);

export default function HomePage() {
  return (
    <>
      <div>
        <div className='p-8 pl-6 lg:pl-20 lg:pr-20'>
          <div className="flex items-center space-x-3 bg-gray-100 py-2 px-4 rounded-full max-w-fit mb-4">
            <div className="flex items-center justify-center w-8 h-6 bg-white rounded-full">
              <Image
                src="/gallery/leaf.svg"
                alt={`${siteConfig.siteName} accent icon`}
                width={16}
                height={16}
              />
            </div>
            <p className="text-sm font-medium text-gray-600">
              {siteConfig.hero.badge}
              <Link
                href="/estimate"
                className="underline hover:no-underline hover:text-gray-800 transition ml-1"
              >
                {siteConfig.hero.badgeLinkText}
              </Link>
            </p>
          </div>
          <h1
            style={{
              fontFamily: '"Helvetica Neue", Arial, sans-serif',
              fontWeight: 500,
              lineHeight: "1.2",
            }}
            className="font-sans font-medium text-4xl lg:text-7xl leading-[1.2]"
          >
            {siteConfig.hero.headline}
          </h1>
        </div>

        <Banner
          ctaLink="/estimate"
          imagePath="/herobanner.webp"
          cta={siteConfig.hero.ctaLabel}
          description={siteConfig.hero.description}
        />

        <About />
        <Services />
        <ReviewsWidget title="Recent Testimonials" />
      </div>
    </>
  );
}
