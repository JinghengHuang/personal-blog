import ArticleDetail from "@/app/objects/articleDetail";

export function getArticle(top: number):Array<ArticleDetail>{
    // TODO: Fake data now, change later
    const articleList = []
    for(let i = 0; i < top; i++){
        articleList.push(new ArticleDetail("Title "+ i, "Desc text sample", new Date()));
    }
    return articleList;
}