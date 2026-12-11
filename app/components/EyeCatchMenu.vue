<template>
  <div class="grid grid-cols-3 gap-x-4 gap-y-4 px-4">
    <EyeCatchMenuCard
      v-for="item in menuItems"
      :key="getMenuItemKey(item)"
      :item="item"
    />
  </div>
</template>

<script lang="ts" setup>
import { EYECATCH_MENU_ITEMS, getMenuItemKey } from "~/utils/navigation";

const menuItems = EYECATCH_MENU_ITEMS;
</script>
