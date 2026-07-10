<template>
  <div>
    <h1>{{ id ? '编辑英雄' : '新建英雄' }}</h1>
    <el-form :model="model" class="demo-form-inline" label-width="120px">
      <el-tabs v-model="activeTab" type="border-card">
        <el-tab-pane name="basic" label="基础信息">
          <el-form-item label="名称">
            <el-input v-model="model.name" placeholder="名称"></el-input>
          </el-form-item>
          <el-form-item label="称号">
            <el-input v-model="model.title" placeholder="称号"></el-input>
          </el-form-item>
          <el-form-item label="头像">
            <el-upload class="avatar-uploader" :action="uploadUrl" :headers="getAuthUser()" :show-file-list="false"
              :on-success="(res) => $set(model, 'avatar', res.url)">
              <img v-if="model.avatar" :src="model.avatar" class="avatar">
              <i v-else class="el-icon-plus avatar-uploader-icon"></i>
            </el-upload>
          </el-form-item>
          <el-form-item label="背景图">
            <el-upload class="avatar-uploader" :action="uploadUrl" :headers="getAuthUser()" :show-file-list="false"
              :on-success="(res) => $set(model, 'banner', res.url)">
              <img v-if="model.banner" :src="model.banner" class="avatar">
              <i v-else class="el-icon-plus avatar-uploader-icon"></i>
            </el-upload>
          </el-form-item>
          <el-form-item label="类型">
            <el-select v-model="model.categories" placeholder="类型" multiple style="width: 600px;">
              <el-option v-for="(item, index) in categories" :key="index" :label="item.name"
                :value="item._id"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="难度">
            <el-rate style="margin-top: 0.75rem;" :max="9" show-score v-model="model.score.difficulty"
              placeholder="难度"></el-rate>
          </el-form-item>
          <el-form-item label="技能">
            <el-rate style="margin-top: 0.75rem;" :max="9" show-score v-model="model.score.skills"
              placeholder="技能"></el-rate>
          </el-form-item>
          <el-form-item label="攻击">
            <el-rate style="margin-top: 0.75rem;" :max="9" show-score v-model="model.score.attack"
              placeholder="攻击"></el-rate>
          </el-form-item>
          <el-form-item label="生存">
            <el-rate style="margin-top: 0.75rem;" :max="9" show-score v-model="model.score.survive"
              placeholder="生存"></el-rate>
          </el-form-item>
          <el-form-item label="顺风出装">
            <el-select v-model="model.items1" placeholder="顺风出装" multiple style="width: 600px;">
              <el-option v-for="(item, index) in items" :key="index" :label="item.name" :value="item._id"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="逆风出装">
            <el-select v-model="model.items2" placeholder="逆风出装" multiple style="width: 600px;">
              <el-option v-for="(item, index) in items" :key="index" :label="item.name" :value="item._id"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="使用技巧">
            <el-input type="textarea" v-model="model.usageTips" placeholder="使用技巧"></el-input>
          </el-form-item>
          <el-form-item label="对抗技巧">
            <el-input type="textarea" v-model="model.battleTips" placeholder="对抗技巧"></el-input>
          </el-form-item>
          <el-form-item label="团战思路">
            <el-input type="textarea" v-model="model.teamTips" placeholder="团战思路"></el-input>
          </el-form-item>
        </el-tab-pane>

        <el-tab-pane name="skills" label="技能">
          <el-button type="primary" @click="model.skills.push({})"><i class="el-icon-plus"></i> 添加技能</el-button>
          <el-row type="flex" :gutter="20" style="margin-top: 1rem;flex-wrap: wrap;">
            <el-col v-for="(skill, index) in model.skills" :key="index" :span="12" :md="12">
              <el-form-item :label="`技能 ${index + 1}`">
                <el-input v-model="skill.name" placeholder="技能名称"></el-input>
              </el-form-item>
              <el-form-item label="冷却值">
                <el-input v-model="skill.delay" placeholder="冷却值"></el-input>
              </el-form-item>
              <el-form-item label="消耗">
                <el-input v-model="skill.cost" placeholder="消耗"></el-input>
              </el-form-item>
              <el-form-item label="图标">
                <el-upload class="avatar-uploader" :action="uploadUrl" :headers="getAuthUser()" :show-file-list="false"
                  :on-success="res => $set(skill, 'icon', res.url)">
                  <img v-if="skill.icon" :src="skill.icon" class="avatar">
                  <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                </el-upload>
              </el-form-item>
              <el-form-item label="描述">
                <el-input v-model="skill.description" placeholder="技能描述" type="textarea"></el-input>
              </el-form-item>
              <el-form-item label="小提示">
                <el-input v-model="skill.tips" placeholder="小提示" type="textarea"></el-input>
              </el-form-item>
              <el-form-item>
                <el-button type="danger" @click="model.skills.splice(index, 1)">删除技能</el-button>
              </el-form-item>
            </el-col>
          </el-row>
        </el-tab-pane>

        <el-tab-pane name="partners" label="最佳搭档">
          <el-button type="primary" @click="model.partners.push({})"><i class="el-icon-plus"></i> 添加搭档</el-button>
          <el-row type="flex" :gutter="20" style="margin-top: 1rem;flex-wrap: wrap;">
            <el-col v-for="(partner, index) in model.partners" :key="index" :span="12" :md="12">
              <el-form-item :label="`搭档 ${index + 1}`">
                <el-select filterable v-model="partner.hero" placeholder="搭档名称">
                  <el-option v-for="(hero, index) in heroes" :key="index" :label="hero.name" :value="hero._id"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="描述">
                <el-input v-model="partner.description" placeholder="搭档描述" type="textarea"></el-input>
              </el-form-item>
              <el-form-item>
                <el-button type="danger" @click="model.partners.splice(index, 1)">删除搭档</el-button>
              </el-form-item>
            </el-col>
          </el-row>
        </el-tab-pane>
      </el-tabs>


      <el-form-item style="margin-top: 1rem;">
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
  name: 'HeroEditView',
  data() {
    return {
      model: {
        name: '',
        avatar: '',
        usageTips: '',
        score: {
          difficulty: 0,
          skills: 0,
          attack: 0,
          survive: 0
        },
        skills: [],
        partners: []
      },
      categories: [],
      items: [],
      heroes: [],
      activeTab: 'basic'
    }
  },
  created() {
    if (this.id) {
      this.getHeroDetail()
    }
    this.getCategories()
    this.getItems()
    this.getHeroes()
  },
  methods: {
    async getCategories() {
      const res = await this.$http.get('/rest/categories')
      this.categories = res.data
    },
    async getHeroes() {
      const res = await this.$http.get('/rest/heroes')
      this.heroes = res.data
    },
    async getHeroDetail() {
      const res = await this.$http.get(`/rest/heroes/${this.id}`)
      this.model = { ...this.model, ...res.data }
      this.model = Object.assign({}, this.model, res.data)
      console.log('model', this.model)
    },

    async getItems() {
      const res = await this.$http.get('/rest/items')
      this.items = res.data
    },

    async onSubmit() {
      if (this.id) {
        await this.$http.put(`/rest/heroes/${this.id}`, this.model)
        this.$router.push('/heroes/list')
        this.$message.success('英雄编辑成功')
        return
      }

      await this.$http.post('/rest/heroes', this.model)
      this.$router.push('/heroes/list')
      this.$message.success('英雄新增成功')
    },
  }
}
</script>
