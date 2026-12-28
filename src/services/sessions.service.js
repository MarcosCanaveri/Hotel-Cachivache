export class SessionsService {
    constructor() {
        this.users = [];
    }

    register = async (userData) => {
        const { name, email, password } = userData;

        if (!email || !password) {
            const error = new Error("Email y contraseña obligatorios");
            error.status = 400;
            throw error;
        }

        const existingUser = this.users.find(u => u.email === email);
        if (existingUser) {
            const error = new Error("El usuario ya existe");
            error.status = 400;
            throw error;
        }

        const newUser = {
            id: Date.now().toString(),
            name: name || "Usuario",
            email,
            password
        };

        this.users.push(newUser);

        const { password: _, ...userWithoutPassword } = newUser;
        return userWithoutPassword;
    };

    login = async (credentials) => {
        const { email, password } = credentials;

        const user = this.users.find(u => u.email === email && u.password === password);
        if (!user) {
            const error = new Error("Credenciales inválidas");
            error.status = 401;
            throw error;
        }

        const { password: _, ...userWithoutPassword } = user;
        return userWithoutPassword;
    };
}
