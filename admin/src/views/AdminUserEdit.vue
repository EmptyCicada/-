<template>
  <div>
    <h1>{{ id ? '编辑管理员' : '新建管理员' }}</h1>
    <el-form label-width="120px" :model="model" class="demo-form-inline">
      <el-form-item label="用户名">
        <el-input style="width: 300px;" v-model="model.username" placeholder="用户名"></el-input>
      </el-form-item>
      <el-form-item label="密码">
        <el-input style="width: 300px;" v-model="model.password" placeholder="密码" show-password></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onSubmit">保存</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>

export default {
  props: {
    id: {
      type: String,
      default: ''
    }
  },
  name: 'AdminUserEdit',
  data() {
    return {
      model: {},
      items: []
    }
  },
  created() {
    this.getUserList()
    if (this.id) {
      this.getUserDetail()
    }
  },
  methods: {
    async getUserDetail() {
      const res = await this.$http.get(`/rest/admin_users/${this.id}`)
      this.model = res.data
      console.log('model', this.model)
    },

    async getUserList() {
      const res = await this.$http.get('/rest/admin_users')
      this.items = res.data
    },

    async onSubmit() {
      if (this.id) {
        await this.$http.put(`/rest/admin_users/${this.id}`, this.model)
        this.$router.push('/admin_users/list')
        this.$message.success('管理员编辑成功')
        return
      }

      await this.$http.post('/rest/admin_users', this.model)
      this.$router.push('/admin_users/list')
      this.$message.success('管理员新增成功')
    },
  }
}
</script>