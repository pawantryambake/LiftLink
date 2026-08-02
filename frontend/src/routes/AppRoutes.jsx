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
const SignupPage = lazy(() => import('../pages/public/SignupPage'));
const ForgotPasswordPage = lazy(() => import('../pages/public/ForgotPasswordPage'));
const UnauthorizedPage = lazy(() => import('../pages/public/UnauthorizedPage'));
const NotFoundPage = lazy(() => import('../pages/public/NotFoundPage'));

// User Pages
const UserDashboard = lazy(() => import('../pages/user/Dashboard'));
const UserProfile = lazy(() => import('../pages/user/Profile'));
const UserWorkout = lazy(() => import('../pages/user/Workout'));
const UserCommunity = lazy(() => import('../pages/user/Community'));
const UserChat = lazy(() => import('../pages/user/Chat'));
const UserGym = lazy(() => import('../pages/user/Gym'));
const UserTrainer = lazy(() => import('../pages/user/Trainer'));
const UserSettings = lazy(() => import('../pages/user/Settings'));

// Gym Owner Pages
const OwnerDashboard = lazy(() => import('../pages/owner/Dashboard'));
const OwnerGym = lazy(() => import('../pages/owner/Gym'));
const OwnerMembers = lazy(() => import('../pages/owner/Members'));
const OwnerTrainers = lazy(() => import('../pages/owner/Trainers'));
const OwnerMemberships = lazy(() => import('../pages/owner/Memberships'));
const OwnerAnalytics = lazy(() => import('../pages/owner/Analytics'));
const OwnerSettings = lazy(() => import('../pages/owner/Settings'));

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
        
        {/* PUBLIC PAGES (PublicLayout) */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/gyms" element={<GymsPage />} />
          <Route path="/trainers" element={<TrainersPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />
          
          {/* Admin Login is a public route outside Admin dashboard */}
          <Route path="/admin/login" element={<AdminLogin />} />
        </Route>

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
          {/* Default redirect from /user to /user/dashboard */}
          <Route index element={<Navigate to="/user/dashboard" replace />} />
          <Route path="dashboard" element={<UserDashboard />} />
          <Route path="profile" element={<UserProfile />} />
          <Route path="workout" element={<UserWorkout />} />
          <Route path="community" element={<UserCommunity />} />
          <Route path="chat" element={<UserChat />} />
          <Route path="gym" element={<UserGym />} />
          <Route path="trainer" element={<UserTrainer />} />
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
          <Route path="members" element={<OwnerMembers />} />
          <Route path="trainers" element={<OwnerTrainers />} />
          <Route path="memberships" element={<OwnerMemberships />} />
          <Route path="analytics" element={<OwnerAnalytics />} />
          <Route path="settings" element={<OwnerSettings />} />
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

        {/* CATCH-ALL ROUTE (NotFound) */}
        <Route path="*" element={<NotFoundPage />} />

      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
