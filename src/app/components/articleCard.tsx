import ArticleDetail from "@/app/objects/articleDetail";


export default function ArticleCard ({article, className}: {article: ArticleDetail, className:string}) {
    if(!article){
        article = new ArticleDetail()
        article.title = "Sample Article"
        article.desc = "Sample Content"
    }
    return (<div className={className + " border-t-cyan-600 border-b-cyan-600 pt-5 pb-5 pl-5"}>
        <div className="title font-bold">
            {article.title}
        </div>
        <div className="content">
            {article.desc}
        </div>
        <div className="date italic">
            {`${article.date.getFullYear()}-${article.date.getMonth() + 1}-${article.date.getDate()}`}
        </div>
    </div>)
}