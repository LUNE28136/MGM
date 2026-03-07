class Genre{
    constructor(gid, gname, parent_gid) {
        this.gid = gid;
        this.gname = gname;
        this.parent_gid = parent_gid;
    }

    static fromRow(row) {
        return new Genre(
            row.GID,
            row.GNAME,
            row.PARENT_GID
        );
    }

    static default(){
        return new Genre(0, 'unknown', null);
    }
}

module.exports = Genre;