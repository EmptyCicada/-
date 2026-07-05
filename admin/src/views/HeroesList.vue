<template>
  <div>
    <h1>英雄列表</h1>
    <el-table :data="items">
      <el-table-column prop="_id" label="ID" width="300"></el-table-column>
      <el-table-column prop="name" label="英雄名称"></el-table-column>
      <el-table-column prop="avatar" label="头像">
        <template slot-scope="scope">
          <el-image style="width: 30px; height: 30px" :src="scope.row.avatar" fit="contain"></el-image>
        </template>
      </el-table-column>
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
    this.getHeroList()   // 页面加载时自动调用
  },
  methods: {
    async getHeroList() {
      // 调用后端接口获取英雄列表
      const res = await this.$http.get('/rest/heroes')
      this.items = res.data
    },

    async onDelete(data) {

      this.$confirm(`确认删除英雄${data.name}吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        await this.$http.delete(`/rest/heroes/${data._id}`)
        this.$message.success('英雄删除成功')
        this.getHeroList()   // 删除后刷新列表  
      }).catch(() => {
        this.$message.info('已取消删除')
      })

    },

    handleClick(id) {
      this.$router.push(`/heroes/edit/${id}`)
    }
  }
} 
</script>