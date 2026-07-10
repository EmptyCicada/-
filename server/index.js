const express = require('express')

const app = express()

app.set('secret', 'myKey')

app.use(require('cors')())
app.use(express.json())

app.use('/admin/',express.static(__dirname + '/admin'))  // 静态文件托管，访问/admin/xxx.jpg就能访问到admin目录下的文件
app.use('/',express.static(__dirname + '/web'))  // 静态文件托管，访问/web/xxx.jpg就能访问到web目录下的文件

app.use('/uploads', express.static(__dirname + '/uploads'))  // 静态文件托管，访问/uploads/xxx.jpg就能访问到uploads目录下的文件

require('./plugins/db')(app)
require('./routes/admin')(app)
require('./routes/web')(app)

app.listen(3000, () => {
  console.log('https://localhost:3000/admin/api')
})
