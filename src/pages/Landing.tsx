import { GrainyVideoCarousel } from "../components/Video";

const VIDEOS = [
  { url: "https://cdn.higgsfield.ai/card/e74330e3-39d7-470b-817a-483cce45c255.mp4", title: "Video 1" },
  { url: "https://cdn.higgsfield.ai/card/7f5704c9-77bd-416a-8d7f-8f7e8baf6a21.mp4", title: "Video 2" },
  { url: "https://cdn.higgsfield.ai/card/e74330e3-39d7-470b-817a-483cce45c255.mp4", title: "Video 3" },
  { url: "https://cdn.higgsfield.ai/card/7f5704c9-77bd-416a-8d7f-8f7e8baf6a21.mp4", title: "Video 4" },
  { url: "https://cdn.higgsfield.ai/card/e74330e3-39d7-470b-817a-483cce45c255.mp4", title: "Video 5" },
  { url: "https://cdn.higgsfield.ai/card/7f5704c9-77bd-416a-8d7f-8f7e8baf6a21.mp4", title: "Video 6" },
  { url: "https://cdn.higgsfield.ai/card/e74330e3-39d7-470b-817a-483cce45c255.mp4", title: "Video 7" },
  { url: "https://cdn.higgsfield.ai/card/7f5704c9-77bd-416a-8d7f-8f7e8baf6a21.mp4", title: "Video 8" },
];

export function LandingPage() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <GrainyVideoCarousel videos={VIDEOS} height={250} cardWidth={350} />
    </div>
  );
}