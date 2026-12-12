import type {
    Card,
    Credentials,
    Learn,
    Lesson,
    Message,
    Microlearning,
    Module,
    Session,
    SignupData,
} from '../types/api';
import { apiClient } from './requestMethods';

// sign in a student
export const loginUser = async (user: Credentials) => {
    const { data } = await apiClient.post<Session>('/auth/signin', user);
    return data;
};

// sign up a student
export const signupUser = async (user: SignupData) => {
    const { data } = await apiClient.post<Session>('/auth/signup', user);
    return data;
};

// modules that have lessons, for the student home
export const getModulesHome = async () => {
    const { data } = await apiClient.get<Module[]>('/home/modules');
    return data;
};

// lessons of a module, for the student home
export const getLessonsHome = async (moduleId: string) => {
    const { data } = await apiClient.get<Lesson[]>(`/home/lessons/${moduleId}`);
    return data;
};

// lessons completed by the signed-in user
export const getCompleteLearn = async () => {
    const { data } = await apiClient.get<Learn>('/home/complete/learn');
    return data;
};

// learning capsules of a lesson
export const getAllLearnContent = async (lessonId: string) => {
    const { data } = await apiClient.get<Microlearning[]>(`/home/learn/${lessonId}`);
    return data;
};

// marks a lesson as completed by the signed-in user
export const addCompleteLearn = async (lessonId: string) => {
    const { data } = await apiClient.put<Message>(`/home/complete/lesson/${lessonId}`);
    return data;
};

// knowledge cards of a lesson
export const getAllCards = async (lessonId: string) => {
    const { data } = await apiClient.get<Card[]>(`/home/card/${lessonId}`);
    return data;
};
