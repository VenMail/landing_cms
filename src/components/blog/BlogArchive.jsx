import Head from "next/head";
import DefaultLayout from "../layout/DefaultLayout";
import BlogArchiveView from "./BlogArchiveView";

export default function BlogArchive(props) {
  return <DefaultLayout><BlogArchiveView {...props} Head={Head} /></DefaultLayout>;
}
