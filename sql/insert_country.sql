USE MGM;
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE COUNTRY;

/* 국가 데이터 일괄 삽입 (10단위 ID 체계) */
INSERT INTO COUNTRY (CCID, CCODE, CCNAME) VALUES
(1, 'KR', '대한민국'),
(2, 'JP', '일본'),
(3, 'US', '미국'),
(4, 'GB', '영국'),
(5, 'CN', '중국'),
(6, 'FR', '프랑스'),
(7, 'DE', '독일'),
(9, 'ETC', '기타');

SET FOREIGN_KEY_CHECKS = 1;
COMMIT;

SELECT * FROM COUNTRY;