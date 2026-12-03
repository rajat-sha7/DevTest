import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopicHubView } from "@/components/devqna/TopicHubView";
import { SITE, socialMeta } from "@/lib/site";
import { TOPIC_IDS, TOPIC_INFO, isTopic, questionsIn, topicPath, topicSummary } from "@/lib/question-pages";

type Props = { params: Promise<{ topic: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => TOPIC_IDS.map((topic) => ({ topic }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params;
  if (!isTopic(topic)) return {};
  const { label } = TOPIC_INFO[topic];
  const count = questionsIn(topic).length;
  const title = `${count} ${label} Interview Questions and Answers`;
  const description = topicSummary(topic, 1);
  const path = topicPath(topic);
  return {
    title,
    description,
    alternates: { canonical: path },
    ...socialMeta(`${title} | ${SITE.name}`, description, path, "website", `${path}/opengraph-image`),
  };
}

export default async function TopicPage({ params }: Props) {
  const { topic } = await params;
  if (!isTopic(topic)) notFound();
  return <TopicHubView topic={topic} page={1} />;
}
