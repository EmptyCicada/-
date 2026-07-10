module.exports = app => {
  const router = require('express').Router()
  const mongoose = require('mongoose')
  const Category = mongoose.model('Category')
  const Article = mongoose.model('Article')
  const Hero = mongoose.model('Hero')

  // 导入新闻数据
  router.get('/news/init', async (req, res) => {
    const parent = await Category.findOne({ name: '新闻分类' })
    const cats = await Category.find().where({ 'parent': parent }).lean()

    const newsTitles = [
      "《王者荣耀》S44赛季不拘命格6月25日正式开启，孙悟空全新命格心魔六耳免费领",
      "猪八戒史诗皮肤超能救援7月9日上架，首周仅需490点券",
      "张飞免费皮肤街头猛卫上线！足球主题紫绿涂鸦风，完成对局任务即可兑换",
      "第三期狐妖小红娘联动曝光！甄姬、暃、露娜三款新皮肤即将上线",
      "限时点券商城暑假回归！瑶星之破晓联动皮肤幻光长生或可兑换",
      "2026KPL夏季赛赛事战令开启，干将莫邪星传说逐战神骁上线",
      "王者荣耀上线玩家共治判罚功能，2026上半年封禁403万违规账号",
      "西行封妖系列皮肤上线：姬小满灵喵仙官史诗皮肤、赵云飞龙神将传说皮肤首周优惠",
      "2026KPL奇妙日厦门站官宣！9月12-13日方特特惠门票248元",
      "星币储蓄罐活动开启：存星币砸金罐，每次取出最高可翻倍暴击",
      "王者荣耀全国大赛总决赛暨长春电竞嘉年华落幕，30000+玩家共赴峡谷派对",
      "2026KPL夏季赛第二月线下活动开启，KPL十年时光拼图卡限量发放",
      "S44赛季战令岁景四时上线：赵怀真、艾琳两款新皮肤免费/进阶获取",
      "金蝉限定史诗皮肤济世禅心加入碎片商店，88皮肤碎片即可兑换",
      "7月2日版本更新：澜、艾琳、影三英雄增强，西行封妖天幕祈愿开启",
      "王者荣耀全国大赛暨济南广智里电竞文化周启幕，全民电竞走进城市商圈",
      "S44新赛季扁鹊玩法升级！新增复活与斩杀效果，英雄试炼活动同步开启",
      "农场种芋头活动正式上线，登录送种子完成对局可抽实物礼盒",
      "2026KPL夏季赛第二月7月9日开赛，上海电竞中心观赛可领盛夏伴手礼",
      "伽罗首款星典藏皮肤开放，先享付模式首月仅需720星币体验30天"
    ]

    const newsList = newsTitles.map(title => {
      const randomCats = cats.slice(0).sort(() => Math.random() - 0.5)
      return {
        title,
        categories: randomCats.slice(0, 2)
      }
    })
    await Article.deleteMany()
    await Article.insertMany(newsList)
    res.send(newsList)
  })


  // 获取新闻列表
  router.get('/news/list', async (req, res) => {
    // const parent = await Category.findOne({ name: '新闻分类' }).populate({
    //   path: 'children',
    //   populate: ({
    //     path: 'newsList',
    //   })
    // }).lean()
    // res.send(parent)
    const parent = await Category.findOne({ name: '新闻分类' })

    const cats = await Category.aggregate([
      { $match: { parent: parent._id } },
      { $lookup: { from: 'articles', localField: '_id', foreignField: 'categories', as: 'newsList' } },
      {
        $addFields: {
          newsList: { $slice: ['$newsList', 5] }
        }
      }
    ])

    const subCats = cats.map(v => v._id)
    cats.unshift({
      name: '热门',
      newsList: await Article.find().where({ categories: { $in: subCats } }).populate('categories').limit(5).lean()
    })

    cats.map(cat => {
      cat.newsList.map(news => {
        news.categoryName = cat.name === '热门' ? news.categories[0]?.name : cat.name
        return news
      })
      return cat
    })

    res.send(cats)

  })

  //导入英雄数据
  router.get('/heroes/init', async (req, res) => {
    await Hero.deleteMany()
    const rawData = require('../../data/heroData.json')
    for (let cat of rawData) {
      if (cat.name === '热门') continue

      const CategoryDoc = await Category.findOne({ name: cat.name })
      cat.heroes = cat.heroes.map(hero => {
        hero.categories = [CategoryDoc]
        return hero
      })

      await Hero.insertMany(cat.heroes)
    }
    res.send(await Hero.find().lean())
  })

   // 获取英雄列表
  router.get('/heroes/list', async (req, res) => {
    const parent = await Category.findOne({ name: '英雄分类' })

    const cats = await Category.aggregate([
      { $match: { parent: parent._id } },
      { $lookup: { from: 'heroes', localField: '_id', foreignField: 'categories', as: 'heroList' } },
    ])

    const subCats = cats.map(v => v._id)
    cats.unshift({
      name: '热门',
      heroList: await Hero.find().where({ categories: { $in: subCats } }).limit(10).lean()
    })

    res.send(cats)

  })

  // 文章详情
  router.get('/articles/:id', async (req, res) => {
    const article = await Article.findOne({ _id: req.params.id }).lean()
    article.related = await Article.find().where({ categories: { $in: article.categories } }).limit(2).lean()
    res.send(article)
  })

  //英雄详情
  router.get('/heroes/:id', async (req, res) => {
    const hero = await Hero.findOne({ _id: req.params.id }).populate('categories items1 items2 partners.hero').lean()
    res.send(hero)
  })

  app.use('/web/api', router)
}