import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Users from "./pages/Users";
import Skills from "./pages/Skills";
import Offers from "./pages/Offers";
import Requests from "./pages/Requests";
import SwapProp from "./pages/SwapProp";
import Matching from "./pages/Matching";
import Analytics from "./pages/Analytics";
import Recomandations from "./pages/Recomandations";
import EditUser from "./pages/EditUser";
import EditSkill from "./pages/EditSkill";
import EditOffer from "./pages/EditOffer";
import EditRequest from "./pages/EditRequest";
import EditSwapProp from "./pages/EditSwapProp";
import CreateUser from "./pages/CreateUser";
import CreateSkill from "./pages/CreateSkill";
import CreateOffer from "./pages/CreateOffer";
import CreateRequest from "./pages/CreateRequest";
import CreateSwapProp from "./pages/CreateSwapProp";

function App() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <div className="p-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />

            <Route path="/users" element={<Users />} />
            <Route path="/users/:id/edit" element={<EditUser />} />
            <Route path="/users/create" element={<CreateUser />} />

            <Route path="/skills" element={<Skills />} />
            <Route path="/skills/:id/edit" element={<EditSkill />} />
            <Route path="/skills/create" element={<CreateSkill />} />

            <Route path="/offers" element={<Offers />} />
            <Route path="/offers/:id/edit" element={<EditOffer />} />
            <Route path="/offers/create" element={<CreateOffer />} />

            <Route path="/requests" element={<Requests />} />
            <Route path="/requests/:id/edit" element={<EditRequest />} />
            <Route path="/requests/create" element={<CreateRequest />} />

            <Route path="/swap-proposals" element={<SwapProp />} />
            <Route path="/swap-proposals/:id/edit" element={<EditSwapProp />} />
            <Route path="/swap-proposals/create" element={<CreateSwapProp />} />

            <Route path="/matching" element={<Matching />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/recommendations" element={<Recomandations />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
