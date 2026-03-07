const mysql = require('mysql2');

// MySQL 연결 설정
const connection = mysql.createConnection({
  host: 'localhost',   // MySQL 서버의 주소
  user: 'root',        // MySQL 사용자명
  password: 'parkhi1972!', // MySQL 비밀번호
  database: 'MGM'    // 사용할 데이터베이스 이름
});
connection.connect();

// 1. 데이터 조회 쿼리 실행
const sql = 'SELECT * FROM LANGUAGE ORDER BY LID ASC';
connection.query(sql, (err, results) => {
  if (err) {
    console.error('쿼리 실행 에러:', err.message);
    return;
  }

  // 2. 결과 출력
  console.log('--- DB에서 가져온 언어 목록 ---');
  results.forEach((row) => {
    // 테이블 컬럼명(LID, LNAME, LCODE)과 똑같이 써야 해
    console.log(`ID: ${row.LID} | 이름: ${row.LNAME} | 코드: ${row.LCODE}`);
  });

  // 3. 작업 끝났으면 연결 종료
  connection.end();
});