class Language{
    constructor(lid, lcode, lname){
        this.lid = lid;
        this.lcode = lcode;
        this.lname = lname;
    }

    static fromRow(row){
        return new Language(
            row.LID,
            row.LCODE,
            row.LNAME
        );
    }

    static default(){
        return new Language(1, 'ko', '한국어');
    }
}

module.exports = Language;