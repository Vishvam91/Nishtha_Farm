import fs from "fs";
import path from "path";
import {
  FARMERS,
  GALLERY_ITEMS,
  HERO_VIDEO_POSTER,
  HERO_VIDEO_SRC,
  PRODUCTS,
} from "@/lib/constants";
import type { Farmer, GalleryItem, Product } from "@/types";

const publicPath = path.join(process.cwd(), "public");
const galleryImageDir = path.join(publicPath, "images", "gallery");
const galleryVideoDir = path.join(publicPath, "videos");
const productImageDir = path.join(publicPath, "images", "products");
const farmerImageDir = path.join(publicPath, "images", "farmers");
const heroImageDir = path.join(publicPath, "images");

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];
const VIDEO_EXTENSIONS = [".mp4", ".webm"];

function toUrlPath(...segments: string[]) {
  return segments.join("/").replace(/\\\\/g, "/");
}

function fileNameToAlt(fileName: string) {
  return fileName
    .replace(/\.[^/.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (match) => match.toUpperCase());
}

function getFiles(dir: string, extensions: string[]) {
  if (!fs.existsSync(dir)) {
    return [] as string[];
  }

  return fs
    .readdirSync(dir)
    .filter((file) => extensions.includes(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
}

function findFileByBasename(
  dir: string,
  baseName: string,
  extensions: string[],
  urlRoot: string
): string | undefined {
  if (!fs.existsSync(dir)) {
    return undefined;
  }

  const normalizedBase = baseName.toLowerCase();
  const file = fs
    .readdirSync(dir)
    .find((entry) => {
      const ext = path.extname(entry).toLowerCase();
      const name = path.basename(entry, ext).toLowerCase();
      return extensions.includes(ext) && name === normalizedBase;
    });

  return file ? toUrlPath(urlRoot, file) : undefined;
}

function findHeroVideo(): string | undefined {
  const heroNames = ["hero", "hero-video", "hero-placeholder", "hero-poster"];
  const searchDirs = [
    { dir: galleryVideoDir, urlRoot: "/videos" },
    { dir: publicPath, urlRoot: "/" },
    { dir: heroImageDir, urlRoot: "/images" },
  ];

  for (const { dir, urlRoot } of searchDirs) {
    for (const name of heroNames) {
      const url = findFileByBasename(dir, name, VIDEO_EXTENSIONS, urlRoot);
      if (url) return url;
    }
  }

  for (const { dir, urlRoot } of searchDirs) {
    const videoFiles = getFiles(dir, VIDEO_EXTENSIONS);
    if (videoFiles.length > 0) {
      return toUrlPath(urlRoot, videoFiles[0]);
    }
  }

  return undefined;
}

function findHeroPoster(): string | undefined {
  const posterNames = ["hero-poster", "hero_poster", "heroPoster"];

  for (const name of posterNames) {
    const url = findFileByBasename(heroImageDir, name, IMAGE_EXTENSIONS, "/images");
    if (url) return url;

    const galleryUrl = findFileByBasename(galleryImageDir, name, IMAGE_EXTENSIONS, "/images/gallery");
    if (galleryUrl) return galleryUrl;
  }

  return undefined;
}

function resolveProductImage(product: Product) {
  const existingBase = path.basename(product.image, path.extname(product.image));
  const candidate =
    findFileByBasename(productImageDir, product.id, IMAGE_EXTENSIONS, "/images/products") ??
    findFileByBasename(productImageDir, existingBase, IMAGE_EXTENSIONS, "/images/products");

  return candidate ?? product.image;
}

function resolveFarmerImage(farmer: Farmer) {
  const existingBase = path.basename(farmer.image, path.extname(farmer.image));
  const candidate =
    findFileByBasename(farmerImageDir, farmer.id, IMAGE_EXTENSIONS, "/images/farmers") ??
    findFileByBasename(farmerImageDir, existingBase, IMAGE_EXTENSIONS, "/images/farmers");
  return candidate ?? farmer.image;
}

export function getHeroMedia() {
  return {
    heroVideoSrc: findHeroVideo() ?? HERO_VIDEO_SRC,
    heroVideoPoster: findHeroPoster() ?? HERO_VIDEO_POSTER,
  };
}

export function getProducts() {
  return PRODUCTS.map((product) => ({
    ...product,
    image: resolveProductImage(product),
  }));
}

export function getFarmers() {
  return FARMERS.map((farmer) => ({
    ...farmer,
    image: resolveFarmerImage(farmer),
  }));
}

export function getGalleryItems(): GalleryItem[] {
  const imageFiles = getFiles(galleryImageDir, IMAGE_EXTENSIONS);
  const videoFiles = getFiles(galleryVideoDir, VIDEO_EXTENSIONS);

  const imageItems: GalleryItem[] = imageFiles.map((file, index) => ({
    id: `image-${index}-${file}`,
    type: "image",
    src: toUrlPath("/images/gallery", file),
    alt: fileNameToAlt(file),
    span: index === 0 ? "wide" : index % 3 === 0 ? "tall" : "normal",
  }));

  const videoItems: GalleryItem[] = videoFiles.map((file, index) => {
    const baseName = path.basename(file, path.extname(file));
    return {
      id: `video-${index}-${file}`,
      type: "video",
      src: toUrlPath("/videos", file),
      poster: findFileByBasename(galleryImageDir, baseName, IMAGE_EXTENSIONS, "/images/gallery") ?? "/images/logo.png",
      alt: fileNameToAlt(baseName),
      span: "wide",
    };
  });

  const galleryItems = [...imageItems, ...videoItems];

  return galleryItems.length > 0 ? galleryItems : GALLERY_ITEMS;
}
