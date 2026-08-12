import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { data } from "../utils/Data";

function Home() {
  const [matchesData, setMatchesData] = useState([]);

//   console.log(matchesData.matchDetails);

  let filterdata = data.matchDetails.filter(
    (singleMatch) => singleMatch["matchDetailsMap"],
  );

  console.log("filterdata:-", filterdata);

  async function FetchMatchData() {
      
const url = 'https://cricbuzz-cricket.p.rapidapi.com/series/v1/12316';
const options = {
  method: 'GET',
  headers: {
    'x-rapidapi-key': import.meta.env.VITE_API_KEY,
    'x-rapidapi-host': 'cricbuzz-cricket.p.rapidapi.com',
    'Content-Type': 'application/json'
  }
};

try {
	const response = await fetch(url, options);
    const result = await response.json();
    setMatchesData(
  result.matchDetails.filter(
    (singleMatch) => singleMatch.matchDetailsMap
  )
);
	// console.log(result);
} catch (error) {
	console.error(error);
}

  }

  useEffect(() => {
    // FetchMatchData();
    setMatchesData(filterdata);
  }, []);

  return (
    <div className="flex flex-wrap w-full">
      {matchesData.map(({ matchDetailsMap: { match, key: date } }, i) =>
        match.map(
          ({
            matchInfo: {
              team1: { teamSName: team1name, imageId: team1Image },
              team2: { teamSName: team2name, imageId: team2Image },

              status,
              matchId,
              matchFormat,
              matchDesc,
            },
            matchScore,
          }) => {
            const team1Score = matchScore?.team1Score?.inngs1;

            const team2Score = matchScore?.team2Score?.inngs1;

            return (
              <Link
                key={matchId}
                to={`/details/${matchId}`}
                className="
                  w-full
                  sm:w-1/2
                  min-h-[202px]
                  border-b
                  border-r
                  border-gray-300
                  p-3
                  sm:p-4
                  block
                "
              >
                {/* Match information */}
                <div className="flex justify-between items-center gap-2">
                  <p className="text-xs sm:text-sm truncate">
                    {matchFormat} {matchDesc}
                  </p>

                  <p className="text-xs sm:text-sm whitespace-nowrap">
                    {date}
                  </p>
                </div>

                {/* Teams */}
                <div className="mt-4">
                  <div className="flex justify-between items-center gap-2">
                    <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                      <img
                        src={`https://res.cloudinary.com/digkgdovw/image/upload/v1715267905/iplTeamLogo/${team1Image}`}
                        alt="Team Logo"
                        className="w-6 h-6 object-contain shrink-0"
                      />
                      <p className="text-sm sm:text-base truncate">
                        {team1name}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base whitespace-nowrap shrink-0">
                      {" "}
                      {team1Score
                        ? `${team1Score.runs}/${team1Score.wickets} (${team1Score.overs})`
                        : ""}
                    </p>
                  </div>

                  <div className="flex justify-between items-center gap-2 mt-3">
                    <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                      <img
                        src={`https://res.cloudinary.com/digkgdovw/image/upload/v1715267905/iplTeamLogo/${team2Image}`}
                        alt="Team Logo"
                        className="w-6 h-6 object-contain shrink-0"
                      />
                      <p className="text-sm sm:text-base truncate">
                        {team2name}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base whitespace-nowrap shrink-0">
                      {" "}
                      {team2Score
                        ? `${team2Score.runs}/${team2Score.wickets} (${team2Score.overs})`
                        : ""}
                    </p>
                  </div>
                </div>

                {/* Match status */}
                <p className="mt-3 text-xs sm:text-sm">{status}</p>
              </Link>
            );
          },
        ),
      )}
    </div>
  );
}

export default Home;