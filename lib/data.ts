export interface NavLink {
  label: string;
  href: string;
}

export interface BrandConstants {
  name: string;
  tagline: string;
  accentColor: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "About", href: "/about" },
  { label: "Changelog", href: "/changelog" },
  { label: "Settings", href: "/settings" },
];

export const navCTA = {
  label: "Try Aria Free",
  href: "#chat",
};

export const brand: BrandConstants = {
  name: "Aria",
  tagline: "Your Intelligent AI Companion",
  accentColor: "#2563EB",
};

export type MessageRole = "user" | "bot";

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
}

export interface QuickReply {
  label: string;
  value: string;
}
