// Contract of the API v3 (repository api-microlearning-LSEC, src/models and src/services).
// References come as an id, or as the document itself when the endpoint populates them:
// the admin endpoints (/lesson, /micro, /card) populate, the /home endpoints do not.

/** Image or GIF stored in Cloudinary */
export interface Asset {
    url: string;
    public_id: string;
}

interface Timestamps {
    createdAt: string;
    updatedAt: string;
}

export type RoleName = 'student' | 'moderator' | 'admin';

export interface Role {
    _id: string;
    name: RoleName;
}

export interface User extends Timestamps {
    _id: string;
    name: string;
    email: string;
    roles: Role[];
}

/** Response of sign in and sign up; the admin sign in adds `role` */
export interface Session {
    token: string;
    name: string;
    email: string;
    role?: RoleName[];
}

export interface Credentials {
    email: string;
    password: string;
}

export interface SignupData extends Credentials {
    name: string;
}

export interface Module extends Timestamps {
    _id: string;
    number: number;
    name: string;
}

export interface Lesson<M extends string | Module = string> extends Timestamps {
    _id: string;
    name: string;
    module: M;
    icon_url?: Asset;
}

export interface Microlearning<L extends string | Lesson = string> extends Timestamps {
    _id: string;
    title: string;
    lesson: L;
    image_url?: Asset;
    gif_url?: Asset;
}

export interface Card<L extends string | Lesson = string> extends Timestamps {
    _id: string;
    question: string;
    correctAnswer: string;
    wrongAnswer: string;
    lesson: L;
    gif_url?: Asset;
}

/** Lessons and learning capsules completed by a user */
export interface Learn {
    _id: string;
    user: string;
    lesson: string[];
    microlearning: string[];
}

/** /home/learn and /home/card with ?page= (mongoose-paginate-v2) */
export interface Paginated<T> {
    docs: T[];
    totalDocs: number;
    limit: number;
    page: number;
    totalPages: number;
    hasPrevPage: boolean;
    hasNextPage: boolean;
    prevPage: number | null;
    nextPage: number | null;
}

/** Body of every error response */
export interface ApiError {
    error: string;
    code: string;
    details?: unknown;
}

/** Body of the updates and of completing a lesson */
export interface Message {
    message: string;
}

// JSON bodies; the creations with files and the file updates send FormData

export interface ModuleInput {
    number: number;
    name: string;
}

export interface LessonInput {
    name: string;
    module: string;
}

export interface MicrolearningInput {
    title: string;
    lesson: string;
}

export interface CardInput {
    question: string;
    lesson: string;
    correctAnswer: string;
    wrongAnswer: string;
}
