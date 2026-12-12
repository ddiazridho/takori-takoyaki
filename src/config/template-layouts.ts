/**
 * Template layout registry.
 * Global pages (404) select appropriate ones
 * components based on ACTIVE_TEMPLATE, instead of hardcoding a specific template.
 */
import { ACTIVE_TEMPLATE } from "./template";

type TemplateId = string;

type LayoutImports = {
  header: () => Promise<{ default: any }>;
  footer: () => Promise<{ default: any }>;
};

const registry: Record<TemplateId, LayoutImports> = {
  default: {
    header: () => import("@components/ui/molecules/Navbar.astro"),
    footer: () => import("@components/ui/molecules/Footer.astro"),
  },
};

const current: TemplateId = registry[ACTIVE_TEMPLATE] ? ACTIVE_TEMPLATE : "default";

export function getCurrentTemplate(): TemplateId {
  return current;
}

export async function getHeader(): Promise<any> {
  const mod = await registry[current].header();
  return mod.default;
}

export async function getFooter(): Promise<any> {
  const mod = await registry[current].footer();
  return mod.default;
}
