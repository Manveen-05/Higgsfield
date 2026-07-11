import { CreateVideoType } from './model.js';
export declare class VideoService {
    createVideo(data: CreateVideoType): Promise<{
        id: string;
        title: string;
        videoUrl: string | undefined;
        avatarId: string | undefined;
        createdAt: string;
    }>;
    getVideoById(videoId: string): Promise<{
        id: string;
        title: string;
        videoUrl: string;
        avatarId: string;
        createdAt: string;
    }>;
    getAllVideos(): Promise<{
        id: string;
        title: string;
        videoUrl: string;
        avatarId: string;
        createdAt: string;
    }[]>;
}
//# sourceMappingURL=service.d.ts.map