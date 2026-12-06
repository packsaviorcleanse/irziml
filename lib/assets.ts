// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import source from "@/content/assets.json";

const assets: Record<string, string> = source;
const normalize = (src: string) =>
  src.replace(/^(\.\.\/)+/, "/").replace(/^\.\//, "/");
export const asset = (src: string) =>
  assets[normalize(src).toLowerCase()] || normalize(src);
export const hasAsset = (src: string) =>
  /^https?:\/\//.test(src) || Boolean(assets[normalize(src).toLowerCase()]);
