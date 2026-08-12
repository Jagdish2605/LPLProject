import { use, useEffect, useState } from "react";
import { PointsTableMatches } from "../utils/PointsTableMatches";

function PointsTable() {
  const [tableData, setTableData] = useState(
    PointsTableMatches.pointsTable[0].pointsTableInfo,
  );

  async function fetchPointsTable() {
    const url =
      "https://cricbuzz-cricket.p.rapidapi.com/stats/v1/series/12316/points-table";
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": import.meta.env.VITE_API_KEY,
        "x-rapidapi-host": "cricbuzz-cricket.p.rapidapi.com",
        "Content-Type": "application/json",
      },
    };

    try {
      const response = await fetch(url, options);
      const result = await response.json();
      console.log(result.PointsTableMatches.pointsTable[0].pointsTableInfo);
      setTableData(result.PointsTableMatches.pointsTable[0].pointsTableInfo);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    // fetchPointsTable()
    setTableData(PointsTableMatches.pointsTable[0].pointsTableInfo);
  }, []);

  return (
    <div className="w-full bg-white">
      
      {/* Points Table Header */}
      <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-800">
          Points Table
        </h1>

        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Lanka Premier League
        </p>
      </div>

      {/* Horizontal Scroll Container */}
      <div className="w-full overflow-x-auto">
        
        {/* Table */}
        <div className="min-w-[760px]">

          {/* Table Header */}
          <div
            className="
              flex
              items-center
              h-[48px]
              px-4
              sm:px-6
              bg-[#f7f7f7]
              border-b
              border-gray-200
              text-[11px]
              sm:text-xs
              font-semibold
              text-gray-500
              uppercase
              tracking-wide
            "
          >
            <div className="w-[250px] min-w-[250px]">
              Team
            </div>

            <div className="w-[55px] text-center">
              M
            </div>

            <div className="w-[55px] text-center">
              W
            </div>

            <div className="w-[55px] text-center">
              L
            </div>

            <div className="w-[85px] text-center">
              NRR
            </div>

            <div className="w-[85px] text-center">
              Points
            </div>

            <div className="w-[150px] text-center">
              Last 5
            </div>
          </div>

          {tableData.length <= 0 ? (
            <div className="flex items-center justify-center h-[200px]">
              <h1 className="text-sm text-gray-500">
                Loading data...
              </h1>
            </div>
          ) : (
            tableData.map(
              (
                {
                  form,
                  matchesLost,
                  matchesWon,
                  matchesPlayed,
                  teamName,
                  nrr,
                  points,
                  teamImageId,
                },
                i,
              ) => (
                <div
                  key={teamName}
                  className="
                    group
                    flex
                    items-center
                    min-h-[64px]
                    px-4
                    sm:px-6
                    border-b
                    border-gray-100
                    text-sm
                    sm:text-base
                    hover:bg-gray-50
                    transition-colors
                  "
                >

                  {/* Team */}
                  <div className="w-[250px] min-w-[250px] flex items-center gap-3">

                    {/* Position */}
                    <span
                      className="
                        w-[24px]
                        text-xs
                        sm:text-sm
                        font-medium
                        text-gray-400
                      "
                    >
                      {i + 1}
                    </span>

                    {/* Logo */}
                    <div
                      className="
                        w-[36px]
                        h-[36px]
                        flex
                        items-center
                        justify-center
                        rounded-full
                        bg-gray-50
                        border
                        border-gray-100
                        shrink-0
                      "
                    >
                      <img
                        src={`https://res.cloudinary.com/digkgdovw/image/upload/v1715267905/iplTeamLogo/${teamImageId}`}
                        alt="Team Logo"
                        className="w-6 h-6 object-contain"
                      />
                    </div>

                    {/* Team Name */}
                    <span
                      className="
                        font-medium
                        text-gray-800
                        truncate
                      "
                    >
                      {teamName}
                    </span>
                  </div>

                  {/* Matches */}
                  <div className="w-[55px] text-center text-gray-600">
                    {matchesPlayed}
                  </div>

                  {/* Wins */}
                  <div className="w-[55px] text-center font-medium text-gray-800">
                    {matchesWon}
                  </div>

                  {/* Losses */}
                  <div className="w-[55px] text-center text-gray-600">
                    {matchesLost}
                  </div>

                  {/* NRR */}
                  <div className="w-[85px] text-center text-gray-700">
                    {nrr}
                  </div>

                  {/* Points */}
                  <div
                    className="
                      w-[85px]
                      text-center
                      font-semibold
                      text-gray-900
                    "
                  >
                    {points}
                  </div>

                  {/* Last 5 */}
                  <div className="w-[150px] flex justify-center gap-2">
                    {form
                      .reverse()
                      .map((data, index) =>
                        data === "W" ? (
                          <i
                            key={index}
                            className="
                              fi
                              fi-ss-check-circle
                              text-green-500
                              text-[15px]
                            "
                          ></i>
                        ) : (
                          <i
                            key={index}
                            className="
                              fi
                              fi-ss-cross-circle
                              text-red-500
                              text-[15px]
                            "
                          ></i>
                        ),
                      )}
                  </div>
                </div>
              ),
            )
          )}
        </div>
      </div>

      {/* Mobile Scroll Hint */}
      <div className="sm:hidden px-4 py-3 text-center">
        <p className="text-[11px] text-gray-400">
          Swipe left or right to view the complete table
        </p>
      </div>
    </div>
  );
}

export default PointsTable;