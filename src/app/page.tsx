import Image from "next/image";
import PlayerCard from "./(players)/PlayerCard";

export default async function Home() {

  const teamsData = await fetch('http://localhost:3000/api/teams');
  const teamsJson = await teamsData.json();

  if (teamsData.status !== 200) {
    console.error('teamsData.error');
  }


  const playersData = await fetch('http://localhost:3000/api/players');
  const playersJson = await playersData.json();

  if (playersData.status !== 200) {
    console.error('playersData.error');
  }


  const playersTeams = playersJson.data.map((player: any) => {
    const team = teamsJson.data.find((t: any) => t.ta === player.ta);
    
    return {
      ...player,
      ...team
    }
  });

  console.log('playersteams>>>', playersTeams);

  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center justify-center">
      {playersTeams.map((playerTeam: any) => (
        <PlayerCard key={`${playerTeam.pid}-${playerTeam.tid}`} player={playerTeam} />
      ))}
    </div>
  );
}
