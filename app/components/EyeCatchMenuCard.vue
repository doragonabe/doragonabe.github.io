<template>
  <article
    class="h-full w-full rounded-sm border border-stone-400/55 bg-white p-[6%] shadow-[0.1875rem_0.25rem_0.125rem_rgba(0,0,0,0.1)]"
  >
    <NuxtLink
      v-if="item.kind === 'route'"
      class="block hover:relative hover:top-px hover:left-px"
      :to="{ name: item.name }"
      @click="useScrollTo('#main')"
    >
      <EyeCatchMenuCardContent
        :label="item.label"
        note=""
      />
    </NuxtLink>

    <NuxtLink
      v-else
      class="block hover:relative hover:top-px hover:left-px"
      :to="item.href"
      target="_blank"
      external
    >
      <EyeCatchMenuCardContent
        :label="item.label"
        :note="item.note"
      />
    </NuxtLink>
  </article>
</template>

<script lang="ts" setup>
import type { AppMenuItem } from "~/utils/navigation";

defineProps<{
  item: AppMenuItem;
}>();
</script>
