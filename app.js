import express from 'express';
// router handler를 만들기 위해 express import

import { PrismaClient } from '@prisma/client';
import { CreateProduct, CreateUser, PatchProducct, PatchProduct } from './structs';

const app = express();
app.use(express.json());

const prisma = new PrismaClient();
// const prisma = new PrismaClient();를 통해
// .env에 지정해놓은 DATABASE_URL 통해 프리즈마와 소통할 수 있는 서버 생성됨 251022 15:40

//users router handler
app.post('/users', async (req, res) => {
  assert(req.body, CreateUser);
  const {userPreference, ...userFields} = req.body;

  // prisma에게 내가 전달한 데이터를 기반으로 데이터베이스 서버에 user raw 생성
  // 이 때 데이터베이스 서버에 유저 프리퍼런스 raw도 같이 생성
  // 프리즈마에서는 새로운 데이터 생성을 완료한 후 데이터베이스 서버에서 해당 user raw를 갖고옴
  // 프리즈마는 ORM으로써 이 날 것의 유저 데이터를 현재의 JS code에서 다룰 수 있는 객체로 만들어줌 
  // 만들어진 객체가 최종적으로 user 변수에 할당됨 251023 16:36
  const user = await prisma.user.create({
    data: {
      ...userFields,
      userPreference: {
        create: userPreference
      },
    },
    Include: {
      userPreference: true
    },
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

//Products
app.post('/products', async (req, res) => {
  const data = req.body;
  assert(data, CreateProduct);
  const product = await prisma.product.create({
    data,
  });
  res.status(201).send(product);
});

app.get('/products', async (req, res) => {

});

app.get('/products/:id', async (req, res) => {
  
});

app.patch("/product/:id", async (req, res) => {
  const {id} = req.params;
  const data = req.body;
  assert(data, PatchProduct);

})