<template>
  <div class="page-hero" v-if="model">
    <div class="topBar bg-black py-2 px-3 d-flex ai-center text-white">
      <img alt="Vue logo" src="../assets/logo.png" height="30">
      <div class="px-2 flex-1">
        <span class="text-white fs-base">王者荣耀</span>
        <span class="m-l-2">攻略站</span>
      </div>
      <router-link to="/">更多英雄 &gt;</router-link>
    </div>

    <div class="top" :style="{ 'background-image': `url(${model.banner})` }">
      <div class="info text-white p-3 h-100 d-flex flex-column jc-end">
        <div class="fs-sm">{{ model.title }}</div>
        <h2 class="my-2">{{ model?.name || '' }}</h2>
        <div class="fs-sm">{{model.categories.map(item => item.name).join('/')}}</div>
        <div class="d-flex jc-between p-t-2">
          <div class="scores d-flex ai-center" v-if="model.score">
            <span>难度</span>
            <span class="badge bg-primary">{{ model.score.difficulty || '' }}</span>
            <span>技能</span>
            <span class="badge bg-blue-1">{{ model.score.skills || '' }}</span>
            <span>攻击</span>
            <span class="badge bg-danger">{{ model.score.attack || '' }}</span>
            <span>生存</span>
            <span class="badge bg-dark-2">{{ model.score.survive || '' }}</span>
          </div>
          <router-link to="/" class="text-grey fs-sm">皮肤：2 &gt;</router-link>
        </div>
      </div>
    </div>

    <div>
      <div class="px-3 bg-white">
        <div class="nav d-flex jc-around p-t-2 p-b-2 border-bottom">
          <div class="nav-item skills">
            <div class="nav-link">英雄初识</div>
          </div>
          <div class="nav-item">
            <div class="nav-link">进阶攻略</div>
          </div>
        </div>
      </div>

      <swiper>
        <swiper-slide>
          <div>
            <div class="p-3 bg-white border-bottom">
              <div class="d-flex" style="gap: 8px;">
                <router-link to="/" class="btn btn-lg flex-1">
                  <span class="icon iconfont">&#xe62f;</span>
                  英雄介绍视频
                </router-link>
                <router-link to="/" class="btn btn-lg flex-1">
                  <span class="icon iconfont">&#xe62f;</span>
                  英雄介绍视频
                </router-link>
              </div>
              <!-- skills -->
              <div class="skills bg-white m-t-4">
                <div class="d-flex jc-around">
                  <img class="icon" :class="{ 'skills': i === currentSkillIndex }" :src="item.icon" alt=""
                    v-for="(item, i) in model.skills" :key="i" @click="currentSkillIndex = i" />
                </div>
                <div v-if="currentSkill">
                  <div class="d-flex p-t-4 p-b-3">
                    <h3 class="m-0">{{ currentSkill.name }}</h3>
                    <span class="text-grey m-l-4">(冷却值：{{ currentSkill.delay }}秒，消耗：{{ currentSkill.cost }})</span>
                  </div>
                  <p>{{ currentSkill.description }}</p>
                  <div class="border-bottom"></div>
                  <p class="text-grey">小提示：{{ currentSkill.tips }}</p>
                </div>
              </div>
            </div>

            <BaseCard plain icon="&#xe62f;" title="出装推荐" class="hero-items">
              <template slot="body">
                <div class="fs-lg">顺风出装</div>
                <div class="d-flex jc-around text-center m-t-3">
                  <div v-for="(item, i) in model.items1" :key="i">
                    <img :src="item.icon" alt="" class="icon">
                    <div class="fs-xs">{{ item.name }}</div>
                  </div>
                </div>
                <div class="border-bottom m-t-3"></div>
                <div class="fs-lg m-t-3">逆风出装</div>
                <div class="d-flex jc-around text-center m-t-3">
                  <div v-for="(item, i) in model.items2" :key="i">
                    <img :src="item.icon" alt="" class="icon">
                    <div class="fs-xs">{{ item.name }}</div>
                  </div>
                </div>
              </template>
            </BaseCard>
            <BaseCard plain icon="&#xe62f;" title="使用技巧">
              <template slot="body">
                <p class="m-0">{{ model.usageTips }}</p>
              </template>
            </BaseCard>
            <BaseCard plain icon="&#xe62f;" title="对抗技巧">
              <template slot="body">
                <p class="m-0">{{ model.battleTips }}</p>
              </template>
            </BaseCard>
            <BaseCard plain icon="&#xe62f;" title="团战思路">
              <template slot="body">
                <p class="m-0">{{ model.teamTips }}</p>
              </template>
            </BaseCard>
            <BaseCard plain icon="&#xe62f;" title="英雄关系">
              <template slot="body">
                <div class="fs-xl">最佳搭档</div>
                <div v-for="(item,i) in model.partners" :key="i" class="d-flex ai-center p-t-4">
                  <img :src="item.hero.avatar" alt="" class="icon" height="50px">
                  <p class="fs-xs m-0 m-l-3">{{ item.description }}</p>
                </div>
                <div class="border-bottom m-t-3"></div>
              </template>
            </BaseCard>
          </div>
        </swiper-slide>
        <swiper-slide></swiper-slide>
      </swiper>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HeroView',
  props: {
    id: {
      required: true
    }
  },
  data() {
    return {
      model: null,
      currentSkillIndex: 0
    }
  },
  watch: {
    id: {
      handler(newVal, oldVal) {
        if (newVal !== oldVal) {
          this.getHero()
        }
      },
      immediate: true
    }
  },
  computed: {
    currentSkill() {
      return this.model.skills[this.currentSkillIndex]
    }
  },
  created() {
    // this.getHero()
  },
  methods: {
    async getHero() {
      const res = await this.$http.get(`/heroes/${this.id}`)
      this.model = res.data
    }
  }
}
</script>

<style lang="scss" scoped>
@import '../assets/scss/_variables.scss';

.page-hero {
  .top {
    height: 50vw;
    background: #fff no-repeat top center;
    background-size: cover;
  }

  .info {
    background: linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 1));

    .scores {
      .badge {
        margin: 0 0.25rem;
        display: inline-block;
        width: 1rem;
        height: 1rem;
        line-height: 1rem;
        text-align: center;
        border-radius: 50%;
        font-size: 0.6rem;
        border: 1px solid rgba(255, 255, 255, 0.2);
      }
    }
  }

  .skills {
    img.icon {
      width: 60px;
      height: 60px;
      border: 3px solid white;

      &.active {
        border: 3px solid map-get($colors, "primary");
      }

      border-radius: 50%;
    }
  }

  .hero-items {
    img.icon {
      width: 45px;
      height: 45px;
    }
  }
}
</style>
