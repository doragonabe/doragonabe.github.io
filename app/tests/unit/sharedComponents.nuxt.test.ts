import { mountSuspended } from "@nuxt/test-utils/runtime";
import { describe, expect, it } from "vitest";
import {
  AppTextLink,
  BgBackgroundSelector,
  EyeCatchMenu,
  EyeCatchMenuCard,
  MainSlide,
} from "#components";
import type { ExternalMenuItem, RouteMenuItem } from "~/utils/navigation";
import { OPTION_BUTTON_CLASS, TEXT_LINK_CLASS } from "~/utils/uiClasses";

const expectToHaveClasses = (actual: string[], expected: string) => {
  expect(actual).toStrictEqual(expect.arrayContaining(expected.split(" ")));
};

describe("AppTextLink", () => {
  it("内部リンクは共通クラスを持ち、target と rel を付けない", async () => {
    const wrapper = await mountSuspended(AppTextLink, {
      props: { to: "/original_recipes" },
      slots: { default: () => "独自レシピ" },
    });
    const link = wrapper.get("a");

    expect(link.text()).toStrictEqual("独自レシピ");
    expect(link.attributes("href")).toStrictEqual("/original_recipes");
    expectToHaveClasses(link.classes(), TEXT_LINK_CLASS);
    expect(link.attributes("target")).toBeUndefined();
    expect(link.attributes("rel")).toBeUndefined();
  });

  it("別タブの外部リンクには noopener noreferrer を付ける", async () => {
    const wrapper = await mountSuspended(AppTextLink, {
      props: {
        to: "https://github.com/doragonabe/doragonabe.github.io",
        target: "_blank",
        external: true,
      },
      slots: { default: () => "GitHub" },
    });
    const link = wrapper.get("a");

    expect(link.attributes("href")).toStrictEqual(
      "https://github.com/doragonabe/doragonabe.github.io"
    );
    expect(link.attributes("target")).toStrictEqual("_blank");
    expect(link.attributes("rel")).toStrictEqual("noopener noreferrer");
  });

  it("呼び出し側で指定したクラスを共通クラスに追加できる", async () => {
    const wrapper = await mountSuspended(AppTextLink, {
      props: { to: "/q_and_a" },
      attrs: { class: "break-all" },
      slots: { default: () => "Q & A" },
    });
    const classes = wrapper.get("a").classes();

    expect(classes).toContain("break-all");
    expectToHaveClasses(classes, TEXT_LINK_CLASS);
  });
});

describe("EyeCatchMenuCard", () => {
  it("ルート項目はページへのリンクになり、注記を表示しない", async () => {
    const item: RouteMenuItem = {
      kind: "route",
      label: "サーバールール",
      name: "server_rules",
    };
    const wrapper = await mountSuspended(EyeCatchMenuCard, {
      props: { item },
    });
    const link = wrapper.get("a");
    const paragraphs = wrapper.findAll("p");

    expect(link.attributes("href")).toMatch(/^\/server_rules\/?$/);
    expect(link.attributes("target")).toBeUndefined();
    expect(paragraphs[0]?.text()).toStrictEqual("サーバールール");
    expect(paragraphs[1]?.text()).toStrictEqual("");
  });

  it("外部リンク項目は別タブで開き、注記を表示する", async () => {
    const item: ExternalMenuItem = {
      kind: "external",
      label: "dynmap",
      href: "http://soarerserver.mydns.jp:8123/",
      note: "※外部リンク",
    };
    const wrapper = await mountSuspended(EyeCatchMenuCard, {
      props: { item },
    });
    const link = wrapper.get("a");
    const paragraphs = wrapper.findAll("p");

    expect(link.attributes("href")).toStrictEqual(
      "http://soarerserver.mydns.jp:8123/"
    );
    expect(link.attributes("target")).toStrictEqual("_blank");
    expect(paragraphs[0]?.text()).toStrictEqual("dynmap");
    expect(paragraphs[1]?.text()).toStrictEqual("※外部リンク");
  });
});

describe("EyeCatchMenu", () => {
  it("全メニューをカードとして変更前と同じ順で表示する", async () => {
    const wrapper = await mountSuspended(EyeCatchMenu);
    const cards = wrapper.findAll("article");

    expect(cards).toHaveLength(8);
    expect(cards.map((card) => card.get("p").text())).toStrictEqual([
      "トップ",
      "サーバールール",
      "サーバー紹介",
      "サーバー仕様",
      "Q & A",
      "dynmap",
      "独自機能",
      "独自レシピ",
    ]);
    expect(
      cards.filter((card) => card.get("a").attributes("target") === "_blank")
    ).toHaveLength(1);
  });
});

describe("MainSlide", () => {
  it("スライドごとに一意の clipPath を持ち、image が自身の clipPath を参照する", async () => {
    const wrapper = await mountSuspended(MainSlide);
    const slides = wrapper.findAll(".slider-item");
    const clipPathIds = wrapper
      .findAll("clipPath")
      .map((clipPath) => clipPath.attributes("id"));

    expect(slides).toHaveLength(3);
    expect(new Set(clipPathIds).size).toStrictEqual(3);

    slides.forEach((slide, index) => {
      const clipPathId = slide.get("clipPath").attributes("id");
      const image = slide.get("image");

      expect(clipPathId).toStrictEqual(clipPathIds[index]);
      expect(image.attributes("clip-path")).toStrictEqual(
        `url(#${clipPathId})`
      );
      expect(image.attributes("href")).toMatch(/slide[1-3].*\.webp/);
    });
  });

  it("各スライドに変更前と同じアニメーション遅延を設定する", async () => {
    const wrapper = await mountSuspended(MainSlide);
    const delays = wrapper
      .findAll(".slider-item")
      .map((slide) => (slide.element as HTMLElement).style.animationDelay);

    expect(delays).toStrictEqual(["-2s", "3s", "8s"]);
  });
});

describe("BgBackgroundSelector", () => {
  const mountSelector = () =>
    mountSuspended(BgBackgroundSelector, {
      props: {
        selectedBackgroundType: "tate",
        selectedLogoType: "test1",
      },
    });

  it("選択中のボタンだけを塗りつぶし表示にする", async () => {
    const wrapper = await mountSelector();
    const buttons = wrapper.findAll("button");
    const findButton = (text: string) =>
      buttons.find((button) => button.text() === text);

    for (const button of buttons) {
      expectToHaveClasses(button.classes(), OPTION_BUTTON_CLASS);
    }

    expect(findButton("tate")?.classes()).toContain("bg-blue-600");
    expect(findButton("yoko")?.classes()).toContain("bg-white");
    expect(findButton("yoko")?.classes()).not.toContain("bg-blue-600");
    expect(findButton("test1")?.classes()).toContain("bg-rose-600");
    expect(findButton("test2")?.classes()).toContain("bg-white");
    expect(findButton("test2")?.classes()).not.toContain("bg-rose-600");
  });

  it("ボタンをクリックすると選択値の更新を通知する", async () => {
    const wrapper = await mountSelector();
    const buttons = wrapper.findAll("button");

    await buttons
      .find((button) => button.text() === "naname")
      ?.trigger("click");
    await buttons.find((button) => button.text() === "test2")?.trigger("click");

    expect(wrapper.emitted("update:selectedBackgroundType")).toStrictEqual([
      ["naname"],
    ]);
    expect(wrapper.emitted("update:selectedLogoType")).toStrictEqual([
      ["test2"],
    ]);
  });
});
