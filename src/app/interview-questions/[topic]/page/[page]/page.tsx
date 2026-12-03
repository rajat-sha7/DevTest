import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopicHubView } from "@/components/devqna/TopicHubView";
import { SITE, socialMeta } from "@/lib/site";
import {
  TOPIC_INFO,
  allTopicPageParams,
  isTopic,
  topicPageCount,
  topicPagePath,
  topicPath,
  topicSummary,
} from "@/lib/question-pages";

type Props = { params: Promise<{ topic: string; page: string }> };

export const dynamicParams = false;
export const generateStaticParams = allTopicPageParams;

function parsePage(topic: string, raw: string): number | null {
  if (!isTopic(topic)) return null;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 2 || n > topicPageCount(topic)) return null;
  return n;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic, page: rawPage } = await params;
  const page = parsePage(topic, rawPage);
  if (!page || !isTopic(topic)) return {};
  const { label } = TOPIC_INFO[topic];
  const totalPages = topicPageCount(topic);
  const title = `${label} Interview Questions — Page ${page} of ${totalPages}`;
  const description = topicSummary(topic, page);
  const path = topicPagePath(topic, page);
  return {
    title,
    description,
    alternates: { canonical: path },
    ...socialMeta(`${title} | ${SITE.name}`, description, path, "website", `${topicPath(topic)}/opengraph-image`),
  };
}

export default async function TopicPaginatedPage({ params }: Props) {
  const { topic, page: rawPage } = await params;
  const page = parsePage(topic, rawPage);
  if (!page || !isTopic(topic)) notFound();
  return <TopicHubView topic={topic} page={page} />;
}
