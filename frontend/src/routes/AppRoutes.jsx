import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import RoleBasedRoute from './RoleBasedRoute';
import Spinner from '../components/common/Spinner';

// Layouts
import PublicLayout from '../components/layout/PublicLayout';
import UserLayout from '../components/layout/UserLayout';
import GymOwnerLayout from '../components/layout/GymOwnerLayout';
import AdminLayout from '../components/layout/AdminLayout';

// Loading Fallback Component
const SuspenseLoader = () => (
  <div className="flex h-64 w-full items-center justify-center bg-lift-bg">
    <Spinner size="md" color="primary" />
  </div>
);

// --- LAZY-LOADED PAGE COMPONENT IMPORTS ---

// Public Pages
const LandingPage = lazy(() => import('../pages/public/LandingPage'));
const FeaturesPage = lazy(() => import('../pages/public/FeaturesPage'));
const GymsPage = lazy(() => import('../pages/public/GymsPage'));
const TrainersPage = lazy(() => import('../pages/public/TrainersPage'));
const CommunityPage = lazy(() => import('../pages/public/CommunityPage'));
const AboutPage = lazy(() => import('../pages/public/AboutPage'));
const ContactPage = lazy(() => import('../pages/public/ContactPage'));
const LoginPage = lazy(() => import('../pages/public/LoginPage'));
const ChooseExperience = lazy(() => import('../pages/public/ChooseExperience'));
const SignupPage = lazy(() => import('../pages/public/SignupPage'));
const ForgotPasswordPage = lazy(() => import('../pages/public/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('../pages/public/ResetPasswordPage'));
const UnauthorizedPage = lazy(() => import('../pages/public/UnauthorizedPage'));
const NotFoundPage = lazy(() => import('../pages/public/NotFoundPage'));

// User Pages
const UserDashboard = lazy(() => import('../pages/user/UserDashboard'));
const UserProfile = lazy(() => import('../pages/user/UserProfile'));
// const UserWorkout = lazy(() => import('../pages/user/Workout'));
// const UserCommunity = lazy(() => import('../pages/user/Community'));
const UserChat = lazy(() => import('../pages/user/Chat'));
// const UserGym = lazy(() => import('../pages/user/Gym'));
// const UserTrainer = lazy(() => import('../pages/user/Trainer'));
const UserSettings = lazy(() => import('../pages/user/UserSettings'));
const UserAuth = lazy(() => import('../pages/user/UserAuth'));
const UserOnboarding = lazy(() => import('../pages/user/UserOnboarding'));
const PartnerMatching = lazy(() => import('../pages/user/PartnerMatching'));
const PartnerProfile = lazy(() => import('../pages/user/PartnerProfile'));
const WorkoutPlanner = lazy(() => import('../pages/user/WorkoutPlanner'));
const WorkoutHistory = lazy(() => import('../pages/user/WorkoutHistory'));
const ProgressTracker = lazy(() => import('../pages/user/ProgressTracker'));
const FindGyms = lazy(() => import('../pages/user/FindGyms'));
const GymDetails = lazy(() => import('../pages/user/GymDetails'));
const FindTrainers = lazy(() => import('../pages/user/FindTrainers'));
const CommunityFeed = lazy(() => import('../pages/user/CommunityFeed'));
const Challenges = lazy(() => import('../pages/user/Challenges'));
const UserNotifications = lazy(() => import('../pages/user/Notifications'));

// Gym Owner Pages
import OwnerDashboard from '../pages/gym-owner/GymOwnerDashboard';
import OwnerGym from '../pages/gym-owner/MyGym';
import OwnerMemberships from '../pages/gym-owner/MembershipPlans';
import OwnerMembers from '../pages/gym-owner/MembersManagement';
import OwnerTrainers from '../pages/gym-owner/TrainersManagement';
import OwnerAttendance from '../pages/gym-owner/AttendanceManagement';
import OwnerAnalytics from '../pages/gym-owner/GymAnalytics';
import OwnerReviews from '../pages/gym-owner/Reviews';
import OwnerSettings from '../pages/gym-owner/GymOwnerSettings';
import OwnerProfile from '../pages/gym-owner/GymOwnerProfile';
import OwnerProducts from '../pages/gym-owner/Products';
import GymOwnerLogin from '../pages/gym-owner/GymOwnerLogin';
import GymOwnerRegister from '../pages/gym-owner/GymOwnerRegister';

// Admin Pages
import AdminLogin from '../pages/admin/Login';
import AdminDashboard from '../pages/admin/Dashboard';
import AdminUsers from '../pages/admin/Users';
import AdminGymOwners from '../pages/admin/GymOwners';
import AdminGyms from '../pages/admin/Gyms';
import AdminTrainers from '../pages/admin/Trainers';
import AdminReports from '../pages/admin/Reports';
import AdminAnalytics from '../pages/admin/Analytics';
import AdminProfile from '../pages/admin/AdminProfile';
import AdminSettings from '../pages/admin/Settings';

export const AppRoutes = () => {
  return (
    <Suspense fallback={<SuspenseLoader />}>
      <Routes>
        
        {/* PUBLIC PAGES (PublicLayout) */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/landing" element={<LandingPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/gyms" element={<GymsPage />} />
          <Route path="/trainers" element={<TrainersPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />
        </Route>

        {/* AUTHENTICATION GATEWAYS (NO NAVBAR / NO FOOTER) */}
        <Route path="/login" element={<Navigate to="/choose-experience" replace />} />
        <Route path="/signup" element={<Navigate to="/choose-experience" replace />} />
        <Route path="/choose-experience" element={<ChooseExperience />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/owner/login" element={<GymOwnerLogin />} />
        <Route path="/owner/register" element={<GymOwnerRegister />} />
        <Route path="/user/login" element={<UserAuth />} />

        {/* User Onboarding route */}
        <Route path="/user/onboarding" element={<UserOnboarding />} />

        {/* USER ROUTES (ProtectedRoute + RoleBasedRoute) */}
        <Route
          path="/user"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['user']}>
                <UserLayout />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/user/dashboard" replace />} />
          <Route path="dashboard" element={<UserDashboard />} />
          <Route path="partners" element={<PartnerMatching />} />
          <Route path="partner-profile" element={<PartnerProfile />} />
          <Route path="workouts" element={<WorkoutPlanner />} />
          <Route path="workout" element={<WorkoutPlanner />} />
          <Route path="workout-log" element={<WorkoutPlanner />} />
          <Route path="workout-logger" element={<WorkoutPlanner />} />
          <Route path="logger" element={<WorkoutPlanner />} />
          <Route path="history" element={<WorkoutHistory />} />
          <Route path="progress" element={<ProgressTracker />} />
          <Route path="gyms" element={<FindGyms />} />
          <Route path="gym-details" element={<GymDetails />} />
          <Route path="trainers" element={<FindTrainers />} />
          <Route path="community" element={<CommunityFeed />} />
          <Route path="challenges" element={<Challenges />} />
          <Route path="chat" element={<UserChat />} />
          <Route path="notifications" element={<UserNotifications />} />
          <Route path="profile" element={<UserProfile />} />
          <Route path="settings" element={<UserSettings />} />
        </Route>

        {/* GYM OWNER ROUTES (ProtectedRoute + RoleBasedRoute) */}
        <Route
          path="/owner"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['gymOwner', 'gym-owner']}>
                <GymOwnerLayout />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/owner/dashboard" replace />} />
          <Route path="dashboard" element={<OwnerDashboard />} />
          <Route path="gym" element={<OwnerGym />} />
          <Route path="my-gym" element={<OwnerGym />} />
          <Route path="mygym" element={<OwnerGym />} />
          <Route path="memberships" element={<OwnerMemberships />} />
          <Route path="membership-plans" element={<OwnerMemberships />} />
          <Route path="members" element={<OwnerMembers />} />
          <Route path="trainers" element={<OwnerTrainers />} />
          <Route path="attendance" element={<OwnerAttendance />} />
          <Route path="analytics" element={<OwnerAnalytics />} />
          <Route path="reviews" element={<OwnerReviews />} />
          <Route path="feedback" element={<OwnerReviews />} />
          <Route path="settings" element={<OwnerSettings />} />
          <Route path="profile" element={<OwnerProfile />} />
          <Route path="account" element={<OwnerProfile />} />
          <Route path="products" element={<OwnerProducts />} />
          <Route path="shop" element={<OwnerProducts />} />
          <Route path="inventory" element={<OwnerProducts />} />
        </Route>

        {/* GYM OWNER UNPROTECTED PREVIEW ROUTES */}
        <Route
          path="/owner-preview"
          element={<GymOwnerLayout />}
        >
          <Route index element={<Navigate to="/owner-preview/dashboard" replace />} />
          <Route path="dashboard" element={<OwnerDashboard />} />
          <Route path="gym" element={<OwnerGym />} />
          <Route path="my-gym" element={<OwnerGym />} />
          <Route path="mygym" element={<OwnerGym />} />
          <Route path="memberships" element={<OwnerMemberships />} />
          <Route path="membership-plans" element={<OwnerMemberships />} />
          <Route path="members" element={<OwnerMembers />} />
          <Route path="trainers" element={<OwnerTrainers />} />
          <Route path="attendance" element={<OwnerAttendance />} />
          <Route path="analytics" element={<OwnerAnalytics />} />
          <Route path="reviews" element={<OwnerReviews />} />
          <Route path="feedback" element={<OwnerReviews />} />
          <Route path="settings" element={<OwnerSettings />} />
          <Route path="profile" element={<OwnerProfile />} />
          <Route path="account" element={<OwnerProfile />} />
          <Route path="products" element={<OwnerProducts />} />
          <Route path="shop" element={<OwnerProducts />} />
          <Route path="inventory" element={<OwnerProducts />} />
        </Route>

        {/* ADMIN ROUTES (ProtectedRoute + RoleBasedRoute) */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <RoleBasedRoute allowedRoles={['admin']}>
                <AdminLayout />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        >
          {/* Default redirect from /admin to /admin/dashboard */}
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="gym-owners" element={<AdminGymOwners />} />
          <Route path="gyms" element={<AdminGyms />} />
          <Route path="trainers" element={<AdminTrainers />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          <Route path="profile" element={<AdminProfile />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* ADMIN UNPROTECTED PREVIEW ROUTES */}
        <Route
          path="/admin-preview"
          element={<AdminLayout />}
        >
          <Route index element={<Navigate to="/admin-preview/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="gym-owners" element={<AdminGymOwners />} />
          <Route path="gyms" element={<AdminGyms />} />
          <Route path="trainers" element={<AdminTrainers />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          <Route path="profile" element={<AdminProfile />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* CATCH-ALL ROUTE */}
        <Route path="*" element={<NotFoundPage />} />

      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
