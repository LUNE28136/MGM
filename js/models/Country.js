class Country{
    constructor(ccid, ccode, ccname){
        this.ccid = ccid;
        this.ccode = ccode;
        this.ccname = ccname;
    }

    static fromRow(row){
        return new Country(
            row.CCID,
            row.CCODE,
            row.CCNAME
        );
    }

    static default(){
        return new Country(1, 'KR', '한국');
    }
}

module.exports = Country;