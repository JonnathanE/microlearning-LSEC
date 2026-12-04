import { apiClient } from './requestMethods';

// sigin user
export const loginUser = async user => {
    const { data } = await apiClient.post('/auth/signin', user);
    return data
}

// signup user
export const signupUser = async user => {
    const { data } = await apiClient.post('/auth/signup', user);
    return data
}

// list modules in user home
export const getModulesHome = async () => {
    const { data } = await apiClient.get('/home/modules');
    return data
}

// list lessons in user home
export const getLessonsHome = async moduleId => {
    const { data } = await apiClient.get(`/home/lessons/${moduleId}`);
    return data
}

// lessons completed by the signed-in user
export const getCompleteLearn = async () => {
    const { data } = await apiClient.get('/home/complete/learn');
    return data
}

// get learn Content
export const getAllLearnContent = async (lessonId) => {
    const { data } = await apiClient.get(`/home/learn/${lessonId}`);
    return data;
}

// add complete learn
export const addCompleteLearn = async lessonId => {
    const { data } = await apiClient.put(`/home/complete/lesson/${lessonId}`);
    return data;
}

// get knoweled card
export const getAllCards = async (lessonId) => {
    const { data } = await apiClient.get(`/home/card/${lessonId}`);
    return data;
}