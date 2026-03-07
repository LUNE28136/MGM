const { defaultSeries } = require("./item");

class Format{
    constructor(fid, fname, parent_fid) {
        this.fid = fid;
        this.fname = fname;
        this.parent_fid = parent_fid;
    }

    static fromRow(row) {
        return new Format(
            row.FID,
            row.FNAME,
            row.PARENT_FID
        );
    }

    static defaultSeries(){
        return new Format(0, '시리즈', null);
    }

    static defaultBook(){
        return new Format(40, '기타', null);
    }
}

module.exports = Format;