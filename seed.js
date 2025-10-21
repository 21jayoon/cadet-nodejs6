import mongoose from 'mongoose';
import data from './seedData.js';
import Task from './task.js';
import { DATABASE_URL } from './constants.js';

// mongoose db와 연결(셋업)
await mongoose.connect(DATABASE_URL);

await Task.deleteMany({});
await Task.insertMany(data, { ordered: true });

// mongoose db와 연결 끊기
await mongoose.connection.close();
/* Seeding : 데이터베이스에 초기 데이터를 넣는 것 
* package.json에 
* "scripts": {
*   "seed": "node seed.js"
* },
* seed 관련 script 추가하고 
* npm run seed로 db에 data add.
* mongodb 들어가면 seedData.js의 데이터 5개가
* 모두 잘 들어간 걸 확인할 수 있다. 251021 10:45
*/
