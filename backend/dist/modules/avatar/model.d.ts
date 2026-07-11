import { z } from 'zod';
export declare const createAvatarSchema: z.ZodObject<{
    name: z.ZodString;
    images: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    prompt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name: string;
    images?: string[] | undefined;
    prompt?: string | undefined;
}, {
    name: string;
    images?: string[] | undefined;
    prompt?: string | undefined;
}>;
export declare const CreateAvatarSchenma: z.ZodObject<{
    name: z.ZodString;
    images: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    prompt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name: string;
    images?: string[] | undefined;
    prompt?: string | undefined;
}, {
    name: string;
    images?: string[] | undefined;
    prompt?: string | undefined;
}>;
export type CreateAvatarType = z.infer<typeof createAvatarSchema>;
//# sourceMappingURL=model.d.ts.map