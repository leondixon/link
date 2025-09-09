<template>
  <UApp>
    <UHeader>
      <template #title>
        link
      </template>
    </UHeader>
    <UMain>
      <UContainer class="flex justify-center flex-auto">
        <NuxtPage />
      </UContainer>
    </UMain>
    <UFooter />
  </UApp>
</template>

<style>
#__nuxt {
  display: flex;
  flex-direction: column;
  width: 100vw;
  height: 100vh;
}
</style>
