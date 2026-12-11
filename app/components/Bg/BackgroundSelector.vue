<template>
  <div class="my-6">
    <div class="grid gap-6 md:grid-cols-3">
      <!-- 背景タイプ -->
      <div>
        <div class="flex flex-col gap-2">
          <button
            :class="[
              OPTION_BUTTON_CLASS,
              getOptionButtonClass(
                backgroundType === selectedBackgroundType,
                'blue'
              ),
            ]"
            v-for="backgroundType in backgroundTypes"
            :key="backgroundType"
            @click="selectedBackgroundType = backgroundType"
            type="button"
          >
            {{ backgroundType }}
          </button>
        </div>
      </div>

      <!-- ロゴタイプ -->
      <div>
        <div class="flex flex-col gap-2">
          <button
            :class="[
              OPTION_BUTTON_CLASS,
              getOptionButtonClass(logoType === selectedLogoType, 'rose'),
            ]"
            v-for="logoType in logoTypes"
            :key="logoType"
            @click="selectedLogoType = logoType"
            type="button"
          >
            {{ logoType }}
          </button>
        </div>
      </div>

      <!-- プレビュー（サムネイル） -->
      <div>
        <div class="flex flex-wrap items-start justify-center gap-2">
          <img
            class="m-1 h-auto w-[400px] cursor-pointer rounded-lg border-2 border-transparent bg-gray-100 p-2"
            alt="背景"
            :src="
              getVirtualBackgroundImagePath(
                selectedBackgroundType,
                selectedLogoType
              )
            "
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import type { BackgroundType, LogoType } from "~/utils/virtualBackground";
import { OPTION_BUTTON_CLASS } from "~/utils/uiClasses";
import {
  BACKGROUND_TYPES,
  LOGO_TYPES,
  getVirtualBackgroundImagePath,
} from "~/utils/virtualBackground";

const backgroundTypes = BACKGROUND_TYPES;
const logoTypes = LOGO_TYPES;

const selectedBackgroundType = defineModel<BackgroundType>(
  "selectedBackgroundType",
  {
    required: true,
  },
);

const selectedLogoType = defineModel<LogoType>("selectedLogoType", {
  required: true,
});

const getOptionButtonClass = (
  selected: boolean,
  color: "blue" | "rose",
): string => {
  if (color === "blue") {
    return selected
      ? "border-blue-600 bg-blue-600 text-white shadow"
      : "border-blue-600 bg-white text-blue-600 hover:bg-blue-50";
  }

  return selected
    ? "border-rose-600 bg-rose-600 text-white shadow"
    : "border-rose-600 bg-white text-rose-600 hover:bg-rose-50";
};
</script>
