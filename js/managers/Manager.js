const pool = require('./Pool');

class Manager{
    static async runQuery(sql, params = []) {
        try{
            const  [rows] = await pool.query(sql, params);
            return rows;
        }
        catch(err){
            console.error('쿼리 실행 에러:', err.message);
            throw err;
        }
    }

    static async connectionOn(){
        const connection = await pool.getConnection();
        try{
            await connection.beginTransaction();
            return connection;
        }
        catch(err){
            console.error('트랜잭션 시작 에러:', err.message);
            connection.release();
            throw err;
        }
    }

    static async connectionOff(connection, commit = true){
        try{
            if(commit) await connection.commit();
            else await connection.rollback();
        }
        catch(err){
            console.error('트랜잭션 종료 에러:', err.message);
            throw err;
        }
        finally{
            connection.release();
        }
    }

    static async runTransaction(connection, sql, params = []) {
        try{
            const [rows] = await connection.query(sql, params);
            return rows;
        }
        catch(err){
            console.error('트랜잭션 실행 에러:', err.message);
            throw err;
        }
    }

    static async commit(connection){
        try{
            await connection.commit();
        }
        catch(err){
            console.error('커밋 에러:', err.message);
            throw err;
        }
    }

    static async rollback(connection){
        try{
            await connection.rollback();
        }
        catch(err){
            console.error('롤백 에러:', err.message);
            throw err;
        }
    }
}

module.exports = Manager;