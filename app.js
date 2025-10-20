import express from 'express';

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
import tasks from './mock.js';
app.use(express.json());

app.post('/tasks', (req, res) => {
  const data = req.body;

  const ids = tasks.map((task) => task.id);
  const nextId = Math.max(...ids) + 1;
  const now = new Date();
  const newTask = {
    ...data,
    id: tasks.length + 1,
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

  const compareFn =
    sort === 'oldest'
      ? (a, b) => a.createdAt - b.createdAt
      : (a, b) => b.createdAt - a.createdAt;

  let newTasks = tasks.sort(compareFn);

  if (count) {
    newTasks = newTasks.slice(0, count);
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

app.patch('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((task) => task.id === id);

  if (task) {
    Object.keys(req.body).forEach((key) => {
      task[key] = req.body[key];
    });
    task.updatedAt = new Date();
    res.send(task);
  } else {
    res.status(404).send({ message: '해당 id를 찾을 수 없습니다.' });
  }
});

app.delete('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((task) => task.id === id);
  if (task) {
    res.send(task);
  } else {
    res.status(404).send({ message: 'Cannot find given id.' });
  }
});

app.listen(PORT, () => {
  console.log('Server Started');
});
