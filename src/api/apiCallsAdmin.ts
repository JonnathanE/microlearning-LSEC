import type {
    Card,
    CardInput,
    Credentials,
    Lesson,
    LessonInput,
    Message,
    Microlearning,
    MicrolearningInput,
    Module,
    ModuleInput,
    Session,
    User,
} from '../types/api';
import { apiClient } from './requestMethods';

// sign in an admin
export const loginAdmin = async (user: Credentials) => {
    const { data } = await apiClient.post<Session>('/auth/signinadmin', user);
    return data;
};

/**
 * MODULES
 */

export const getModules = async () => {
    const { data } = await apiClient.get<Module[]>('/module');
    return data;
};

export const getModuleById = async (moduleId: string) => {
    const { data } = await apiClient.get<Module>(`/module/${moduleId}`);
    return data;
};

export const addModule = async (module: ModuleInput) => {
    const { data } = await apiClient.post<Module>('/module', module);
    return data;
};

export const updateModule = async (moduleId: string, module: ModuleInput) => {
    const { data } = await apiClient.put<Message>(`/module/${moduleId}`, module);
    return data;
};

export const deleteModule = async (moduleId: string) => {
    await apiClient.delete(`/module/${moduleId}`);
};

/**
 * LESSONS: the admin endpoints populate the module
 */

export const getLessons = async () => {
    const { data } = await apiClient.get<Lesson<Module>[]>('/lesson');
    return data;
};

export const getLessonById = async (lessonId: string) => {
    const { data } = await apiClient.get<Lesson<Module>>(`/lesson/${lessonId}`);
    return data;
};

// FormData with name, module and icon
export const addLesson = async (lesson: FormData) => {
    const { data } = await apiClient.post<Lesson>('/lesson', lesson);
    return data;
};

export const updateLesson = async (lessonId: string, lesson: LessonInput) => {
    const { data } = await apiClient.put<Message>(`/lesson/${lessonId}`, lesson);
    return data;
};

// FormData with icon
export const updateLessonIcon = async (lessonId: string, icon: FormData) => {
    const { data } = await apiClient.put<Message>(`/lesson/icon/update/${lessonId}`, icon);
    return data;
};

export const deleteLesson = async (lessonId: string) => {
    await apiClient.delete(`/lesson/${lessonId}`);
};

/**
 * LEARNING CAPSULES (microlearning): the admin endpoints populate the lesson
 */

export const getMicrolearnings = async () => {
    const { data } = await apiClient.get<Microlearning<Lesson>[]>('/micro');
    return data;
};

export const getMicrolearningById = async (microId: string) => {
    const { data } = await apiClient.get<Microlearning<Lesson>>(`/micro/${microId}`);
    return data;
};

// FormData with title, lesson, image and gif
export const addMicrolearning = async (micro: FormData) => {
    const { data } = await apiClient.post<Microlearning>('/micro', micro);
    return data;
};

export const updateMicrolearning = async (microId: string, micro: MicrolearningInput) => {
    const { data } = await apiClient.put<Message>(`/micro/${microId}`, micro);
    return data;
};

// FormData with image
export const updateMicrolearningImage = async (microId: string, image: FormData) => {
    const { data } = await apiClient.put<Message>(`/micro/image/${microId}`, image);
    return data;
};

// FormData with gif
export const updateMicrolearningGif = async (microId: string, gif: FormData) => {
    const { data } = await apiClient.put<Message>(`/micro/gif/${microId}`, gif);
    return data;
};

export const deleteMicrolearning = async (microId: string) => {
    await apiClient.delete(`/micro/${microId}`);
};

/**
 * KNOWLEDGE CARDS: the admin endpoints populate the lesson
 */

export const getCards = async () => {
    const { data } = await apiClient.get<Card<Lesson>[]>('/card');
    return data;
};

export const getCardById = async (cardId: string) => {
    const { data } = await apiClient.get<Card<Lesson>>(`/card/${cardId}`);
    return data;
};

// FormData with question, lesson, correctAnswer, wrongAnswer and gif
export const addCard = async (card: FormData) => {
    const { data } = await apiClient.post<Card>('/card', card);
    return data;
};

export const updateCard = async (cardId: string, card: CardInput) => {
    const { data } = await apiClient.put<Message>(`/card/${cardId}`, card);
    return data;
};

// FormData with gif
export const updateCardGif = async (cardId: string, gif: FormData) => {
    const { data } = await apiClient.put<Message>(`/card/gif/${cardId}`, gif);
    return data;
};

export const deleteCard = async (cardId: string) => {
    await apiClient.delete(`/card/${cardId}`);
};

/**
 * USERS
 */

export const getUsers = async () => {
    const { data } = await apiClient.get<User[]>('/user');
    return data;
};
