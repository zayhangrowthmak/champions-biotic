import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import IngredientsPage from "./IngredientsPage";

export const metadata = {
  title: "Ingredients — What's Inside Every Shot | Champion Biotics",
  description:
    "60B Live CFU Probiotics, Milk Thistle (80% Silymarin), DHM, Vitamin B3, and Electrolytes — every active ingredient in Healthy Liver, explained with the science.",
};

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <IngredientsPage />
      </main>
      <Footer />
    </>
  );
}
