<template>
  <div>
    <h1>管理员列表</h1>
    <el-table :data="items">
      <el-table-column prop="_id" label="ID" width="300"></el-table-column>
      <el-table-column prop="username" label="用户名"></el-table-column>
      <el-table-column fixed="right" label="操作" width="100">
        <template slot-scope="scope">
          <el-button type="text" size="small" @click="handleClick(scope.row._id)">编辑</el-button>
          <el-button type="text" size="small" @click="onDelete(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
export default {
  data() {
    return {
      items: []
    }
  },
  created() {
    this.getUserList()   // 页面加载时自动调用
  },
  methods: {
    async getUserList() {
      // 调用后端接口获取管理员列表
      const res = await this.$http.get('/rest/admin_users')
      this.items = res.data
    },

    async onDelete(data) {

      this.$confirm(`确认删除分类${data.name}吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        await this.$http.delete(`/rest/admin_users/${data._id}`)
        this.$message.success('管理员删除成功')
        this.getUserList()   // 删除后刷新列表
      }).catch(() => {
        this.$message.info('已取消删除')
      })

    },

    handleClick(id) {
      this.$router.push(`/admin_users/edit/${id}`)
    }
  }
} 
</script>