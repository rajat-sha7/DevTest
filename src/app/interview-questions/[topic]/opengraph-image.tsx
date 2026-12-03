import { ImageResponse } from "next/og";
import { ShareImage } from "@/lib/brand-image";
import { TOPIC_INFO, isTopic, questionsIn } from "@/lib/question-pages";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} topic hub`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Props = { params: Promise<{ topic: string }> };

export default async function TopicOpenGraphImage({ params }: Props) {
  const { topic } = await params;
  if (!isTopic(topic)) {
    return new ImageResponse(<ShareImage title="Crack the frontend interview." />, size);
  }
  const { label } = TOPIC_INFO[topic];
  const count = questionsIn(topic).length;
  return new ImageResponse(
    <ShareImage
      title={`${count} ${label} Interview Questions`}
      topic={label}
      subtitle={`Detailed answers, common mistakes, and practical code examples on ${SITE.name}.`}
    />,
    size
  );
}
