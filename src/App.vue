<script setup lang="ts">
import { RouterView } from "vue-router";
import HeaderComponent from "./components/HeaderComponent.vue";
import ProfileAvatar from "./components/ProfileAvatar.vue";
</script>

<template>
  <HeaderComponent />
  <main class="main">
    <div class="left-block">
      <ProfileAvatar />
    </div>
    <div><RouterView /></div>
  </main>
</template>

<style scoped>
.main {
  display: flex;
  min-height: calc(100vh - 140px);
  gap: 200px;
  max-width: 1450px;
}

.left-block {
  min-width: 400px;
  padding-left: 59px;
}
</style>
