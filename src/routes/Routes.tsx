import { BrowserRouter, Routes, Route, Navigate } from 'react-router';

// view components
import LandingPage from '../pages/LandingPage/LandingPage';
import LoginUser from '../pages/LoginUser/LoginUser';
import Signup from '../pages/SignUp/Signup';
import LoginAdmin from '../pages/LoginAdmin/LoginAdmin';
import DashBoard from '../pages/DashBoard/DashBoard';
import ShowModules from '../pages/ShowModules/ShowModules';
import UpdateModule from '../pages/UpdateModule/UpdateModule';
import AddModule from '../pages/AddModules/AddModule';
import ShowLessons from '../pages/ShowLessons/ShowLessons';
import AddLesson from '../pages/AddLesson/AddLesson';
import UpdateLesson from '../pages/UpdateLesson/UpdateLesson';
import ViewLesson from '../pages/ViewLesson/ViewLesson';
import ShowMicrolearning from '../pages/ShowMicrolearning/ShowMicrolearning';
import AddMicrolearning from '../pages/AddMicrolearning/AddMicrolearning';
import UpdateMicrolearning from '../pages/UpdateMicrolearning/UpdateMicrolearning';
import ViewMicrolearning from '../pages/ViewMicrolearning/ViewMicrolearning';
import ShowCards from '../pages/ShowCards/ShowCards';
import AddCard from '../pages/AddCard/AddCard';
import UpdateCard from '../pages/UpdateCard/UpdateCard';
import ViewKnowledgeCard from '../pages/ViewKnowledgeCard/ViewKnowledgeCard';
import ShowUsers from '../pages/ShowUsers/ShowUsers';
import NotFoundPage from '../pages/NotFoundPage/NotFoundPage';
import Home from '../pages/Home/Home';
import LearningCapsule from '../pages/LearningCapsuleAll/LearningCapsule';

import Progress from '../pages/Progress/Progress';
import Practice from '../pages/PracticeAll/Practice';

import PrivateRouteAdmin from './PrivateRouteAdmin';
import PublicRouteAdmin from './PublicRouteAdmin';
import PublicRouteStudent from './PublicRouteStudent';
import PrivateRouteStudent from './PrivateRouteStudent';

const AppRoutes = () => {
    return (
        // Without transitions a navigation renders together with the state change that caused it.
        // With them, logging out re-renders the private page before the navigation to '/', and its
        // guard redirects to /signin instead.
        <BrowserRouter useTransitions={false}>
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
                            <Signup />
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
        </BrowserRouter>
    );
};

export default AppRoutes;
