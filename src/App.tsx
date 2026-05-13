import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { Home } from "./pages/Home";
import { LessonView } from "./pages/LessonView";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="lesson/:lessonId" element={<LessonView />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
