class Case{
    constructor(cid, cname, c_row, c_col) {
        this.cid = cid;
        this.cname = cname;
        this.c_row = c_row;
        this.c_col = c_col;
    }

    static fromRow(row) {
        return new Case(
            row.CID,
            row.CNAME,
            row.C_ROW,
            row.C_COL
        );
    }

    static default(){
        return new Case(0, 'unknown', 0, 0);
    }
}

module.exports = Case;