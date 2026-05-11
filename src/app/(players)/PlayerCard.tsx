'use client';


// | screen size  | columns |
// | ------------ | ------- |
// | `< 640px`    | 1       |
// | `>= 640px`   | 2       |
// | `>= 960px`   | 3       |

// ### Player JSON Schema

// | Field    | Description               |
// | -------- | ------------------------- |
// | pid      | Player ID                 |
// | ln       | Last Name                 |
// | fn       | First Name                |
// | ta       | Team Abbreviation         |
// | num      | Jersey Number             |
// | pos      | Position                  |
// | pts      | Points Per Game           |
// | reb      | Rebounds Per Game         |
// | ast      | Assists Per Game          |
// | headshot | Player Headshot Image URL |
// | slug     | Player Slug               |

// ### Team JSON Schema

// | Field | Description        |
// | ----- | ------------------ |
// | tid   | Team ID            |
// | ta    | Team Abbreviation  |
// | city  | Team City          |
// | name  | Team Name          |
// | color | Primary Team Color |
// | logo  | Team Logo Image URL|

export default function PlayerCard({ player }: { player: any }) {
  return (
    <div className="flex flex-col items-center justify-center text-black bg-white rounded-lg shadow-md p-4 m-2 w-full max-w-sm">
      <div className="card-header mb-4 inline-flex border-b-2 border-blue500 w-full justify-center">
        <img src ={player.logo} alt={`${player.city} ${player.name}`} className="w-10 h-10 mr-2 inline" />
        <img  src={player.headshot} alt={`${player.fn} ${player.ln}`} className="w-24 h-24 mb-2 inline" />
        <div className="inline">
          <div>
            <div>#{player.num} | {player.pos}</div>
          </div>
          {player.fn} {player.ln}
        </div>
      </div>
      <div className="card-body text-sm inline-flex">
        <div className="inline m-5"><div>PPG</div>{player.pts}</div>  
        <div className="inline  m-5"><div>RPG</div>{player.reb}</div>  
        <div className="inline  m-5"><div>APG</div>{player.ast}</div>  
      </div>
    </div>
  );
}