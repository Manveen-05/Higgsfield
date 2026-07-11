import { z } from 'zod';
export declare const createVideoSchema: z.ZodObject<{
    title: z.ZodString;
    prompt: z.ZodString;
    avatarId: z.ZodOptional<z.ZodString>;
    imageUrl: z.ZodOptional<z.ZodString>;
    videoUrl: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    prompt: string;
    title: string;
    avatarId?: string | undefined;
    imageUrl?: string | undefined;
    videoUrl?: string | undefined;
}, {
    prompt: string;
    title: string;
    avatarId?: string | undefined;
    imageUrl?: string | undefined;
    videoUrl?: string | undefined;
}>;
export type CreateVideoType = z.infer<typeof createVideoSchema>;
//# sourceMappingURL=model.d.ts.map