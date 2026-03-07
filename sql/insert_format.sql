USE MGM;
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE FORMAT;

/* 형식 데이터 일괄 삽입 */
INSERT INTO FORMAT (FID, FNAME, PARENT_FID) VALUES
(0, 'unknown', NULL),
-- [10] 소설 계열
(10, '소설', NULL),
(11, '단편 소설집', 10),
(12, '라이트노벨', 10),
(13, '웹소설', 10),
-- [20] 만화 계열
(20, '만화', NULL),
(21, '단편 만화집', 20),
(22, '코믹스', 20),
-- [30] 자료 계열
(30, '자료', NULL),
(31, '작법서', 30),
(32, '설정집', 30),
(33, '잡지', 30),
-- [40] 기타
(40, '기타', NULL),
(41, '룰북', 40),
(42, '앤솔로지', 40),
(43, 'CD', 40),
(44, '보드게임', 40);

SET FOREIGN_KEY_CHECKS = 1;
COMMIT;

SELECT * FROM FORMAT;