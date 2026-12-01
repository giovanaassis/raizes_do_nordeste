import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./src/pages/Home/index";
import Units from "./src/pages/Units";
import HeaderLayout from "./src/layouts/HeaderLayout";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route element={<HeaderLayout />}>
                    <Route path="/units" element={<Units />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes;