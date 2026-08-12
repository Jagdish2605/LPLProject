import { Outlet } from "react-router-dom";
import InPageNavigation from "./InPageNavigation";

export function Navbar() {
    return (
        <>
            {/* Top Navbar */}
            <div className="bg-[#1f1f1f] text-white shadow-md">

                {/* League title */}
                <div className="h-[60px] sm:h-[70px] flex items-center justify-between px-4 sm:px-8">

                    <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                        <span className="text-[26px] sm:text-[30px] leading-none cursor-pointer shrink-0">
                            ←
                        </span>

                        <h1 className="text-[17px] sm:text-[21px] font-normal tracking-tight truncate">
                            Lanka Premier League
                        </h1>
                    </div>

                    <span className="text-[26px] sm:text-[30px] leading-none cursor-pointer hover:text-gray-400 transition-colors shrink-0">
                        ×
                    </span>

                </div>

                {/* Navigation tabs */}
                <InPageNavigation
                    teams={[
                        {
                            title: "MATCHES",
                            path: "/"
                        },
                        {
                            title: "NEWS",
                            path: "/news"
                        },
                        {
                            title: "TABLE",
                            path: "/pointsTable"
                        }
                    ]}
                />

            </div>

            {/* Horizontal line */}
            <div className="w-full h-[2px] sm:h-[3px] bg-[#d0d0d0] shadow-sm"></div>

            {/* Page content */}
            <main className="w-full max-w-[940px] mx-auto bg-white min-h-screen shadow-sm">
                <Outlet />
            </main>
        </>
    );
}