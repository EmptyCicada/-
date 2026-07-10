// 登录校验中间件


module.exports = options => {
  const jwt = require('jsonwebtoken')
  const assert = require('http-assert')
  const AdminUser = require('../models/AdminUser')  // ← 引入 AdminUser 模型

  return async (req, res, next) => {
    // 1. 从请求头获取 token
    const token = String(req.headers.authorization || '').split(' ').pop()

    // 2. 没有 token
    assert(token, 401, 'token不存在请先登录')

    try {
      // 3. 验证 token，获取用户 ID
      const secret = req.app.get('secret')
      const decoded = jwt.verify(token, secret)  // ← 用 secret 变量
      const userId = decoded.id

      // 4. 根据 ID 查询用户是否存在
      const user = await AdminUser.findById(userId)
      assert(user, 401, '用户不存在')

      // 5. 把用户信息挂到 req 上，供后续接口使用
      req.user = user

      // 6. 验证通过，放行！
      next()  // ← 不要加 await

    } catch (err) {
      // Express 5 中 async 中间件必须通过 next(err) 传递错误
      next(err.status ? err : Object.assign(err, { status: 401 }))
    }
  }
}