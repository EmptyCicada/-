<template>
  <div>
    <h1>文章列表</h1>
    <el-table :data="items">
      <el-table-column prop="_id" label="ID" width="300"></el-table-column>
      <el-table-column prop="categories" label="文章分类"></el-table-column>
      <el-table-column prop="title" label="文章标题"></el-table-column>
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
    this.getArticleList()   // 页面加载时自动调用
  },
  methods: {
    async getArticleList() {
      // 调用后端接口获取文章列表
      const res = await this.$http.get('/rest/articles')
      this.items = res.data
    },

    async onDelete(data) {

      this.$confirm(`确认删除文章${data.title}吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        await this.$http.delete(`/rest/articles/${data._id}`)
        this.$message.success('文章删除成功')   
        this.getArticleList()   // 删除后刷新列表
      }).catch(() => {
        this.$message.info('已取消删除')
      })

    },

    handleClick(id) {
      this.$router.push(`/articles/edit/${id}`)
    }
  }
} 
</script>