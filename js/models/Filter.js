class Filter {
    constructor() {
        this.iname = null;
        this.iauthor = null;
        this.start_year = null;
        this.end_year = null;
        this.ccid = null;
        this.parent_iid = null;
        this.iid = null;
        this.btitle = null;
        this.fid = null;
        this.lid = null;
        this.cid = null;
    }

    static itemFilter(iname, iauthor, start_year, end_year, ccid, parent_iid) {
        const filter = new Filter();
        filter.setIname(iname);
        filter.setIauthor(iauthor);
        filter.setStartYear(start_year);
        filter.setEndYear(end_year);
        filter.setCcid(ccid);
        filter.setParentIid(parent_iid);
        return filter;
    }

    static bookFilter(iid, btitle, iauthor, ccid, fid, lid, cid) {
        const filter = new Filter();
        filter.setIid(iid);
        filter.setBtitle(btitle);
        filter.setIauthor(iauthor);
        filter.setCcid(ccid);
        filter.setFid(fid);
        filter.setLid(lid);
        filter.setCid(cid);
        return filter;
    }

    setIid(iid) {
        this.iid = iid;
    }
    setIname(iname) {
        this.iname = iname;
    }
    setIauthor(iauthor) {
        this.iauthor = iauthor;
    }
    setStartYear(start_year) {
        this.start_year = start_year;
    }
    setEndYear(end_year) {
        this.end_year = end_year;
    }
    setCcid(ccid) {
        this.ccid = ccid;
    }
    setParentIid(parent_iid) {
        this.parent_iid = parent_iid;
    }
    setBtitle(btitle) {
        this.btitle = btitle;
    }
    setFid(fid) {
        this.fid = fid;
    }
    setLid(lid) {
        this.lid = lid;
    }
    setCid(cid) {
        this.cid = cid;
    }

    getIid() {
        return this.iid;
    }
    getIname() {
        return this.iname;
    }
    getIauthor() {
        return this.iauthor;
    }
    getStartYear() {
        return this.start_year;
    }
    getEndYear() {
        return this.end_year;
    }
    getCcid() {
        return this.ccid;
    }
    getParentIid() {
        return this.parent_iid;
    }
    getBtitle() {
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

module.exports = Filter;