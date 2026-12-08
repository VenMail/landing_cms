import Head from "next/head";
import DefaultLayout from "../layout/DefaultLayout";
import BlogArticleView from "./BlogArticleView";

export default function ArticlePage(props) {
  return <DefaultLayout><BlogArticleView {...props} Head={Head} /></DefaultLayout>;
}
