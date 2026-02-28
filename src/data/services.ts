export interface Service {
    id: string;
    title: string;
    description: string;
    icon: string; // emoji or icon name
    highlight?: boolean; // featured service
}

export const services: Service[] = [
    {
        id: "implants",
        title: "Dental Implants",
        description: "Permanent, natural-looking tooth replacements with lifetime durability.",
        icon: "🦷",
        highlight: true,
    },
    {
        id: "veneers",
        title: "Porcelain Veneers",
        description: "Transform your smile with ultra-thin, custom-crafted porcelain shells.",
        icon: "✨",
        highlight: true,
    },
    {
        id: "aligners",
        title: "Clear Aligners",
        description: "Straighten your teeth discreetly with invisible, removable aligners.",
        icon: "😁",
    },
    {
        id: "whitening",
        title: "Teeth Whitening",
        description: "Professional-grade whitening for a brighter, confident smile.",
        icon: "⭐",
    },
    {
        id: "rootcanal",
        title: "Root Canal Treatment",
        description: "Pain-free, precision root canal therapy with advanced technology.",
        icon: "🔬",
    },
    {
        id: "crowns",
        title: "Crowns & Bridges",
        description: "Restore strength and aesthetics with high-quality dental crowns.",
        icon: "👑",
    },
];
