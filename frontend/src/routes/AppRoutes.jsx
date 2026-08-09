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
const OwnerDashboard = lazy(() => import('../pages/gym-owner/GymOwnerDashboard'));
const OwnerGym = lazy(() => import('../pages/gym-owner/MyGym'));
const OwnerMemberships = lazy(() => import('../pages/gym-owner/MembershipPlans'));
const OwnerMembers = lazy(() => import('../pages/gym-owner/MembersManagement'));
const OwnerTrainers = lazy(() => import('../pages/gym-owner/TrainersManagement'));
const OwnerAttendance = lazy(() => import('../pages/gym-owner/AttendanceManagement'));
const OwnerAnalytics = lazy(() => import('../pages/gym-owner/GymAnalytics'));
const OwnerReviews = lazy(() => import('../pages/gym-owner/Reviews'));
const OwnerSettings = lazy(() => import('../pages/gym-owner/GymOwnerSettings'));
const OwnerProfile = lazy(() => import('../pages/gym-owner/GymOwnerProfile'));
const OwnerProducts = lazy(() => import('../pages/gym-owner/Products'));
const GymOwnerLogin = lazy(() => import('../pages/gym-owner/GymOwnerLogin'));

// Admin Pages
const AdminLogin = lazy(() => import('../pages/admin/Login'));
const AdminDashboard = lazy(() => import('../pages/admin/Dashboard'));
const AdminUsers = lazy(() => import('../pages/admin/Users'));
const AdminGymOwners = lazy(() => import('../pages/admin/GymOwners'));
const AdminGyms = lazy(() => import('../pages/admin/Gyms'));
const AdminTrainers = lazy(() => import('../pages/admin/Trainers'));
const AdminReports = lazy(() => import('../pages/admin/Reports'));
const AdminAnalytics = lazy(() => import('../pages/admin/Analytics'));
const AdminProfile = lazy(() => import('../pages/admin/AdminProfile'));
const AdminSettings = lazy(() => import('../pages/admin/Settings'));

export const AppRoutes = () => {
  return (
    <Suspense fallback={<SuspenseLoader />}>
      <Routes>
        
        {/* DEFAULT ROUTE: SIGN IN / LOGIN PAGE */}
        <Route path="/" element={<LoginPage />} />

        {/* PUBLIC PAGES (PublicLayout) */}
        <Route element={<PublicLayout />}>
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
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/choose-experience" element={<ChooseExperience />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/owner/login" element={<GymOwnerLogin />} />
        <Route path="/user/login" element={<UserAuth />} />

        {/* User Onboarding route */}
        <Route path="/user/onboarding" element={<UserOnboarding />} />

        {/* USER ROUTES */}
        <Route
          path="/user"
          element={
            <UserLayout />
          }
        >
          <Route index element={<Navigate to="/user/dashboard" replace />} />
          <Route path="dashboard" element={<UserDashboard />} />
          <Route path="partners" element={<PartnerMatching />} />
          <Route path="partner-profile" element={<PartnerProfile />} />
          <Route path="workouts" element={<WorkoutPlanner />} />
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
              <RoleBasedRoute allowedRoles={['gym-owner']}>
                <GymOwnerLayout />
              </RoleBasedRoute>
            </ProtectedRoute>
          }
        >
          {/* Default redirect from /owner to /owner/dashboard */}
          <Route index element={<Navigate to="/owner/dashboard" replace />} />
          <Route path="dashboard" element={<OwnerDashboard />} />
          <Route path="gym" element={<OwnerGym />} />
          <Route path="memberships" element={<OwnerMemberships />} />
          <Route path="members" element={<OwnerMembers />} />
          <Route path="trainers" element={<OwnerTrainers />} />
          <Route path="attendance" element={<OwnerAttendance />} />
          <Route path="analytics" element={<OwnerAnalytics />} />
          <Route path="reviews" element={<OwnerReviews />} />
          <Route path="settings" element={<OwnerSettings />} />
          <Route path="profile" element={<OwnerProfile />} />
          <Route path="products" element={<OwnerProducts />} />
        </Route>

        {/* GYM OWNER UNPROTECTED PREVIEW ROUTES */}
        <Route
          path="/owner-preview"
          element={<GymOwnerLayout />}
        >
          <Route index element={<Navigate to="/owner-preview/dashboard" replace />} />
          <Route path="dashboard" element={<OwnerDashboard />} />
          <Route path="gym" element={<OwnerGym />} />
          <Route path="memberships" element={<OwnerMemberships />} />
          <Route path="members" element={<OwnerMembers />} />
          <Route path="trainers" element={<OwnerTrainers />} />
          <Route path="attendance" element={<OwnerAttendance />} />
          <Route path="analytics" element={<OwnerAnalytics />} />
          <Route path="reviews" element={<OwnerReviews />} />
          <Route path="settings" element={<OwnerSettings />} />
          <Route path="profile" element={<OwnerProfile />} />
          <Route path="products" element={<OwnerProducts />} />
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

        {/* CATCH-ALL ROUTE (UNKNOWN ROUTES REDIRECT TO LOGIN) */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
