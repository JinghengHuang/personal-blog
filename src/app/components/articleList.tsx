import ArticleCard from "./articleCard"

const ArticleList = ({articleList}:{articleList: ArticleDetail[]}) => {
    const articleCards = articleList.map((article, index) => <ArticleCard key={index} article={article}></ArticleCard>)
    return (<div>
        {articleCards}
    </div>)
}

export default ArticleList