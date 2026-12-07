import { RentalProduk } from "./RentalProduk";
import { RentalAdvantage } from "./RentalAdvantage";
import { RentalProject } from "./RentalProject";

export type RentalAdvantageImage = {
  title: string;
  image: string;
  alt: string;
  items: string[];
};

export type RentalAdvantageData =
  | RentalAdvantageImage
  | {
      images: RentalAdvantageImage[];
    };

export const Rental = RentalProduk.map((produk) => {
  const advantage = RentalAdvantage.find(
    (item) => item.slug === produk.slug
  );

  if (!advantage) {
    throw new Error(
      `Data keunggulan tidak ditemukan untuk produk: ${produk.slug}`
    );
  }

  const project = RentalProject.find(
    (item) => item.slug === produk.slug
  );

  return {
    ...produk,
    advantages: advantage,
    projects: project?.projects ?? [],
  };
});

export type RentalItem = (typeof Rental)[number];