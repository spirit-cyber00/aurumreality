import { brandedOg, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Aurum Reality, luxury real estate advisory in Hyderabad, Bangalore and Chennai";

export default function OG() {
  return brandedOg({
    eyebrow: "Luxury real estate advisory",
    title: "Luxury property in Hyderabad, Bangalore and Chennai, represented end to end.",
    sub: "Villas, HMDA plots and premium apartments. Local and NRI clients.",
  });
}
