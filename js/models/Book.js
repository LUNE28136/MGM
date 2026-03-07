class Book{
    constructor(bid, iid, btitle, fid, lid, cid) {
        this.bid = bid;
        this.iid = iid;
        this.btitle = btitle;
        this.fid = fid;
        this.lid = lid;
        this.cid = cid;
    }

    static fromRow(row) {
        return new Book(
            row.BID,
            row.IID,
            row.BTITLE,
            row.FID,
            row.LID,
            row.CID
        );
    }

    static fromRows(rows) {
        return rows.map(row => this.fromRow(row));
    }

    static default(){
        return new Book(0, 0, null, 0, 1, 0);
    }

    getId() {
        return this.bid;
    }
    getIid() {
        return this.iid;
    }
    getTitle() {
        return this.btitle;
    }
    getFid() {
        return this.fid;
    }
    getLid() {
        return this.lid;
    }
    getCid() {
        return this.cid;
    }
}

module.exports = Book;