<script setup lang="ts">
import { onMounted } from "vue";

//const store = useProfileStore()

onMounted(() => {
  //store.fetchProfile()
});
</script>

<template>
  <div class="profile-avatar">
    <img src="/avatar.png" class="profile-avatar__image" alt="Аватар" />
    <div>Добро пожаловать, Наталья!</div>
    <div>Как вы сегодня себя чувствуете?</div>
  </div>
</template>

<style scoped>
.profile-avatar {
  display: flex;
  flex-direction: column;
  gap: 24px;
  font-size: 18px;
  margin-bottom: 40px;
}

.profile-avatar__image {
  width: 129px;
  height: 129px;
  border-radius: 50%;
  object-fit: cover;
}
</style>
