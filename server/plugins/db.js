module.exports = app => {
  const mongoose = require('mongoose')
  mongoose.connect('mongodb://localhost:27017/node-vue-moba')
    .then(() => console.log('数据库连接成功 ✅'))
    .catch(err => console.log('数据库连接失败 ❌', err))

  // 自动加载所有模型 npm i require-all
  // require('require-all')(__dirname + '/../models')
  require('require-all')(__dirname + '/../models')
}