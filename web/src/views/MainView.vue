<template>
  <div>
    <div class="topBar bg-black py-2 px-3 d-flex ai-center">
      <img alt="Vue logo" src="../assets/logo.png" height="30">
      <div class="px-2 flex-1">
        <div class="text-white fs-base">王者荣耀</div>
        <div class="text-dark-2 fs-base">团队成就更多</div>
      </div>
      <button class="btn btn-primary bg-primary">立即下载</button>
    </div>
    <div class="bg-primary p-t-3 p-b-2">
      <div class="nav p-b-1 nav-inverse jc-around">
        <div class="nav-item active">
          <router-link class="nav-link text-white" to="/">首页</router-link>
        </div>
        <div class="nav-item">
          <router-link class="nav-link text-white" to="/">攻略中心</router-link>
        </div>
        <div class="nav-item">
          <router-link class="nav-link text-white" to="/">赛事中心</router-link>
        </div>
      </div>
    </div>
    <router-view></router-view>
  </div>
</template>
<script>
export default {
  name: 'MainView',
}
</script>
<style lang="scss" scoped>
.topBar{
  position: sticky;
  top: 0;
  z-index: 999;
}
</style>
