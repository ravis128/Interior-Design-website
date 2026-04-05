export interface Interior {
  id: string;
  name: string;
  tagline: string;
  description: string;
  folderPath: string;
  themeColor: string;
  gradient: string;
  features: string[];
  sections: {
    title: string;
    subtitle: string;
  }[];
}

export const interiors: Interior[] = [
  {
    id: "living-room",
    name: "Modern Living Space",
    tagline: "Where comfort meets elegance.",
    description: "A harmonious blend of textures, light, and space.",
    folderPath: "/images/living-room",
    themeColor: "#D7CCC8",
    gradient: "linear-gradient(135deg, #ECEFF1, #CFD8DC)",
    features: ["Natural Light", "Minimal Design", "Premium Materials"],
    sections: [
      { title: "Designed for living.", subtitle: "A space that feels like home." },
      { title: "Balanced aesthetics.", subtitle: "Symmetry and harmony in every detail." },
      { title: "Light & texture.", subtitle: "Soft tones enhanced by natural light." },
      { title: "Timeless design.", subtitle: "Crafted to never go out of style." }
    ]
  }
];
