export default function ArticleCard ({article}: {article: ArticleDetail}) {
    if(!article){
        article = new ArticleDetail()
        article.title = "Sample Article"
        article.desc = "Sample Content"
    }
    return (<div>
        <div className="title font-bold">
            {article.title}
        </div>
        <div className="content">
            {article.desc}
        </div>
        <div className="date italic">
            {`${article.date.getFullYear()}-${article.date.getMonth()}-${article.date.getDate()}`}
        </div>
    </div>)
}