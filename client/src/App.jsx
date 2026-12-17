import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import "./App.css";
import DashboardLayout from "./components/DashboardLayout.jsx";
import CreateEventPage from "./pages/CreateEventPage.jsx";
import EditEventPage from "./pages/EditEventPage.jsx";
import EventsListPage from "./pages/EventsListPage.jsx";
import EventDetailPage from "./pages/EventDetailPage.jsx";
import PublicEventPage from "./pages/PublicEventPage.jsx";
import LandingPageBuilderPage from "./pages/LandingPageBuilderPage.jsx";
import FormBuilderPage from "./pages/FormBuilderPage.jsx";
import TicketCategoriesPage from "./pages/TicketCategoriesPage.jsx";
import RegistrationSuccessPage from "./pages/RegistrationSuccessPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/event/:slug" element={<PublicEventPage />} />
        <Route
          path="/registration/:registrationId"
          element={<RegistrationSuccessPage />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardPage />} />

          <Route path="events" element={<EventsListPage />} />
          <Route path="events/new" element={<CreateEventPage />} />
          <Route path="events/:id" element={<EventDetailPage />} />
          <Route path="events/:id/edit" element={<EditEventPage />} />
          <Route path="events/:id/builder" element={<LandingPageBuilderPage />} />
          <Route path="events/:id/form-builder" element={<FormBuilderPage />} />
          <Route path="events/:id/tickets" element={<TicketCategoriesPage />} />

          <Route
            path="settings"
            element={<PlaceholderPage title="Settings" />}
          />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

function PlaceholderPage({ title }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>
      <p className="mt-2 text-sm text-slate-500">Coming in a future phase.</p>
    </div>
  );
}

export default App;
