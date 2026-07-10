<template>
  <div>
    <!-- 全局注册后，直接使用 <swiper> 和 <swiper-slide> -->
    <swiper :options="swiperOptions" class="h-200">
      <swiper-slide>
        <img class="w-100" src="../assets/images/banner1.jpeg" alt="banner1" />
      </swiper-slide>
      <swiper-slide>
        <img class="w-100" src="../assets/images/banner2.jpeg" alt="banner2" />
      </swiper-slide>
      <swiper-slide>
        <img class="w-100" src="../assets/images/banner3.jpeg" alt="banner3" />
      </swiper-slide>
      <!-- 分页器 -->
      <div class="swiper-pagination text-right px-3" slot="pagination"></div>
    </swiper>

    <div class="nav-icons bg-white m-t-3 text-center text-dark-2">
      <div class="d-flex flex-wrap">
        <div class="nav-item m-b-3" v-for="(item, index) in navList" :key="index">
          <i :class="['sprite', 'sprite-news', item.iconClass]"></i>
          <div>{{ item.label }}</div>
        </div>
      </div>
      <div class="bg-light py-2 fs-sm mr-1 d-flex ai-center jc-center">
        <i class="sprite sprite-arrow"></i>
        <span>收起</span>
      </div>
    </div>

    <ListCard title="新闻资讯" icon="&#xe647;" :categories="newsCats">
      <template #items="{ category }">
        <router-link :to="`/articles/${item._id}`" class="py-2 d-flex" v-for="(item, index) in category.newsList"
          :key="index">
          <div class="text-info">[{{ item.categoryName }}]</div>
          <div class="px-2">|</div>
          <div class="flex-1 text-ellipsis p-r-2">{{ item.title }}</div>
          <div class="text-grey">{{ item.createdAt | formatDate }}</div>
        </router-link>
      </template>
    </ListCard>

    <ListCard title="英雄列表" icon="&#xe6c0;" :categories="heroCats">
      <template #items="{ category }">
        <div class="d-flex flex-wrap">
          <router-link :to="`/heroes/${item._id}`" class="p-2 text-center" style="width: 20%;"
            v-for="(item, index) in category.heroList" :key="index">
            <img class="w-100 h-auto" :src="item.avatar" alt="">
            <div class="">{{ item.name }}</div>
          </router-link>
        </div>
      </template>
    </ListCard>
  </div>
</template>

<script>
import dayjs from 'dayjs';
export default {
  name: 'HomeView',
  filters: {
    formatDate(date) {
      return dayjs(date).format('MM/DD')
    }
  },
  data() {
    return {
      navList: [
        { iconClass: 'sprite-news-1', label: '爆料站' },
        { iconClass: 'sprite-news-2', label: '故事站' },
        { iconClass: 'sprite-news-3', label: '周边商城' },
        { iconClass: 'sprite-news-4', label: '体验服' },
        { iconClass: 'sprite-news-5', label: '新人专区' },
        { iconClass: 'sprite-news-6', label: '荣耀·传承' },
        { iconClass: 'sprite-news-7', label: '王者营地' },
        { iconClass: 'sprite-news-8', label: '公众号' },
        { iconClass: 'sprite-news-9', label: '版本介绍' },
        { iconClass: 'sprite-news-10', label: '对局环境' },
        { iconClass: 'sprite-news-11', label: 'IP共创计划' },
        { iconClass: 'sprite-news-12', label: '创意互动营' }
      ],

      newsCats: [],
      heroCats: [],
      swiperOptions: {
        // 自动播放
        autoplay: {
          delay: 3000,
          disableOnInteraction: false
        },
        // 循环
        loop: true,
        // 分页器
        pagination: {
          el: '.swiper-pagination',
          clickable: true
        },
        // 滑动速度
        speed: 500,
        // 鼠标拖动效果
        grabCursor: true
      }
    }
  },
  created() {
    this.getNewsCats()
    this.getHeroCats()
  },
  methods: {
    async getNewsCats() {
      const res = await this.$http.get('news/list')
      this.newsCats = res.data
    },
    async getHeroCats() {
      const res = await this.$http.get('heroes/list')
      this.heroCats = res.data
    }
  }
}
</script>

<style lang="scss" scoped>
@import '../assets/scss/_variables.scss';

/* 设置轮播容器大小 */
.swiper-container {
  width: 100%;
  height: 400px;
}

.swiper-slide {
  display: flex;
  align-items: center;
  justify-content: center;
}

.swiper-slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* 图片覆盖容器，保持比例 */
}

::v-deep .swiper-pagination {
  .swiper-pagination-bullet {
    background-color: map-get($colors, 'black');

    &.swiper-pagination-bullet-active {
      background-color: map-get($colors, 'white');
    }
  }

}

.nav-icons {

  .nav-item {
    width: 25%;
    position: relative;

    &::after {
      content: '';
      position: absolute;
      right: 0;
      top: 10px;
      /* 上边距 */
      bottom: 10px;
      /* 下边距 */
      width: 2px;
      background-color: $border-color;
      border-radius: 2px;
    }
  }
}
</style>