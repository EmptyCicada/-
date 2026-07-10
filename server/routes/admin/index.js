module.exports = app => {
  const express = require('express')
  const router = express.Router({
    mergeParams: true  // 允许访问父路由的参数（:resource）
  })
  // const Category = require('../../models/Category')
  const authMiddleware = require('../../middleware/auth')
  const assert = require('http-assert')


  // create 创建资源
  router.post('/', async (req, res) => {
    const model = await req.model.create(req.body)
    res.send(model)
  })

  // update 更新资源
  router.put('/:id', async (req, res) => {
    const model = await req.model.findByIdAndUpdate(req.params.id, req.body)
    res.send(model)
  })


  // delete 删除资源
  router.delete('/:id', async (req, res) => {
    const model = await req.model.findByIdAndDelete(req.params.id)
    res.send(model)
  })


  // read 查询资源列表
  router.get('/', async (req, res) => {

    // 有关联表查询，需要设置populate选项
    const queryOptions = {}
    if (req.model.modelName === 'Category') {
      queryOptions.populate = 'parent'
    }

    // setOptions(queryOptions) 给查询添加额外的选项，把populate变成动态的
    const items = await req.model.find().setOptions(queryOptions).limit(100)
    res.send(items)
  })


  // read 查询资源详情
  router.get('/:id', async (req, res) => {
    const model = await req.model.findById(req.params.id)
    res.send(model)
  })


  // 通用CRUD接口
  app.use('/admin/api/rest/:resource', authMiddleware(), async (req, res, next) => {
    // 通过inflection将资源名称转换为模型名称
    const modelName = require('inflection').classify(req.params.resource)  // npm install inflection  转换为驼峰命名法
    req.model = require(`../../models/${modelName}`)
    next()
  }, router)


  // npm install multer --save  文件上传中间件
  const multer = require('multer')
  const upload = multer({ dest: __dirname + '/../../uploads' })  // 上传文件的目录
  app.post('/admin/api/upload', authMiddleware(), upload.single('file'), async (req, res) => {
    const file = req.file
    file.url = `http://localhost:3000/uploads/${file.filename}`
    res.send(file)
  })

  // login 登录
  app.post('/admin/api/login', async (req, res) => {
    const { username, password } = req.body
    //1、 验证用户名和密码是否为空
    assert(username && password, 400, '用户名和密码不能为空')
    //2、 验证用户名是否存在
    //3、 验证用户名和密码是否正确
    const AdminUser = require('../../models/AdminUser')
    const user = await AdminUser.findOne({ username }).select('+password')
    assert(user, 402, '用户名不存在')
    const isValid = require('bcrypt').compareSync(password, user.password)
    assert(isValid, 402, '密码错误')
    //4、 生成token返回给客户端
    const token = require('jsonwebtoken').sign({ id: user._id }, app.get('secret'), { expiresIn: '24h' })
    res.send({ token })
  })

  // 错误处理中间件 使用assert库后，需要在路由最后面
  app.use(async (err, req, res, next) => {
    res.status(err.status || 500).send({ message: err.message || 'Internal Server Error' })
  })
}
