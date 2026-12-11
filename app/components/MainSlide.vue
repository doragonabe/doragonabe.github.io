<template>
  <div class="slider-container w-full">
    <div class="slider-area w-full">
      <div
        class="slider-item"
        v-for="slide in slides"
        :key="slide.src"
        :style="{ animationDelay: slide.delay }"
      >
        <svg
          viewBox="0, 0, 400, 180"
          xmlns="http://www.w3.org/2000/svg"
        >
          <clipPath :id="slide.clipPathId">
            <path :d="CLIP_PATH_D" />
          </clipPath>
          <image
            :clip-path="`url(#${slide.clipPathId})`"
            :href="slide.src"
            fetchpriority="high"
            height="180"
            width="400"
          />
          <path
            :d="WAVE_PATH_D"
            fill="#39b2ff"
            opacity=".3"
          />
        </svg>
      </div>
    </div>
  </div>
</template>
<style scoped>
.slider-container {
  height: -webkit-fill-available;
}

.slider-area {
  position: relative;
  height: inherit;
}

.slider-item {
  position: absolute;
  inset: 0;
  opacity: 0;
  z-index: 0;
  animation: slideShow 15s linear infinite;
}

.slider-item svg {
  display: block;
  width: 100%;
  height: 100%;
}

@keyframes slideShow {
  0% {
    opacity: 0;
  }

  10% {
    opacity: 1;
  }

  35% {
    opacity: 1;
  }

  45% {
    opacity: 0;
  }

  100% {
    opacity: 0;
  }
}
</style>
<script lang="ts" setup>
import slide1 from "~/assets/images/slide1.webp";
import slide2 from "~/assets/images/slide2.webp";
import slide3 from "~/assets/images/slide3.webp";

const CLIP_PATH_D =
  "M 400 125 C 400 139.419 382 177 331 151 C 309 190 232.248 166.212 199 153 C 90 109.686 40 141.096 0 160 L 0 0 C 0 0 395 0 400 0";
const WAVE_PATH_D =
  "M 72 121 C 47.059 121.44 22.504 128.238 0 139 L 0 160 C 68 125 110 121 199 153 C 309.969 192.899 327 157 331 151 C 380.587 177.197 400 140.086 400 125 C 400 123.952 400 125.489 400 125 C 378 158 359 154 330 146 C 289 172 217 149 199 143 C 164 130 120 118 72 121";

const slides = [
  { src: slide1, delay: "-2s", clipPathId: "main-slide-clip-1" },
  { src: slide2, delay: "3s", clipPathId: "main-slide-clip-2" },
  { src: slide3, delay: "8s", clipPathId: "main-slide-clip-3" },
] as const;
</script>
