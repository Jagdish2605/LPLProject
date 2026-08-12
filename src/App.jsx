import "./App.css";
import { Route, Routes } from "react-router-dom";

import Home from "./components/Home";
import MatchDetails from "./components/MatchDetails";
import PointsTable from "./components/PointsTable";
import { Navbar } from "./components/Navbar";

function App() {
    return (
        <Routes>

            <Route path="/" element={<Navbar />}>

                <Route index element={<Home />} />

                <Route
                    path="news"
                    element={<h1>Coming soon...</h1>}
                />

                <Route
                    path="pointsTable"
                    element={<PointsTable />}
                />

                <Route
                    path="details/:matchid"
                    element={<MatchDetails />}
                />

            </Route>

        </Routes>
    );
}

export default App;