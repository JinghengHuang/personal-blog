"use client"
import ArticleList from "@/app/components/articleList"
import { useState, useEffect } from "react";
import { getArticle } from "../api/article";
import ArticleDetail from "../objects/articleDetail";

export default function MainContent() {
    const [articleList, setArticleList] = useState(new Array<ArticleDetail>());
    useEffect(() => {
        setArticleList(getArticle(20));
    }, [])
    return (
        <div className="max-w-[100vw] lg:max-w-[70vw] lg:border-r border-r-cyan-600">
            <ArticleList articleList={articleList}></ArticleList>
        </div>
    );
}
