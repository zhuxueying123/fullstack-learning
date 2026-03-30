const express = require('express')
const app = express()

app.get('/', (req, res) => {
  res.send('Hello 朱哼哼！你的第一个后端跑起来了 🚀')
})

app.listen(3000, () => {
  console.log('服务器启动：http://localhost:3000')
})
app.get('/user', (req, res) => {
  res.json({
    id: 1,
    name: '朱哼哼',
    role: 'frontend engineer',
  })
})
app.get('/user/:id', (req, res) => {
  const userId = req.params.id

  res.json({
    id: userId,
    name: '朱哼哼',
    message: `你请求的是用户 ${userId}`,
  })
})