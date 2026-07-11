import { SignupType, SigninType } from './model.js';
export declare class AuthService {
    signup(data: SignupType): Promise<string>;
    signin(data: SigninType): Promise<string>;
    getMe(): Promise<{
        id: string;
        username: string;
        email: string;
    }>;
}
//# sourceMappingURL=service.d.ts.map