/**
 * Generates a video using Veo (veo-2.0-generate-001).
 * If imageUrl is provided, the image is sent as a reference for image-to-video generation.
 * Otherwise, pure text-to-video is used.
 *
 * @param prompt   Text prompt describing the video
 * @param imageUrl Optional URL of a reference image (e.g. avatar generatedImagePath)
 * @param videoId  Used to name the saved video file
 * @returns        Local path to the saved .mp4 file, or null on failure
 */
export declare function generateVideo(prompt: string, videoId: string, imageUrl?: string): Promise<string | null>;
//# sourceMappingURL=generate.d.ts.map