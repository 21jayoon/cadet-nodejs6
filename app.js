import express from 'express';
// router handler를 만들기 위해 express import

import { PrismaClient } from '@prisma/client';

const app = express();
app.use(express.json());

const prisma = new PrismaClient();
// const prisma = new PrismaClient();를 통해
// .env에 지정해놓은 DATABASE_URL 통해 프리즈마와 소통할 수 있는 서버 생성됨 251022 15:40

//users router handler
app.post('/users', async (req, res) => {
  const data = req.body;
  const user = await prisma.user.create({
    data
  });
  res.sendStatus(201).send(user);
});

app.get('/users', async (req, res) => {
  const users = await prisma.user.findMany();
  console.log(users);
  res.send(users);
})

app.get('/users/:id', async (req, res) => {
  const id = req.params.id;
  const user = await prisma.user.findUnique({
    where: { id: id },
    //shorthand 문법으로 {id} 하나만 입력해도 됨 1022 16:40
  });
  console.log(user);
  res.send(user);
});

app.patch('/users/:id', async (req, res) => {
  const id = req.params.id;
  //위 코드는 const { id } = req.params;와 동일하다. 1022 17:06
  const data = req.body;
  const user = await prisma.user.update({
    where: { id },
    data: data
    //여기도 쇼트핸드문법으로 data: data 대신
    // data 하나만 적어줘도 된다. 251022 17:05 
  });
  res.send(user);
});

app.delete('/users/:id', async (req, res) => {
  const { id } = req.params;
  const user = await prisma.user.delete({
    where: { id }
  });
  res.send(user);
});

app.listen(
  process.env.PORT || 3000, 
  () => console.log(`Server started`)
);