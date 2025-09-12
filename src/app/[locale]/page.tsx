import { getTranslations } from 'next-intl/server';
import {
  HeroSection,
  FlashDealsSection,
  PopularCategoriesSection,
  FeaturedListingsSection,
  TrustBuildingSection,
  Footer,
} from "@/components/common";

type Props = {
  params: Promise<{ locale: string }>;
};

/**
 * Homepage component for i-ContainerHub with i18n support
 * @description Main landing page with hero section and key features
 * @param params - Route parameters containing locale
 * @returns JSX.Element - The homepage
 */
export default async function Home({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return (
    <>
      <div className="flex flex-col min-h-screen">
        <HeroSection />
        <FlashDealsSection />
        <PopularCategoriesSection />
        <FeaturedListingsSection />
        <TrustBuildingSection />
        {/* Additional sections will be added here */}
      </div>
      <Footer />
    </>
  );
}
