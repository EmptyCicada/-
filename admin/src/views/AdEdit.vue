<template>
  <div>
    <h1>{{ id ? '编辑广告位' : '新建广告位' }}</h1>
    <el-form label-width="120px" :model="model" class="demo-form-inline">
      <el-form-item label="广告位名称">
        <el-input style="width: 300px;" v-model="model.name" placeholder="名称"></el-input>
      </el-form-item>
      <el-form-item label="添加广告">
        <el-button type="primary" @click="model.items.push({})"><i class="el-icon-plus"></i> 添加广告</el-button>
        <el-row type="flex" :gutter="20" style="margin-top: 1rem;flex-wrap: wrap;">
          <el-col v-for="(item, index) in model.items" :key="index" :span="12" :md="12">
            <el-form-item label="跳转链接（URL）">
              <el-input v-model="item.url" placeholder="跳转链接"></el-input>
            </el-form-item>
            <el-form-item label="广告图片" style="margin-top: 1rem;">
              <el-upload class="avatar-uploader" :action="uploadUrl" :headers="getAuthUser()" :show-file-list="false"
                :on-success="res => $set(item, 'image', res.url)">
                <img v-if="item.image" :src="item.image" class="avatar">
                <i v-else class="el-icon-plus avatar-uploader-icon"></i>
              </el-upload>
            </el-form-item>
            <el-form-item>
              <el-button type="danger" @click="model.items.splice(index, 1)">删除广告</el-button>
            </el-form-item>
          </el-col>
        </el-row>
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
  name: 'AdEdit',
  data() {
    return {
      model: {
        items: []
      },
    }
  },
  created() {
    if (this.id) {
      this.getAdDetail()
    }
  },
  methods: {
    async getAdDetail() {
      const res = await this.$http.get(`/rest/ads/${this.id}`)
      this.model = res.data
      console.log('model', this.model)
    },

    async onSubmit() {
      if (this.id) {
        await this.$http.put(`/rest/ads/${this.id}`, this.model)
        this.$router.push('/ads/list')
        this.$message.success('广告位编辑成功')
        return
      }
      console.log('model', this.model)
      await this.$http.post('/rest/ads', this.model)
      this.$router.push('/ads/list')
      this.$message.success('广告位新增成功')
    },
  }
}
</script>
