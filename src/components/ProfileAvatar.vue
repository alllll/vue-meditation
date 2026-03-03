<script setup lang="ts">
import AnxiousIcon from "@/icons/AnxiousIcon.vue";
import CalmIcon from "@/icons/CalmIcon.vue";
import FocusIcon from "@/icons/FocusIcon.vue";
import RelaxIcon from "@/icons/RelaxIcon.vue";
import { onMounted } from "vue";
import FeelingButton from "./FeelingButton.vue";

//const store = useProfileStore()

onMounted(() => {
  //store.fetchProfile()
});
</script>

<template>
  <div class="profile-avatar">
    <img src="/avatar.png" class="profile-avatar__image" alt="Аватар" />
    <div class="profile-welcome">Добро пожаловать, Наталья!</div>
    <div class="profile-question">Как вы сегодня себя чувствуете?</div>
    <div class="profile-feeling">
      <FeelingButton label="Спокойно">
        <CalmIcon />
      </FeelingButton>
      <FeelingButton label="Расслаблено">
        <RelaxIcon />
      </FeelingButton>
      <FeelingButton label="Фокусировано">
        <FocusIcon />
      </FeelingButton>
      <FeelingButton label="Тревожно">
        <AnxiousIcon />
      </FeelingButton>
    </div>
  </div>
</template>

<style scoped>
.profile-avatar {
  display: flex;
  flex-direction: column;
  font-size: 18px;
  margin-bottom: 40px;
}

.profile-avatar__image {
  width: 129px;
  height: 129px;
  border-radius: 50%;
}

.profile-feeling {
  display: flex;
  gap: 25px;
}

.profile-welcome {
  font-size: 30px;
  font-weight: 500;
  padding-top: 30px;
  padding-bottom: 2px;
}

.profile-question {
  font-size: 22px;
  opacity: 0.7;
  padding-bottom: 39px;
}
</style>
