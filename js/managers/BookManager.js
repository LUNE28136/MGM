const book = require('../models/Book');
const filter = require('../models/Filter');
const Manager = require('./Manager');

class BookManager extends Manager{
    static async idToName(iid, bid){
        const sql = `
            SELECT B.BTITLE FROM BOOK B
            WHERE B.IID = ? AND B.BID = ?
        `;
        try{
            const rows = await this.runQuery(sql, [iid, bid]);
            if (!rows || rows.length === 0) return null;
            return rows[0].BTITLE;
        }
        catch(err){
            console.error('Error fetching item name by ID:', err.message);
            return null;
        }
    }

    static async getAll(){
        const sql = 'SELECT * FROM BOOK';
        try{
            const rows = await this.runQuery(sql);
            if(rows.length === 0) return null;
            return book.fromRows(rows);
        }
        catch(err){
            console.error('Error fetching all books:', err.message);
            return null;
        }
    }

    static async getById(iid, bid){
        const sql = 'SELECT * FROM BOOK WHERE BID = ? AND IID = ?';
        try{
            const rows = await this.runQuery(sql, [bid, iid]);
            if (!rows || rows.length === 0) return null;
            return book.fromRow(rows[0]);
        }
        catch(err){
            console.error('Error fetching book by ID:', err.message);
            return null;
        }
    }

    static async getByItem(iid){
        const sql = 'SELECT * FROM BOOK WHERE IID = ?';
        try{
            const rows = await this.runQuery(sql, [iid]);
            if (!rows || rows.length === 0) return [];
            return book.fromRows(rows);
        }
        catch(err){
            console.error('Error fetching books by item ID:', err.message);
            return null;
        }
    }

    static async getByName(btitle){
        const sql = `
            SELECT * FROM BOOK B
            INNER JOIN ITEM I ON B.IID = I.IID
            WHERE BTITLE LIKE ? OR I.INAME LIKE ?
        `;
        try{
            const rows = await this.runQuery(sql, [`%${btitle}%`, `%${btitle}%`]);
            if (!rows || rows.length === 0) return [];
            return book.fromRows(rows);
        }
        catch(err){
            console.error('Error fetching books by name:', err.message);
            return null;
        }
    }

    static async getByAuthor(iauthor){
        const sql = `
            SELECT * FROM BOOK B
            INNER JOIN ITEM I ON B.IID = I.IID
            WHERE I.IAUTHOR LIKE ?
        `;
        try{
            const rows = await this.runQuery(sql, [`%${iauthor}%`]);
            if (!rows || rows.length === 0) return [];
            return book.fromRows(rows);
        }
        catch(err){
            console.error('Error fetching books by author:', err.message);
            return null;
        }
    }

    static async getByFormatId(fid){
        const sql = `
            SELECT * FROM BOOK B
            INNER JOIN FORMAT F1 ON B.FID = F.FID
            WHERE F.FID = ? OR F.PARENT_FID = ?
        `;
        try{
            const rows = await this.runQuery(sql, [fid, fid]);
            if (!rows || rows.length === 0) return [];
            return book.fromRows(rows);
        }
        catch(err){
            console.error('Error fetching books by format ID:', err.message);
            return null;
        }
    }

    static async getByFormatName(fname){
        const sql = `
            SELECT B.* FROM BOOK B
            INNER JOIN FORMAT F ON B.FID = F.FID
            WHERE F.FNAME LIKE ?
            `;
        try{
            const rows = await this.runQuery(sql, [`%${fname}%`]);
            if (!rows || rows.length === 0) return [];
            return book.fromRows(rows);
        }
        catch(err){
            console.error('Error fetching books by format name:', err.message);
            return null;
        }
    }

    static async getByCase(cid){
        const sql = 'SELECT * FROM BOOK WHERE CID = ?';
        try{
            const rows = await this.runQuery(sql, [cid]);
            if (!rows || rows.length === 0) return [];
            return book.fromRows(rows);
        }
        catch(err){
            console.error('Error fetching books by case ID:', err.message);
            return null;
        }
    }

    static async getByCustom(filter){
        let sql = 'SELECT DISTINCT B.* FROM BOOK B';
        let where = ' WHERE 1=1';
        const params = [];

        if(filter.fid!==null){
            sql += ' INNER JOIN FORMAT F ON B.FID = F.FID';
            where += ' AND (F.FID = ? OR F.PARENT_FID = ?)';
            params.push(filter.fid, filter.fid);
        }

        if(filter.btitle!==null || filter.iauthor!==null || filter.ccid!==null){
            sql += ' INNER JOIN ITEM I ON B.IID = I.IID';
            if(filter.btitle!==null){
                where += ' AND (BTITLE LIKE ? OR I.INAME LIKE ?)';
                params.push(`%${filter.btitle}%`, `%${filter.btitle}%`);
            }
            if(filter.iauthor!==null){
                where += ' AND I.IAUTHOR LIKE ?';
                params.push(`%${filter.iauthor}%`);
            }
            if(filter.ccid!==null){
                where += ' AND I.CCID = ?';
                params.push(filter.ccid);
            }
        }

        if(filter.lid!==null){
            where += ' AND B.LID = ?';
            params.push(filter.lid, filter.lid);
        }

        if(filter.cid!==null){
            where += ' AND B.CID = ?';
            params.push(filter.cid);
        }

        sql += where;
        try{
            const rows = await this.runQuery(sql, params);
            if (!rows || rows.length === 0) return [];
            return book.fromRows(rows);
        }
        catch(err){
            console.error('Error fetching books by custom filter:', err.message);
            return null;
        }
    }

