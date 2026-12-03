import { ImageResponse } from "next/og";
import { ShareImage } from "@/lib/brand-image";
import { TOPIC_INFO, findQuestion } from "@/lib/question-pages";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} interview question`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Props = { params: Promise<{ topic: string; slug: string }> };

export default async function QuestionOpenGraphImage({ params }: Props) {
  const { topic, slug } = await params;
  const q = findQuestion(topic, slug);
  if (!q) {
    return new ImageResponse(<ShareImage title="Crack the frontend interview." />, size);
  }
  const label = TOPIC_INFO[q.topic].label;
  return new ImageResponse(
    <ShareImage
      title={q.question}
      topic={label}
      difficulty={q.difficulty}
      subtitle={`${label} interview question & answer with code example on ${SITE.name}.`}
    />,
    size
  );
}
