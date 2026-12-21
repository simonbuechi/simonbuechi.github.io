export interface NavItem {
  labelKey: string;
  to: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { labelKey: "base.navStart", to: "/" },
  { labelKey: "base.navAbout", to: "/about" },
  { labelKey: "base.navProjects", to: "/projects" },
  { labelKey: "base.navArts", to: "/arts" },
  { labelKey: "base.navContact", to: "/contact" },
];
