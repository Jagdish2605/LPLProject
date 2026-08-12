// import { useParams } from "react-router-dom";

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import InPageNavigation from "./InPageNavigation";
import { FixedData } from "../utils/FixedData";
import { SquadData } from "../utils/SquadData";

function MatchDetails(){

    let {matchid} = useParams()

      







//   ✅ when using hardcoded data
  const [data, setData] = useState(FixedData);
  const [squadData, setSquadData] = useState(SquadData);



  // ✅ when using API
//   const [data, setData] = useState(null);
//   const [squadData, setSquadData] = useState(null);
    









    async function FetchMatchData() {
        const url = `https://cricbuzz-cricket2.p.rapidapi.com/mcenter/v1/${matchid}`;
const options = {
  method: 'GET',
  headers: {
    'x-rapidapi-key': import.meta.env.VITE_API_KEY,
    'x-rapidapi-host': 'cricbuzz-cricket2.p.rapidapi.com',
    'Content-Type': 'application/json'
  }
};

try {
 const response = await fetch(url, options);
 const result = await response.json();
    console.log(result);
setData(result)
 console.log(result);
} catch (error) {
 console.error(error);
}
        
    }

  async function FetchSquadData() {


const url = `https://cricbuzz-cricket2.p.rapidapi.com/mcenter/v1/${matchid}/teams`;
const options = {
  method: 'GET',
  headers: {
    'x-rapidapi-key': '3e470b17cdmshcddcfa6ce3bd5cdp10ae83jsn6949216bf2de',
    'x-rapidapi-host': 'cricbuzz-cricket2.p.rapidapi.com',
    'Content-Type': 'application/json'
  }
};

try {
 const response = await fetch(url, options);
 const result = await response.json();
 console.log(result);
    setSquadData(result)
} catch (error) {
 console.error(error);
}
    
  }




    console.log(matchid)

    useEffect(()=>{ 
        //API
            // FetchMatchData()
            // FetchSquadData()

    },[matchid])

    
    
    
//   return (
//   <>
//     <h1>MatchDetails</h1>

// {/* {data?.team1 && data?.team2 ? (
//   <div>
//     <InPageNavigation
//       teams={[data.team1.teamname, data.team2.teamname]}
//     />
//   </div>
// ) : (
//   <h1>Loading...</h1>
// )} */}

// <InPageNavigation
//       teams={[data?.team1?.teamname, data?.team2?.teamname]} >


//         {/* {
//             squadData.team1.players.map((category)=>(
//                 <div key={category.category}>
//                     <h1>{category.category}</h1>

//                     {
//                         category.player.map((player)=>(
//                         <div key={player.id}>
//                             <h1>{player.name}</h1>
//                             <p>{player.role}</p>
//                         </div>
//                         ))
//                     }

//                 </div>
//             )
//         }
//         {
//             squadData.team2.players.map((category)=>(
//                 <div key={category.category}>
//                     <h1>{category.category}</h1>

//                     {
//                         category.player.map((player)=>(
//                         <div key={player.id}>
//                             <h1>{player.name}</h1>
//                             <p>{player.role}</p>
//                         </div>
//                         ))
//                     }

//                 </div>
//             )
//         } */}

//         {squadData?.team1?.players?.map((category) => (
//   <div key={category.category}>
//     <h2>{category.category}</h2>

//     {category.player.map((player) => (
//       <div key={player.id}>
//         <h3>{player.name}</h3>
//         <p>{player.role}</p>
//       </div>
//     ))}
//   </div>
// ))}

// {squadData?.team2?.players?.map((category) => (
//   <div key={category.category}>
//     <h2>{category.category}</h2>

//     {category.player.map((player) => (
//       <div key={player.id}>
//         <h3>{player.name}</h3>
//         <p>{player.role}</p>
//       </div>
//     ))}
//   </div>
// ))}

//         <h1>Mi team</h1>
//     <h1>RCB team</h1>
//     </InPageNavigation>
    
  
//   </>
// );


return (
  <>
    <h1 className="px-4 sm:px-6 py-4 text-xl sm:text-2xl">
      MatchDetails
    </h1>

 {data?.team1 &&
 data?.team2 &&
 squadData?.team1 &&
 squadData?.team2 ? (

    <InPageNavigation
        teams={[data.team1.teamname, data.team2.teamname]}
    >

        {squadData.team1.players.map((category) => (
            <div
              key={category.category}
              className="px-4 sm:px-6 py-3"
            >
                <h2 className="text-lg sm:text-xl font-semibold mb-3">
                  {category.category}
                </h2>

                {category.player.map((player) => (
                    <div
                      key={player.id}
                      className="py-2 border-b border-gray-200"
                    >
                        <h3 className="text-sm sm:text-base font-medium">
                          {player.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-500">
                          {player.role}
                        </p>
                    </div>
                ))}
            </div>
        ))}

        {squadData.team2.players.map((category) => (
            <div
              key={category.category}
              className="px-4 sm:px-6 py-3"
            >
                <h2 className="text-lg sm:text-xl font-semibold mb-3">
                  {category.category}
                </h2>

                {category.player.map((player) => (
                    <div
                      key={player.id}
                      className="py-2 border-b border-gray-200"
                    >
                        <h3 className="text-sm sm:text-base font-medium">
                          {player.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-500">
                          {player.role}
                        </p>
                    </div>
                ))}
            </div>
        ))}

    </InPageNavigation>

) : (
    <h1 className="px-4 sm:px-6 py-5 text-lg sm:text-xl">
      Loading...
    </h1>
)}
  </>
);
}


export default MatchDetails;