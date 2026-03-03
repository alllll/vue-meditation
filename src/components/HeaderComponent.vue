<script setup lang="ts">
import LogoIcon from "../icons/LogoIcon.vue";
import ExitNavItem from "./ExitNavItem.vue";
import MeditationNavItem from "./MeditationNavItem.vue";
import StatsNavItem from "./StatsNavItem.vue";
</script>

<template>
  <header class="header-container">
    <LogoIcon />
    <nav class="nav">
      <MeditationNavItem
        to="/"
        active-color="white"
        default-color="white"
        :default-opacity="0.5"
      />

      <div class="nav-separator"></div>
      <StatsNavItem
        to="/stats"
        active-color="white"
        default-color="white"
        :default-opacity="0.5"
      />

      <div class="nav-separator"></div>
      <ExitNavItem
        to="/logout"
        active-color="white"
        default-color="white"
        :default-opacity="0.5"
      />
    </nav>
  </header>
</template>

<style scoped>
.header-container {
  display: flex;
  justify-content: space-between;
}

.nav {
  padding-top: 48px;
  display: flex;
}
.nav-item {
  display: flex;
  padding: 12px;
  width: 209px;
  flex-direction: column;
  gap: 1px;
  font-size: 22px;
  color: #ffffff;
  align-items: center;
}

.nav-separator {
  background-color: #3a5051;
  width: 3px;
  height: 92px;
}
</style>
