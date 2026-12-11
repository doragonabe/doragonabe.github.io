import { describe, expect, it } from "vitest";
import {
  DESKTOP_MENU_SECTIONS,
  EYECATCH_MENU_ITEMS,
  PRIMARY_MENU_ITEMS,
  SECONDARY_MENU_ITEMS,
  SIDEBAR_MENU_ITEMS,
  getMenuItemKey,
  isRouteMenuItem,
} from "~/utils/navigation";
import type { ExternalMenuItem, RouteMenuItem } from "~/utils/navigation";

const routeItem: RouteMenuItem = {
  kind: "route",
  label: "トップ",
  name: "index",
};

const externalItem: ExternalMenuItem = {
  kind: "external",
  label: "dynmap",
  href: "http://example.com/",
  note: "※外部リンク",
};

describe("navigation", () => {
  it("isRouteMenuItem はルート項目だけを true と判定する", () => {
    expect(isRouteMenuItem(routeItem)).toBe(true);
    expect(isRouteMenuItem(externalItem)).toBe(false);
  });

  it("getMenuItemKey はルート項目なら name、外部リンクなら href を返す", () => {
    expect(getMenuItemKey(routeItem)).toStrictEqual("index");
    expect(getMenuItemKey(externalItem)).toStrictEqual("http://example.com/");
  });

  it("PC 用メニューは主要・その他の 2 セクションで構成される", () => {
    expect(DESKTOP_MENU_SECTIONS).toStrictEqual([
      PRIMARY_MENU_ITEMS,
      SECONDARY_MENU_ITEMS,
    ]);
    expect(PRIMARY_MENU_ITEMS.map((item) => item.label)).toStrictEqual([
      "トップ",
      "サーバールール",
      "サーバー紹介",
      "サーバー仕様",
      "Q & A",
    ]);
    expect(SECONDARY_MENU_ITEMS.map((item) => item.label)).toStrictEqual([
      "dynmap",
      "独自機能",
      "独自レシピ",
    ]);
  });

  it("サイドバーには外部リンクを含めず、ルート項目だけを表示順に並べる", () => {
    expect(SIDEBAR_MENU_ITEMS.every(isRouteMenuItem)).toBe(true);
    expect(SIDEBAR_MENU_ITEMS.map((item) => item.name)).toStrictEqual([
      "index",
      "server_rules",
      "server_introduction",
      "server_specifications",
      "q_and_a",
      "unique_function",
      "original_recipes",
    ]);
  });

  it("アイキャッチメニューは外部リンクを含む全項目を変更前と同じ順で並べる", () => {
    expect(EYECATCH_MENU_ITEMS.map((item) => item.label)).toStrictEqual([
      "トップ",
      "サーバールール",
      "サーバー紹介",
      "サーバー仕様",
      "Q & A",
      "dynmap",
      "独自機能",
      "独自レシピ",
    ]);
  });

  it("外部リンクは dynmap の URL と注記を持つ", () => {
    const externalItems = EYECATCH_MENU_ITEMS.filter(
      (item): item is ExternalMenuItem => item.kind === "external"
    );

    expect(externalItems).toStrictEqual([
      {
        kind: "external",
        label: "dynmap",
        href: "http://soarerserver.mydns.jp:8123/",
        note: "※外部リンク",
      },
    ]);
  });

  it("各メニューのキーが重複しない", () => {
    const keys = EYECATCH_MENU_ITEMS.map(getMenuItemKey);

    expect(new Set(keys).size).toStrictEqual(keys.length);
  });
});
