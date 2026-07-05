<template>
  <div class="login-container">
    <el-card header="请登录" class="login-card">
      <el-form ref="form" :model="model" label-width="80px">
        <el-form-item label="用户名">
          <el-input style="width: 300px;" v-model="model.username" placeholder="用户名"></el-input>
        </el-form-item>
        <el-form-item label="密码">
          <el-input show-password style="width: 300px;" v-model="model.password" placeholder="密码"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onSubmit">登录</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'LoginPage',
  data() {
    return {
      model: {
        username: '',
        password: ''
      }
    }
  },
  methods: {
    async onSubmit() {
      const res = await this.$http.post('/login', this.model)
      
      localStorage.setItem('token', res.data.token)
      this.$message.success('登录成功')
      this.$router.push('/')
    }
  }
}
</script>

<style scoped>
.login-container {
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
} 
</style>
