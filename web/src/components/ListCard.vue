<template>
  <BaseCard :title="title" :icon="icon">
    <template slot="body">
      <div class="nav jc-between">
        <div class="nav-item" :class="{ active: active === index }" v-for="(item, index) in categories" :key="index">
          <div @click="$refs.list.$swiper.slideTo(index)" class="nav-link">{{ item.name }}</div>
        </div>
      </div>

      <div class="p-t-3">
        <swiper ref="list" :options="{autoHeight: true}" @slideChange="() => active = $refs.list.$swiper.realIndex" class="h-auto">
          <swiper-slide v-for="(item, index) in categories" :key="index" style="display:block;">
            <slot name="items" :category="item"></slot>
            <!-- <div class="py-2 d-flex" v-for="(item, index) in item.newsList" :key="index">
              <div>{{ item.categoryName }}</div>
              <div>|</div>
              <div class="flex-1">{{ item.title }}</div>
              <div class="text-grey">{{ item.date }}</div>
            </div> -->
          </swiper-slide>
        </swiper>
      </div>

    </template>
  </BaseCard>
</template>

<script>
export default {
  name: 'ListCard',
  props: {
    title: {
      type: String,
      required: true
    },
    icon: {
      type: String,
      required: true
    },
    categories: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      active: 0
    }
  }
}
</script>

<style lang="scss">
@import '../assets/scss/_variables.scss';
</style>
