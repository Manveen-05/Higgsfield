import { CreateAvatarType } from './model.js';
export declare class AvatarService {
    createAvatar(data: CreateAvatarType): Promise<{
        images: {
            type: string;
            id: string;
            url: string;
            avatarId: string;
        }[];
    } & {
        id: string;
        name: string;
        userId: string;
    }>;
    getAvatarById(avatarId: string): Promise<({
        images: {
            type: string;
            id: string;
            url: string;
            avatarId: string;
        }[];
    } & {
        id: string;
        name: string;
        userId: string;
    }) | null>;
    getAllAvatars(): Promise<({
        images: {
            type: string;
            id: string;
            url: string;
            avatarId: string;
        }[];
    } & {
        id: string;
        name: string;
        userId: string;
    })[]>;
}
//# sourceMappingURL=service.d.ts.map