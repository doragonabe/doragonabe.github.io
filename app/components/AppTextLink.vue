<template>
  <NuxtLink
    :class="TEXT_LINK_CLASS"
    :external="external"
    :rel="target === '_blank' ? 'noopener noreferrer' : undefined"
    :target="target"
    :to="to"
  >
    <slot />
  </NuxtLink>
</template>

<script lang="ts" setup>
import { TEXT_LINK_CLASS } from "~/utils/uiClasses";

defineProps<{
  to: string | Record<string, unknown>;
  target?: string;
  external?: boolean;
}>();
</script>
