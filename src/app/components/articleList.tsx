import ArticleDetail from "../objects/articleDetail"
import ArticleCard from "./articleCard"

const ArticleList = ({articleList}:{articleList: ArticleDetail[]}) => {
    const articleCards = articleList.map((article, index) => <ArticleCard className={index === 0 ? "" : "border-t"} key={index} article={article}></ArticleCard>)
    return (<div>
        {articleCards}
    </div>)
}

export default ArticleList