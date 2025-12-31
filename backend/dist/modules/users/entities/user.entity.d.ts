export declare enum UserRole {
    ADMIN = "admin",
    USER = "user",
    MODERATOR = "moderator"
}
export declare enum UserStatus {
    ACTIVE = "active",
    INACTIVE = "inactive",
    BANNED = "banned"
}
export declare class User {
    id: string;
    email: string;
    name: string;
    password: string;
    avatar: string;
    role: UserRole;
    status: UserStatus;
    refreshToken: string;
    createdAt: Date;
    updatedAt: Date;
}
