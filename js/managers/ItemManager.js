const item = require('../models/Item');
const filter = require('../models/Filter');
const Manager = require('./Manager');

class ItemManager extends Manager{
    static async idToName(iid){
        const sql = 'SELECT INAME FROM ITEM WHERE IID = ?';
        try{
            const rows = await this.runQuery(sql, [iid]);
            if (!rows || rows.length === 0) return null;
            return rows[0].INAME;
        }
        catch(err){
            console.error('Error fetching item name by ID:', err.message);
            return null;
        }
    }

    static async getAll(){
        const sql = 'SELECT * FROM ITEM';
        try{
            const rows = await this.runQuery(sql);
            if(rows.length === 0) return null;
            return item.fromRows(rows);
        }
        catch(err){
            console.error('Error fetching all items:', err.message);
            return null;
        }
    }

    static async getById(iid){
        const sql = 'SELECT * FROM ITEM WHERE IID = ?';
        try{
            const rows = await this.runQuery(sql, [iid]);
            if (!rows || rows.length === 0) return null;
            return item.fromRow(rows[0]);
        }
        catch(err){
            console.error('Error fetching item by ID:', err.message);
            return null;
        }
    }

    static async getByName(iname){
        const sql = 'SELECT * FROM ITEM WHERE INAME LIKE ?';
        try{
            const rows = await this.runQuery(sql, [`%${iname}%`]);
            if (!rows || rows.length === 0) return [];
            return item.fromRows(rows);
        }
        catch(err){
            console.error('Error fetching items by name:', err.message);
            return null;
        }
    }

    static async getByAuthor(iauthor){
        const sql = 'SELECT * FROM ITEM WHERE IAUTHOR LIKE ?';
        try{
            const rows = await this.runQuery(sql, [`%${iauthor}%`]);
            if (!rows || rows.length === 0) return [];
            return item.fromRows(rows);
        }
        catch(err){
            console.error('Error fetching items by author:', err.message);
            return null;
        }
    }

    static async getByYear(iyear){
        const sql = 'SELECT * FROM ITEM WHERE IYEAR = ?';
        try{
            const rows = await this.runQuery(sql, [iyear]);
            if (!rows || rows.length === 0) return [];
            return item.fromRows(rows);
        }
        catch(err){
            console.error('Error fetching items by year:', err.message);
            return null;
        }
    }

    static async getByPeriod(start_year, end_year){
        const sql = 'SELECT * FROM ITEM WHERE IYEAR BETWEEN ? AND ?';
        try{
            const rows = await this.runQuery(sql, [start_year, end_year]);
            if (!rows || rows.length === 0) return [];
            return item.fromRows(rows);
        }
        catch(err){
            console.error('Error fetching items by period:', err.message);
            return null;
        }
    }

    static async getByParentId(parent_iid){
        const sql = 'SELECT * FROM ITEM WHERE PARENT_IID = ?';
        try{
            const rows = await this.runQuery(sql, [parent_iid]);
            if (!rows || rows.length === 0) return [];
            return item.fromRows(rows);
        }
        catch(err){
            console.error('Error fetching items by parent ID:', err.message);
            return null;
        }
    }

    static async getByParentName(parent_iname){
        const sql = `
            SELECT I.* FROM ITEM I
            INNER JOIN ITEM P ON I.PARENT_IID = P.IID
            WHERE P.INAME LIKE ?
            `;
        try{
            const rows = await this.runQuery(sql, [`%${parent_iname}%`]);
            if (!rows || rows.length === 0) return [];
            return item.fromRows(rows);
        }
        catch(err){
            console.error('Error fetching items by parent name:', err.message);
            return null;
        }
    }
    
    static async getByGenreId(gid){
        const sql = `
            SELECT I.* FROM ITEM I
            INNER JOIN GENRE_MAP M ON I.IID = M.IID
            INNER JOIN GENRE G ON M.GID = G.GID
            WHERE M.GID = ? OR G.PARENT_GID = ?
            `;
        try{
            const rows = await this.runQuery(sql, [gid, gid]);
            if (!rows || rows.length === 0) return [];
            return item.fromRows(rows);
        }
        catch(err){
            console.error('Error fetching items by genre ID:', err.message);
            return null;
        }
    }

