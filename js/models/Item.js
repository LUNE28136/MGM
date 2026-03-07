class Item {
    constructor(iid, iname, iauthor, iyear, ccid, parent_iid) {
        this.iid = iid;
        this.iname = iname;
        this.iauthor = iauthor;
        this.iyear = iyear;
        this.ccid = ccid;
        this.parent_iid = parent_iid;
    }

    static fromRow(row) {
        return new Item(
            row.IID,
            row.INAME,
            row.IAUTHOR,
            row.IYEAR,
            row.CCID,
            row.PARENT_IID
        );
    }

    static fromRows(rows) {
        return rows.map(row => this.fromRow(row));
    }

    static default(){
        return new Item(0, 'unknown', null, null, 1, null);
    }

    getId() {
        return this.iid;
    }
    getName() {
        return this.iname;
    }
    getAuthor() {
        return this.iauthor;
    }
    getYear() {
        return this.iyear;
    }
    getCountry() {
        return this.ccid;
    }
    getParentId() {
        return this.parent_iid;
    }
}

module.exports = Item;