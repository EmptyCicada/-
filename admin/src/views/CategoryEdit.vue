<template>
  <div>
    <h1>{{ id ? '编辑分类' : '新建分类' }}</h1>
    <el-form label-width="120px" :model="model" class="demo-form-inline">
      <el-form-item label="上级分类">
        <el-select v-model="model.parent" placeholder="上级分类">
          <el-option v-for="item in items" :key="item._id" :label="item.name" :value="item._id"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="名称">
        <el-input style="width: 300px;" v-model="model.name" placeholder="名称"></el-input>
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
  name: 'CategoryEdit',
  data() {
    return {
      model: {},
      items: []
    }
  },
  created() {
    this.getCategoryList()
    if (this.id) {
      this.getCategoryDetail()
    }
  },
  methods: {
    async getCategoryDetail() {
      const res = await this.$http.get(`/rest/categories/${this.id}`)
      this.model = res.data
      console.log('model', this.model)
    },

    async getCategoryList() {
      const res = await this.$http.get('/rest/categories')
      this.items = res.data
    },

    async onSubmit() {
      if (this.id) {
        await this.$http.put(`/rest/categories/${this.id}`, this.model)
        this.$router.push('/category/list')
        this.$message.success('分类编辑成功')
        return
      }

      await this.$http.post('/rest/categories', this.model)
      this.$router.push('/category/list')
      this.$message.success('分类新增成功')
    },
  }
}
</script>