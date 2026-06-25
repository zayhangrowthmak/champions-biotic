import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductPage from "./ProductPage";

const products = {
  "6-pack": {
    slug: "6-pack",
    name: "The Weekend",
    tag: "Most Popular",
    tagColor: "#8B3FD8",
    subtitle: "6-Shot Pack",
    description:
      "Cover Friday and Saturday with one pack. Six shots of Healthy Liver — enough armor for the whole weekend, starting at $4.50 per night.",
    price: "$26.99",
    priceNote: "$4.50/shot",
    originalPrice: "$33.00",
    savingLabel: "Save 18%",
    shots: 6,
    image: "/images/pack-6.png",
    images: ["/images/pack-6.png", "/images/bottle.png"],
    benefits: [
      "Cover both Fri + Sat nights",
      "Save vs. buying 2 trials",
      "Free shipping on this order",
    ],
    highlights: [
      { stat: "60B", label: "Live CFU", sub: "Probiotic shield" },
      { stat: "80%", label: "Silymarin", sub: "Milk Thistle purity" },
      { stat: "2×", label: "Faster clearance", sub: "DHM-powered" },
      { stat: "4", label: "Electrolytes", sub: "Cellular rehydration" },
    ],
    relatedSlugs: ["12-pack", "party-bundle"],
  },
  "12-pack": {
    slug: "12-pack",
    name: "The Champion",
    tag: "Best Value",
    tagColor: "#C9A227",
    subtitle: "12-Shot Pack",
    description:
      "A full month of social armor. Never reach for a shot and find the pack empty. The Champion pack locks in your best per-shot price, period.",
    price: "$47.99",
    priceNote: "$4.00/shot",
    originalPrice: "$60.00",
    savingLabel: "Save 20%",
    shots: 12,
    image: "/images/pack-12.png",
    images: ["/images/pack-12.png", "/images/bottle.png"],
    benefits: [
      "Full month of coverage",
      "Best price per shot — $4.00",
      "Priority shipping included",
    ],
    highlights: [
      { stat: "60B", label: "Live CFU", sub: "Probiotic shield" },
      { stat: "80%", label: "Silymarin", sub: "Milk Thistle purity" },
      { stat: "2×", label: "Faster clearance", sub: "DHM-powered" },
      { stat: "4", label: "Electrolytes", sub: "Cellular rehydration" },
    ],
    relatedSlugs: ["6-pack", "party-bundle"],
  },
  "party-bundle": {
    slug: "party-bundle",
    name: "The Party Bundle",
    tag: "Limited Bundle",
    tagColor: "#E07820",
    subtitle: "6-Pack + 12-Pack",
    description:
      "You + your crew, covered. The Party Bundle combines the Weekend 6-pack and Champion 12-pack — share or stockpile, your call. 18 shots total at the best bundle price.",
    price: "$65.99",
    priceNote: "$3.67/shot",
    originalPrice: "$74.98",
    savingLabel: "Save 12%",
    shots: 18,
    image: "/images/pack-12.png",
    images: ["/images/pack-6.png", "/images/pack-12.png"],
    isBundle: true,
    benefits: [
      "18 shots total — you + crew",
      "One 6-pack + one 12-pack",
      "Lowest per-shot price",
    ],
    highlights: [
      { stat: "18", label: "Total shots", sub: "6 + 12 combined" },
      { stat: "60B", label: "Live CFU", sub: "Per shot" },
      { stat: "$3.67", label: "Per shot", sub: "Best bundle price" },
      { stat: "30", label: "Day guarantee", sub: "Full money back" },
    ],
    relatedSlugs: ["6-pack", "12-pack"],
  },
};

export function generateStaticParams() {
  return Object.keys(products).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products[slug as keyof typeof products];
  if (!product) return {};
  return {
    title: `${product.name} — ${product.subtitle}`,
    description: product.description,
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products[slug as keyof typeof products];
  if (!product) notFound();

  const related = product.relatedSlugs.map(
    (s) => products[s as keyof typeof products]
  );

  return (
    <>
      <Header />
      <main>
        <ProductPage product={product} related={related} />
      </main>
      <Footer />
    </>
  );
}
