<template>
  <div>
    <h1>{{ id ? '编辑文章' : '新建文章' }}</h1>
    <el-form label-width="120px" :model="model" class="demo-form-inline">
      <el-form-item label="所属分类">
        <el-select v-model="model.categories" multiple placeholder="所属分类">
          <el-option v-for="item in items" :key="item._id" :label="item.name" :value="item._id"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="标题">
        <el-input style="width: 300px;" v-model="model.title" placeholder="标题"></el-input>
      </el-form-item>
      <el-form-item label="内容">
        <vue-editor v-model="model.body" useCustomImageHandler @image-added="handleImageAdded"></vue-editor>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onSubmit">保存</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>

import { VueEditor } from 'vue2-editor'

export default {
  props: {
    id: {
      type: String,
      default: ''
    }
  },
  components: {
    VueEditor
  },
  name: 'ArticleEdit',
  data() {
    return {
      model: {},
      items: []
    }
  },
  created() {
    this.getArticleList()
    if (this.id) {
      this.getArticleDetail()
    }
  },
  methods: {
    async getArticleDetail() {
      const res = await this.$http.get(`/rest/articles/${this.id}`)
      this.model = res.data
      console.log('model', this.model)
    },

    async getArticleList() {
      const res = await this.$http.get('/rest/categories')
      this.items = res.data
    },

    async handleImageAdded(file, editor, cursorLocation, resetUploader) {
      // 自定义图片上传逻辑
      const formData = new FormData();
      formData.append("file", file);

      const res = await this.$http.post('upload', formData)

      editor.insertEmbed(editor.getSelection().index, 'image', res.data.url);

      resetUploader()

      // 上传到服务器并插入图片
      // 上传成功后调用 resetUploader()
    },

    async onSubmit() {
      if (this.id) {
        await this.$http.put(`/rest/articles/${this.id}`, this.model)
        this.$router.push('/articles/list')
        this.$message.success('文章编辑成功')
        return
      }

      await this.$http.post('/rest/articles', this.model)
      this.$router.push('/articles/list')
      this.$message.success('文章新增成功')
    },
  }
}
</script>