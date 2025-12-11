const team1 = {
  name: "Warriors",
  wins: 45,
  losses: 20
};

const team2 = team1;
team2.wins = 50;
team2.losses = 15;

/* 
Part A: What will team1.wins and team1.losses be after this code runs? Write your prediction as a comment below:

- Prediction:
- Beucuse we assigned team2 to team1, then we changed the value of team2 to 50 then it'll 
be the 50 instead 45. 
- This goes for the team2.looses as well because we assinged to a diffrent value so it'll 
be 15 instead 20. 

Part B: Fix the code so that team2 is a TRUE COPY of team1. After making your fix, changing team2 should NOT affect team1.
Part C: Verify your fix by logging both team1.wins (should still be 45) and team2.wins (should be 50)
*/