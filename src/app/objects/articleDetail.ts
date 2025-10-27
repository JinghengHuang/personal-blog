class ArticleDetail {
    title: string
    desc: string
    date:Date
    constructor(title:string = "", desc:string = "", date:Date = new Date()) {
        this.title = title;
        this.desc = desc;
        this.date = date;
    }
}

export default ArticleDetail