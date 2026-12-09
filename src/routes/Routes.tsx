import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import Backdrops from '../components/Backdrops/BackdropTW';
import LandingPage from '../pages/LandingPage/LandingPage';
import PrivateRouteAdmin from './PrivateRouteAdmin';
import PrivateRouteStudent from './PrivateRouteStudent';
import PublicRouteAdmin from './PublicRouteAdmin';
import PublicRouteStudent from './PublicRouteStudent';

// The landing page is the entry point; every other page is loaded when its route is visited
const AddCard = lazy(() => import('../pages/AddCard/AddCard'));
const AddLesson = lazy(() => import('../pages/AddLesson/AddLesson'));
const AddMicrolearning = lazy(() => import('../pages/AddMicrolearning/AddMicrolearning'));
const AddModule = lazy(() => import('../pages/AddModule/AddModule'));
const DashBoard = lazy(() => import('../pages/DashBoard/DashBoard'));
const Home = lazy(() => import('../pages/Home/Home'));
const LearningCapsule = lazy(() => import('../pages/LearningCapsule/LearningCapsule'));
const LoginAdmin = lazy(() => import('../pages/LoginAdmin/LoginAdmin'));
const LoginUser = lazy(() => import('../pages/LoginUser/LoginUser'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage/NotFoundPage'));
const Practice = lazy(() => import('../pages/Practice/Practice'));
const Progress = lazy(() => import('../pages/Progress/Progress'));
const ShowCards = lazy(() => import('../pages/ShowCards/ShowCards'));
const ShowLessons = lazy(() => import('../pages/ShowLessons/ShowLessons'));
const ShowMicrolearning = lazy(() => import('../pages/ShowMicrolearning/ShowMicrolearning'));
const ShowModules = lazy(() => import('../pages/ShowModules/ShowModules'));
const ShowUsers = lazy(() => import('../pages/ShowUsers/ShowUsers'));
const SignUp = lazy(() => import('../pages/SignUp/SignUp'));
const UpdateCard = lazy(() => import('../pages/UpdateCard/UpdateCard'));
const UpdateLesson = lazy(() => import('../pages/UpdateLesson/UpdateLesson'));
const UpdateMicrolearning = lazy(() => import('../pages/UpdateMicrolearning/UpdateMicrolearning'));
const UpdateModule = lazy(() => import('../pages/UpdateModule/UpdateModule'));
const ViewKnowledgeCard = lazy(() => import('../pages/ViewKnowledgeCard/ViewKnowledgeCard'));
const ViewLesson = lazy(() => import('../pages/ViewLesson/ViewLesson'));
const ViewMicrolearning = lazy(() => import('../pages/ViewMicrolearning/ViewMicrolearning'));

const AppRoutes = () => {
    return (
        // Without transitions a navigation renders together with the state change that caused it.
        // With them, logging out re-renders the private page before the navigation to '/', and its
        // guard redirects to /signin instead.
        <BrowserRouter useTransitions={false}>
            <Suspense fallback={<Backdrops />}>
                <Routes>
                    <Route path='/' element={<LandingPage />} />
                    <Route
                        path='/signin'
                        element={
                            <PublicRouteStudent>
                                <LoginUser />
                            </PublicRouteStudent>
                        }
                    />
                    <Route
                        path='/signup'
                        element={
                            <PublicRouteStudent>
                                <SignUp />
                            </PublicRouteStudent>
                        }
                    />
                    <Route
                        path='/learn'
                        element={
                            <PrivateRouteStudent>
                                <Home />
                            </PrivateRouteStudent>
                        }
                    />
                    <Route
                        path='/learn/practice/:lessonId'
                        element={
                            <PrivateRouteStudent>
                                <Practice />
                            </PrivateRouteStudent>
                        }
                    />
                    <Route
                        path='/learn/progress'
                        element={
                            <PrivateRouteStudent>
                                <Progress />
                            </PrivateRouteStudent>
                        }
                    />
                    <Route
                        path='/learn/:lessonId'
                        element={
                            <PrivateRouteStudent>
                                <LearningCapsule />
                            </PrivateRouteStudent>
                        }
                    />

                    <Route
                        path='/admin/signin'
                        element={
                            <PublicRouteAdmin>
                                <LoginAdmin />
                            </PublicRouteAdmin>
                        }
                    />
                    <Route
                        path='/admin/dashboard'
                        element={
                            <PrivateRouteAdmin>
                                <DashBoard />
                            </PrivateRouteAdmin>
                        }
                    />

                    <Route
                        path='/admin/showmodules'
                        element={
                            <PrivateRouteAdmin>
                                <ShowModules />
                            </PrivateRouteAdmin>
                        }
                    />
                    <Route
                        path='/admin/module/create'
                        element={
                            <PrivateRouteAdmin>
                                <AddModule />
                            </PrivateRouteAdmin>
                        }
                    />
                    <Route
                        path='/admin/module/update/:moduleId'
                        element={
                            <PrivateRouteAdmin>
                                <UpdateModule />
                            </PrivateRouteAdmin>
                        }
                    />

                    <Route
                        path='/admin/showlessons'
                        element={
                            <PrivateRouteAdmin>
                                <ShowLessons />
                            </PrivateRouteAdmin>
                        }
                    />
                    <Route
                        path='/admin/lesson/create'
                        element={
                            <PrivateRouteAdmin>
                                <AddLesson />
                            </PrivateRouteAdmin>
                        }
                    />
                    <Route
                        path='/admin/lesson/update/:lessonId'
                        element={
                            <PrivateRouteAdmin>
                                <UpdateLesson />
                            </PrivateRouteAdmin>
                        }
                    />
                    <Route
                        path='/admin/lesson/:lessonId'
                        element={
                            <PrivateRouteAdmin>
                                <ViewLesson />
                            </PrivateRouteAdmin>
                        }
                    />

                    <Route
                        path='/admin/showmicrolearnings'
                        element={
                            <PrivateRouteAdmin>
                                <ShowMicrolearning />
                            </PrivateRouteAdmin>
                        }
                    />
                    <Route
                        path='/admin/micro/create'
                        element={
                            <PrivateRouteAdmin>
                                <AddMicrolearning />
                            </PrivateRouteAdmin>
                        }
                    />
                    <Route
                        path='/admin/micro/update/:microId'
                        element={
                            <PrivateRouteAdmin>
                                <UpdateMicrolearning />
                            </PrivateRouteAdmin>
                        }
                    />
                    <Route
                        path='/admin/micro/:microId'
                        element={
                            <PrivateRouteAdmin>
                                <ViewMicrolearning />
                            </PrivateRouteAdmin>
                        }
                    />

                    <Route
                        path='/admin/showcards'
                        element={
                            <PrivateRouteAdmin>
                                <ShowCards />
                            </PrivateRouteAdmin>
                        }
                    />
                    <Route
                        path='/admin/card/create'
                        element={
                            <PrivateRouteAdmin>
                                <AddCard />
                            </PrivateRouteAdmin>
                        }
                    />
                    <Route
                        path='/admin/card/update/:cardId'
                        element={
                            <PrivateRouteAdmin>
                                <UpdateCard />
                            </PrivateRouteAdmin>
                        }
                    />
                    <Route
                        path='/admin/card/:cardId'
                        element={
                            <PrivateRouteAdmin>
                                <ViewKnowledgeCard />
                            </PrivateRouteAdmin>
                        }
                    />

                    <Route
                        path='/admin/showusers'
                        element={
                            <PrivateRouteAdmin>
                                <ShowUsers />
                            </PrivateRouteAdmin>
                        }
                    />

                    <Route path='/404' element={<NotFoundPage />} />
                    <Route path='*' element={<Navigate to='/404' replace />} />
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
};

export default AppRoutes;
