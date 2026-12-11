import type { RoutesNamesList } from "@typed-router";

export type AppMenuRouteName = Exclude<RoutesNamesList, "slug">;

export type RouteMenuItem = {
  kind: "route";
  label: string;
  name: AppMenuRouteName;
  subtitle?: string;
};

export type ExternalMenuItem = {
  kind: "external";
  label: string;
  href: string;
  note: string;
};

export type AppMenuItem = RouteMenuItem | ExternalMenuItem;

export const isRouteMenuItem = (item: AppMenuItem): item is RouteMenuItem => {
  return item.kind === "route";
};

export const getMenuItemKey = (item: AppMenuItem): string => {
  return item.kind === "route" ? item.name : item.href;
};

export const PRIMARY_MENU_ITEMS: readonly RouteMenuItem[] = [
  {
    kind: "route",
    label: "トップ",
    name: "index",
    subtitle: "Top",
  },
  {
    kind: "route",
    label: "サーバールール",
    name: "server_rules",
    subtitle: "Server Rules",
  },
  {
    kind: "route",
    label: "サーバー紹介",
    name: "server_introduction",
    subtitle: "Server Introduction",
  },
  {
    kind: "route",
    label: "サーバー仕様",
    name: "server_specifications",
    subtitle: "Server Specifications",
  },
  {
    kind: "route",
    label: "Q & A",
    name: "q_and_a",
    subtitle: "Q & A",
  },
] as const;

export const SECONDARY_MENU_ITEMS: readonly AppMenuItem[] = [
  {
    kind: "external",
    label: "dynmap",
    href: "http://soarerserver.mydns.jp:8123/",
    note: "※外部リンク",
  },
  {
    kind: "route",
    label: "独自機能",
    name: "unique_function",
  },
  {
    kind: "route",
    label: "独自レシピ",
    name: "original_recipes",
  },
] as const;

export const DESKTOP_MENU_SECTIONS: readonly (readonly AppMenuItem[])[] = [
  PRIMARY_MENU_ITEMS,
  SECONDARY_MENU_ITEMS,
] as const;

export const SIDEBAR_MENU_ITEMS: readonly RouteMenuItem[] = [
  ...PRIMARY_MENU_ITEMS,
  ...SECONDARY_MENU_ITEMS.filter(isRouteMenuItem),
] as const;

export const EYECATCH_MENU_ITEMS: readonly AppMenuItem[] = [
  ...PRIMARY_MENU_ITEMS,
  ...SECONDARY_MENU_ITEMS,
] as const;
