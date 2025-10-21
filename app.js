import express from 'express';
import tasks from './seedData.js';
import mongoose from 'mongoose';
import { DATABASE_URL } from './constants.js';
import Task from './task.js';
import cors from 'cors';

//app 객체 만들기
const PORT = 3000;
const app = express();

await mongoose.connect(DATABASE_URL);

// When you use nodemon, but there's a error
// 'command not found: nodemon',
// you can use 'npx nodemon app.js' or using script,
// 'npm run dev'. 251020 13:37

/** Route Handler
 * 1. Event-driven programming:
 * http method, URL에 대해 콜백 함수(라우트 핸들러)를 구현하고 등록해둔다.
 * 서버에 request 발생 시, express는 이 콜백 함수를 실행하는 구조
 * 2. 콜백함수의 대표 parameter
 * req: 리퀘스트 객체. 리퀘스트 확인에 필요한 데이터와 함수가 제공됨
 * res: response 객체. 리스폰스 내보낼 때 필요한 함수가 제공됨
 * 251020 14:28
 */

// 모든 origin에 대해 cors 허용
app.use(cors());
app.use(express.json());

app.post('/tasks', async (req, res) => {
  const data = req.body;

  //기존에는 map 등을 이용한 체번 과정??이 필요했음 251021 11:39
  // const ids = tasks.map((task) => task.id);
  // const nextId = Math.max(...ids) + 1;
  const newTask = await Task.create(data);
  //Task.create(req.body)로 데이터 값을 바로 넣어줘도 된다. 251021 11:42
  res.status(201).send(newTask);
});

app.get('/tasks', async (req, res) => {
  /** 쿼리 파라미터
   *  - sort: 'oldest'인 경우 오래된 태스크 기준, 나머지 경우 새로운 태스크 기준
   *  - count: 태스크 개수
   */
  const sort = req.query.sort;
  const count = Number(req.query.count);

  if (count === 0) {
    return res.json([]);
  }

  // Use Ternary operator 삼항연산자 사용
  const sortOption = 
    sort === 'oldest' ?
    ['createdAt', 'asc'] : ['createdAt', 'desc'];

  // 비동기 작업의 순서 보장 필요 => await 사용,
  // (req, res) 화살표 함수 앞에 async 붙이기 251021 11:13
  const newTasks = await Task.find().limit(count).sort([sortOption]);

  res.send(newTasks);
});

app.get('/tasks/:id', async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (task) {
    res.send(task);
  } else {
    res.status(404).send({ message: 'Cannot find given id.' });
  }
});

// ':id'는 다이나믹 URL이라고 한다.
app.patch('/tasks/:id', async (req, res) => {
  const id = req.params.id;
  const task = await Task.findById(id);
  if (task) {
    //Object.keys(a)는 {}로 둘러싸여있는 형태의 
    // 데이터 a의 각 key를 String으로 바꾼다. 251020 17:37

    Object.keys(req.body).forEach((key) => {
      task[key] = req.body[key];
      //새로운 key로 만든 새로운 배열 task[]를 
      // 기존 req.body에 대입(대치, 할당)한다. 251020 17:39
    });
    task.updatedAt = new Date();
    /*
    위 예전 구조를 그대로 적용했더니 tasks.http의 response에선
    업데이트가 되는데 몽고DB에선 수정이 안 되었다. 그래서 
    강사님이 가르쳐주신대로 다시 코드 작성 13:15
    작성했었으나 await task.save();가 
    DB 업데이트 안되는 원인인 것 같아서 
    await task.svae();를 포함한 그 마지막 두 줄만 살렸더니
    원하던대로 updatedAt만 바꾼 시점의 시간대로
    DB내용까지 바로 수정이 됨. 그래서 새로 작성했던 코드는
    주석처리. 251021 13:21

    const { body } = req;
    Object.keys(body).forEach((key) => {
      task[key] = body[key];
    }); */
    await task.save();
    res.send(task);
  } else {
    res.status(404).send({ message: '해당 id를 찾을 수 없습니다.' });
  }
});

app.delete('/tasks/:id', async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (task) {
    res.sendStatus(200);
  } else {
    res.status(404).send({ message: 'Cannot find given id.' });
  }
});

app.listen(PORT, (err) => {
  console.log(`Server Started on ${PORT}`);
  console.error(err);
});