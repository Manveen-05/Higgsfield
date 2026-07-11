export class AuthService {
    async signup(data) {
        console.log('Signing up user:', data.username);
        // Implement database/signup logic here
        return 'hi there';
    }
    async signin(data) {
        console.log('Signing in user:', data.username);
        // Implement database/signin logic here
        return 'signed in successfully';
    }
    async getMe() {
        return {
            id: 'mock-user-id',
            username: 'mock-user',
            email: 'mock@example.com'
        };
    }
}