    static async insertAuto(book){
        book.bid = await this.countByItem(book.iid) + 1;
        if(!(await this.getById(book.iid, book.bid)===null)){
            console.log('already exists book with ID:', `${book.iid}-${book.bid}`);
            return null;
        }
        try{
            const sql = 'INSERT INTO BOOK (BID, IID, BTITLE, FID, LID, CID) VALUES (?, ?, ?, ?, ?, ?)';
            const result = await this.runQuery(sql, [book.bid, book.iid, book.btitle, book.fid, book.lid, book.cid]);
            console.log('Inserted book with ID:', `${book.iid}-${book.bid}`);
            return result.insertId;
        }
        catch(err){
            console.error('Error inserting book:', err.message);
            return null;
        }
    }

    static async insertManual(book){
        if(!(await this.getById(book.iid, book.bid)===null)){
            console.log('already exists book with ID:', `${book.iid}-${book.bid}`);
            return null;
        }
        try{
            const sql = 'INSERT INTO BOOK (BID, IID, BTITLE, FID, LID, CID) VALUES (?, ?, ?, ?, ?, ?)';
            const result = await this.runQuery(sql, [book.bid, book.iid, book.btitle, book.fid, book.lid, book.cid]);
            console.log('Inserted book with ID:', `${book.iid}-${book.bid}`);
            return result.insertId;
        }
        catch(err){
            console.error('Error inserting book:', err.message);
            return null;
        }
    }

    static async delete(iid, bid){
        try{
            const sql = 'DELETE FROM BOOK WHERE IID = ? AND BID = ?';
            const result = await this.runQuery(sql, [iid, bid]);
            console.log('Deleted book with ID:', `${iid}-${bid}`);
            return result.affectedRows;
        }
        catch(err){
            console.error('Error deleting book:', err.message);
            return null;
        }
    }

    static async deleteByItem(iid){
        try{
            const sql = 'DELETE FROM BOOK WHERE IID = ?';
            const result = await this.runQuery(sql, [iid]);
            console.log('Deleted books with Item ID:', iid);
            return result.affectedRows;
        }
        catch(err){
            console.error('Error deleting books:', err.message);
            return null;
        }
    }

    static async update(book){
        const sql = 'UPDATE BOOK SET BTITLE = ?, FID = ?, LID = ?, CID = ? WHERE IID = ? AND BID = ?';
        try{
            const result = await this.runQuery(sql, [book.btitle, book.fid, book.lid, book.cid, book.iid, book.bid]);
            console.log('Updated book with ID:', `${book.iid}-${book.bid}`);
            return result.affectedRows;
        }
        catch(err){
            console.error('Error updating book:', err.message);
            return null;
        }
    }

    static async updateField(iid, bid, field, value){
        const allowedFields = ['BTITLE', 'FID', 'LID', 'CID'];
        if (!allowedFields.includes(field)) {
            console.log(`Invalid field: ${field}`);
            return null;
        }
        const sql = `UPDATE BOOK SET ${field} = ? WHERE IID = ? AND BID = ?`;
        try{
            const result = await this.runQuery(sql, [value, iid, bid]);
            console.log(`Updated book field ${field} with ID:`, `${iid}-${bid}`);
            return result.affectedRows;
        }
        catch(err){
            console.error(`Error updating book field ${field}:`, err.message);
            return null;
        }
    }

    static async countAll(){
        const sql = 'SELECT COUNT(*) AS COUNT FROM BOOK';
        try{
            const rows = await this.runQuery(sql);
            if (!rows || rows.length === 0) return 0;
            return Number(rows[0].COUNT);
        }
        catch(err){
            console.error('Error counting books:', err.message);
            return null;
        }
    }

    static async countByItem(iid){
        const sql = 'SELECT COUNT(*) AS COUNT FROM BOOK WHERE IID = ?';
        try{
            const rows = await this.runQuery(sql, [iid]);
            return Number(rows[0].COUNT);
        }
        catch(err){
            console.error('Error counting books by item ID:', err.message);
            return null;
        }
    }
}

module.exports = BookManager;