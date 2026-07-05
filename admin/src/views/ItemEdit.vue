<template>
  <div>
    <h1>{{ id ? '编辑物品' : '新建物品' }}</h1>
    <el-form label-width="120px" :model="model" class="demo-form-inline">
      <el-form-item label="名称">
        <el-input style="width: 300px;" v-model="model.name" placeholder="名称"></el-input>
      </el-form-item>
      <el-form-item label="图标">
        <el-upload class="avatar-uploader" :action="uploadUrl" :headers="getAuthUser()" :show-file-list="false"
          :on-success="handleAvatarSuccess">
          <img v-if="model.icon" :src="model.icon" class="avatar">
          <i v-else class="el-icon-plus avatar-uploader-icon"></i>
        </el-upload>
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
  name: 'ItemEditView',
  data() {
    return {
      model: {
        name: '',
        icon: ''
      },
      imageUrl: ''
    }
  },
  created() {
    if (this.id) {
      this.getCategoryDetail()
    }
  },
  methods: {
    async getCategoryDetail() {
      const res = await this.$http.get(`/rest/items/${this.id}`)
      this.model = res.data
      console.log('model', this.model)
    },

    async onSubmit() {
      if (this.id) {
        await this.$http.put(`/rest/items/${this.id}`, this.model)
        this.$router.push('/items/list')
        this.$message.success('物品编辑成功')
        return
      }

      await this.$http.post('/rest/items', this.model)
      this.$router.push('/items/list')
      this.$message.success('物品新增成功')
    },

    handleAvatarSuccess(res) {
      this.model.icon = res.url
    },
  }
}
</script>
