USE MGM;
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE LANGUAGE;

/* 언어 데이터 일괄 삽입 (1단위 ID 체계) */
INSERT INTO LANGUAGE (LID, LCODE, LNAME) VALUES
(1, 'ko', '한국어'),
(2, 'ja', '일본어'),
(3, 'en', '영어'),
(4, 'zh', '중국어'),
(5, 'fr', '프랑스어'),
(6, 'de', '독일어'),
(9, 'etc', '기타');

SET FOREIGN_KEY_CHECKS = 1;
COMMIT;

SELECT * FROM LANGUAGE ORDER BY LID ASC;