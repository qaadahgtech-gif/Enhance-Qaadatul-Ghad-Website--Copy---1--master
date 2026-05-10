/// <reference types="vite/client" />

declare module "*.png" {
  const src: string;
  export default src;
}

declare module "*.css";

declare module "slick-carousel/slick/slick.css";
declare module "slick-carousel/slick/slick-theme.css";