<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Button from 'primevue/button'
import Card from 'primevue/card'

// Public marketing landing — SSR-rendered for SEO. CTAs point to /login;
// already-authenticated visitors get bounced to /play by the guestOnly guard.
const { t } = useI18n()

const features = [
  { icon: 'pi pi-star', key: 'curated' },
  { icon: 'pi pi-bolt', key: 'fresh' },
  { icon: 'pi pi-mobile', key: 'anywhere' },
]
const stats = ['stat1', 'stat2', 'stat3']

function start(): void {
  navigateTo('/login')
}
</script>

<template>
  <div class="flex-1">
    <!-- 1 — Hero -->
    <section
      class="min-h-screen flex flex-column align-items-center justify-content-center text-center gap-4 px-4 py-8"
    >
      <i class="pi pi-play-circle text-primary text-6xl" aria-hidden="true" />
      <h1 class="text-4xl md:text-6xl font-bold m-0 line-height-2">
        {{ t('landing.hero.title') }}
      </h1>
      <p class="text-lg md:text-2xl text-color-secondary m-0 max-w-30rem">
        {{ t('landing.hero.subtitle') }}
      </p>
      <Button
        size="large"
        icon="pi pi-arrow-right"
        icon-pos="right"
        :label="t('landing.hero.cta')"
        @click="start"
      />
    </section>

    <!-- 2 — Curated games -->
    <section
      class="min-h-screen flex flex-column align-items-center justify-content-center gap-5 px-4 py-8"
    >
      <div class="text-center max-w-30rem">
        <h2 class="text-3xl md:text-5xl font-bold m-0">{{ t('landing.games.title') }}</h2>
        <p class="text-lg text-color-secondary mt-3 mb-0">{{ t('landing.games.subtitle') }}</p>
      </div>
      <div class="container">
        <div class="grid">
          <div v-for="f in features" :key="f.key" class="col-12 md:col-4">
          <Card class="h-full text-center shadow-2 border-round-xl">
            <template #content>
              <i :class="f.icon" class="text-primary text-4xl" aria-hidden="true" />
              <h3 class="text-xl font-semibold mt-3 mb-2">
                {{ t(`landing.games.${f.key}.title`) }}
              </h3>
              <p class="text-color-secondary m-0">{{ t(`landing.games.${f.key}.text`) }}</p>
            </template>
          </Card>
          </div>
        </div>
      </div>
    </section>

    <!-- 3 — Tournaments -->
    <section
      class="min-h-screen flex flex-column align-items-center justify-content-center text-center gap-5 px-4 py-8"
    >
      <div class="max-w-30rem">
        <h2 class="text-3xl md:text-5xl font-bold m-0">{{ t('landing.tournaments.title') }}</h2>
        <p class="text-lg text-color-secondary mt-3 mb-0">
          {{ t('landing.tournaments.subtitle') }}
        </p>
      </div>
      <div class="flex flex-column md:flex-row gap-5 justify-content-center">
        <div v-for="s in stats" :key="s" class="flex flex-column gap-1">
          <span class="text-4xl md:text-5xl font-bold text-primary">
            {{ t(`landing.tournaments.${s}`) }}
          </span>
          <span class="text-color-secondary">{{ t(`landing.tournaments.${s}label`) }}</span>
        </div>
      </div>
    </section>

    <!-- 4 — Call to action -->
    <section
      class="min-h-screen flex flex-column align-items-center justify-content-center text-center gap-4 px-4 py-8"
    >
      <h2 class="text-3xl md:text-6xl font-bold m-0">{{ t('landing.cta.title') }}</h2>
      <p class="text-lg md:text-2xl text-color-secondary m-0 max-w-30rem">
        {{ t('landing.cta.subtitle') }}
      </p>
      <Button size="large" icon="pi pi-sign-in" :label="t('landing.cta.button')" @click="start" />
    </section>
  </div>
</template>
