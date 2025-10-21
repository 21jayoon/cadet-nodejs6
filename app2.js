import express from 'express';

//app 객체 만들기
const PORT = 3000;
const app = express();

/* code example NO.1
app.get('/', (req, res) => {
  res.send('Hello Express');
});

app.listen(PORT, (err) => {
  console.log(`Server Started on ${PORT}`);
  console.error(err); 
});
*/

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
import tasks from './seedData.js';
app.use(express.json());

app.post('/tasks', (req, res) => {
  const data = req.body;

  const ids = tasks.map((task) => task.id);
  const nextId = Math.max(...ids) + 1;
  const now = new Date();
  const newTask = {
    ...data,
    id: nextId,
    createdAt: now,
    updatedAt: now,
    isComplete: false,
  };
  tasks.push(newTask);

  res.status(201).send(newTask);
});

app.get('/tasks', (req, res) => {
  /** 쿼리 파라미터
   *  - sort: 'oldest'인 경우 오래된 태스크 기준, 나머지 경우 새로운 태스크 기준
   *  - count: 태스크 개수
   */
  const sort = req.query.sort;
  const count = Number(req.query.count);
  // const count = req.query.count 상태에서
  // typeof count 해보면 count가 String type으로 출력되는 걸 알 수 있다.
  // 따라서 Number로 String에서 Number로 형 변환해준다. 251020 15:30
  /* If you want to see sort and count,
  you should put query string in tasks.http file.
  e.g. GET http://localhost:3000/tasks?sort=oldest&count=3
  GET ?sort=oldest&count=5

    console.log('sort: ', sort);
    console.log('count: ', count);
    console.log(typeof count);
  */

  const compareFn =
  //삼항연산자 사용
    sort === 'oldest'
      ? (a, b) => a.createdAt - b.createdAt
      : (a, b) => b.createdAt - a.createdAt;
/* Instead arrow function, use normal function.
sort === 'oldest'
  ? function (a, b) {
      a.createdAt - b.createdAt;
    }
  : function (a, b) {
      b.createdAt - a.createdAt;
    };
 These compareFn with arrow function and the normal function
 has the same feature but different expression.  251020 16:13
 */
  let newTasks = tasks.sort(compareFn);

  if (count) {
    newTasks = newTasks.slice(0, count);
    // query string에 count=x 들어가 있을 경우 
    // newTasks의 0번째부터 x번째 인덱스까지 
    // slice를 해서 반환하는 기능을 하는 if 문 251020 16:47
  }

  res.send(newTasks);
});

app.get('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((task) => task.id === id);
  if (task) {
    res.send(task);
  } else {
    res.status(404).send({ message: 'Cannot find given id.' });
  }
});

// ':id'는 다이나믹 URL이라고 한다.
app.patch('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((task) => task.id === id);

  if (task) {
    //Object.keys(a)는 {}로 둘러싸여있는 형태의 
    // 데이터 a의 각 key를 String으로 바꾼다. 251020 17:37
    Object.keys(req.body).forEach((key) => {
      task[key] = req.body[key];
      //새로운 key로 만든 새로운 배열 task[]를 
      // 기존 req.body에 대입(대치, 할당)한다. 251020 17:39
    });
    task.updatedAt = new Date();
    res.send(task);
  } else {
    res.status(404).send({ message: '해당 id를 찾을 수 없습니다.' });
  }
});

app.delete('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const taskIdx = tasks.findIndex((task) => task.id === id);
  if (taskIdx != -1) {
    const deletedTask = tasks.splice(taskIdx, 1);
    res.send(deletedTask);
  } else {
    res.status(404).send({ message: 'Cannot find given id.' });
  }
});

app.listen(PORT, (err) => {
  console.log(`Server Started on ${PORT}`);
  console.error(err);
});