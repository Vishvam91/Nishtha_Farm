import HeroSection from "@/components/home/HeroSection";
import ProductHighlights from "@/components/home/ProductHighlights";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import MeetTheFarmers from "@/components/home/MeetTheFarmers";
import GalleryPreview from "@/components/home/GalleryPreview";
import ContactCTA from "@/components/home/ContactCTA";
import { getGalleryItems, getHeroMedia, getProducts, getFarmers } from "@/lib/media.server";

export default function HomePage() {
  const { heroVideoSrc, heroVideoPoster } = getHeroMedia();
  const products = getProducts();
  const farmers = getFarmers();
  const galleryItems = getGalleryItems();

  return (
    <>
      <HeroSection heroVideoSrc={heroVideoSrc} heroVideoPoster={heroVideoPoster} />
      <ProductHighlights products={products} />
      <WhyChooseUs />
      <MeetTheFarmers farmers={farmers} />
      <GalleryPreview items={galleryItems} />
      <ContactCTA />
    </>
  );
}
