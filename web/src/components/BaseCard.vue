<template>
  <div class="card bg-white p-3 m-t-3">
    <div class="card-header d-flex ai-center" :class="{'border-bottom': !plain, 'p-b-3': !plain}">
      <span class="icon iconfont fs-lg" v-html="icon"></span>
      <div class="fs-lg flex-1 px-2"><strong>{{ title }}</strong></div>
      <span class="icon iconfont fs-lg" v-if="!plain">&#xe719;</span>
    </div>
    <div class="card-body p-t-3">
      <slot name="body">

      </slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BaseCard',
  props: {
    title: {
      type: String,
      required: true
    },
    icon: {
      type: String,
      required: true
    },
    plain: {
      type: Boolean,
    }
  },
  data() {
    return {
      data: ''
    }
  },
  created() {

  },
  methods: {

  }
}
</script>

<style lang="scss">
@import '../assets/scss/_variables.scss';

.card {
  border-bottom: 1px solid $border-color;
}
</style>
