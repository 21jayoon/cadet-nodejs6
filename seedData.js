//mongodb 연결 시 id 자동연결(auto_increment)되니까
//id 관련 부분 전부 삭제하기 251021 10:25
//createdAt & updatedAt의 new Date()도 삭제하고 문자열로 바꿔주기 10:27
const data = [
  {
    title: '30분 운동',
    isComplete: false,
    createdAt: '2023-03-23T06:34:07.617Z',
    updatedAt: '2023-03-23T06:34:07.617Z',
  },
  {
    title: '리액트 공부',
    description: 'Tic Tac Toe 게임 완성하기',
    isComplete: true,
    createdAt: '2023-03-23T06:34:08.617Z',
    updatedAt: '2023-03-23T06:34:08.617Z',
  },
  {
    title: '집 청소',
    isComplete: true,
    createdAt: '2023-03-23T06:34:09.617Z',
    updatedAt: '2023-03-23T06:34:09.617Z',
  },
  {
    title: '독서',
    description: '30 페이지',
    isComplete: false,
    createdAt: '2023-03-23T06:34:10.617Z',
    updatedAt: '2023-03-23T06:34:10.617Z',
  },
  {
    title: '파이썬 공부',
    description: '프로그래밍 시작하기 in Python 토픽 끝내기',
    isComplete: false,
    createdAt: '2023-03-23T06:34:11.617Z',
    updatedAt: '2023-03-23T06:34:11.617Z',
  },
];

export default data;
