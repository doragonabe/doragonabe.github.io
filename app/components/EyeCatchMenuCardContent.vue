<template>
  <figure class="aspect-1000/665">
    <img
      src="~/assets/images/1000x665.png"
      alt=""
    />
  </figure>
  <p class="text-center text-[clamp(1rem,3vw,1.375rem)] text-blue-600">
    {{ label }}
  </p>
  <p
    class="relative min-h-15 text-[clamp(0.625rem,3vw,1rem)] break-all text-black/80"
  >
    {{ note }}
    <img
      class="absolute right-0 bottom-0 h-10 w-10"
      src="~/assets/images/arrow1.svg"
      alt=""
    />
  </p>
</template>

<script lang="ts" setup>
defineProps<{
  label: string;
  note: string;
}>();
</script>
