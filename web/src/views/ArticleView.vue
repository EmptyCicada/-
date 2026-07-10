<template>
  <div class="page-article" v-if="model">
    <div class="d-flex py-3 px-2 border-bottom ai-center">
      <span class="icon iconfont text-blue" @click="goBack">&#xf0115;</span>
      <div class="flex-1 text-blue">{{ model.title }}</div>
      <div class="text-grey fs-xs">{{ model.createdAt | formatDate }}</div>
    </div>
    <div v-html="model.body" class="px-3 body fs-lg"></div>

    <div class="px-3 py-2 border-top">
      <div class="d-flex ai-center">
        <span class="icon iconfont text-blue">&#xf0115;</span>
        <span class="text-blue fs-lg ml-1">相关资讯</span>
      </div>
      <div class="py-2">
        <router-link style="display: block;" :to="`/articles/${v._id}`" v-for="v in model.related" :key="v._id" class="text-blue fs-lg py-2">{{
          v.title }}</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import dayjs from 'dayjs';
export default {
  name: 'ArticleView',
  filters: {
    formatDate(date) {
      return dayjs(date).format('YYYY-MM-DD')
    }
  },
  props: {
    id: {
      required: true
    }
  },
  data() {
    return {
      model: null
    }
  },
  watch: {
    id: {
      handler(newVal, oldVal) {
        if (newVal !== oldVal) {
          this.getArticle()
        }
      },
      immediate: true
    }
  },
  created() {
    this.getArticle()
  },
  methods: {
    async getArticle() {
      const res = await this.$http.get(`/articles/${this.id}`)
      this.model = res.data
    },
    goBack() {
      this.$router.push('/')
    }
  }
}
</script>
<style lang="scss">
.page-article {

  .body {
    img {
      width: 100%;
      height: auto;
    }

    iframe {
      width: 100%;
      height: auto;
    }
  }
}
</style>