    static async getByGenreName(gname){
        const sql = `
            SELECT I.* FROM ITEM I
            INNER JOIN GENRE_MAP M ON I.IID = M.IID
            INNER JOIN GENRE G ON M.GID = G.GID
            WHERE G.GNAME LIKE ?
            `;
        try{
            const rows = await this.runQuery(sql, [`%${gname}%`]);
            if (!rows || rows.length === 0) return [];
            return item.fromRows(rows);
        }
        catch(err){
            console.error('Error fetching items by genre name:', err.message);
            return null;
        }
    }

    static async getByCustom(filter){
        let sql = 'SELECT DISTINCT I.* FROM ITEM I';
        const params = [];

        if(!(filter.gid===null)){
            sql += ' INNER JOIN GENRE_MAP M ON I.IID = M.IID';
            sql += ' INNER JOIN GENRE G ON M.GID = G.GID';
            sql += ' WHERE M.GID = ? OR G.PARENT_GID = ?';
            params.push(filter.gid, filter.gid);
        } else {
            sql += ' WHERE 1=1';
        }

        if (filter.iname!==null) {
            sql += ' AND INAME LIKE ?';
            params.push(`%${filter.iname}%`);
        }
        if (filter.iauthor!==null) {
            sql += ' AND IAUTHOR LIKE ?';
            params.push(`%${filter.iauthor}%`);
        }
        if (filter.ccid!==null) {
            sql += ' AND CCID = ?';
            params.push(filter.ccid);
        }

        if (filter.start_year !== null && filter.end_year !== null) {
            sql += ' AND IYEAR BETWEEN ? AND ?';
            params.push(filter.start_year, filter.end_year);
        } else if (filter.start_year !== null && filter.end_year === null) {
            sql += ' AND IYEAR BETWEEN ? AND YEAR(CURDATE())';
            params.push(filter.start_year);
        } else if (filter.start_year === null && filter.end_year !== null) {
            sql += ' AND IYEAR BETWEEN 0 AND ?';
            params.push(filter.end_year);
        }

        try{
            const rows = await this.runQuery(sql, params);
            if (!rows || rows.length === 0) return [];
            return item.fromRows(rows);
        }
        catch(err){
            console.error('Error fetching items by custom filter:', err.message);
            return null;
        }
    }

    static async insert(item){
        try{
            const sql = 'INSERT INTO ITEM (INAME, IAUTHOR, IYEAR, CCID, PARENT_IID) VALUES (?, ?, ?, ?, ?)';
            const result = await this.runQuery(sql, [item.iname, item.iauthor, item.iyear, item.ccid, item.parent_iid]);
            console.log('Inserted item with ID:', item.iid);
            return result.insertId;
        }
        catch(err){
            console.error('Error inserting item:', err.message);
            return null;
        }
    }

    static async delete(iid){
        const sql = 'DELETE FROM ITEM WHERE IID = ?';
        try {
            const result = await super.runQuery(sql, [iid]);
            console.log('Deleted item with ID:', iid);
            return result.affectedRows;
        } catch(err){
            console.error('Error deleting item:', err.message);
            return null;
        }
    }

    static async update(item){
        const sql = 'UPDATE ITEM SET INAME = ?, IAUTHOR = ?, IYEAR = ?, CCID = ?, PARENT_IID = ? WHERE IID = ?';
        try {
            const result = await super.runQuery(
                sql, [item.iname, item.iauthor, item.iyear, item.ccid, item.parent_iid, item.iid]
            );
            console.log('Updated item with ID:', item.iid);
            return result.affectedRows;
        } catch(err){
            console.error('Error updating item:', err.message);
            return null;
        }
    }

    static async updateField(iid, field, value){
        const allowedFields = ['INAME', 'IAUTHOR', 'IYEAR', 'CCID', 'PARENT_IID'];
        if (!allowedFields.includes(field)) {
            console.log(`Invalid field: ${field}`);
            return null;
        }

        const sql = `UPDATE ITEM SET ${field} = ? WHERE IID = ?`;
        try {
            const result = await super.runQuery(sql, [value, iid]);
            console.log(`Updated item field ${field} with ID:`, iid);
            return result.affectedRows;
        } catch(err){
            console.error(`Error updating item field ${field}:`, err.message);
            return null;
        }
    }

    static async countAll(){
        const sql = 'SELECT COUNT(*) AS COUNT FROM ITEM';
        try {
            const rows = await this.runQuery(sql);
            if (!rows || rows.length === 0) return 0;
            return Number(rows[0].COUNT);
        } catch(err){
            console.error('Error counting items:', err.message);
            return null;
        }
    }
}

module.exports = ItemManager;