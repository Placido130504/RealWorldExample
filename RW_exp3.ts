// import * as readline from "readline";
// import * as fs from "fs";
// import { createCanvas } from "canvas";

// // CLI Input
// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout,
// });

// // Base Class: BlueLockPlayer
// class BlueLockPlayer {
//   constructor(
//     public name: string,
//     public blue_lock_rank: number,
//     public specs: { [key: string]: number }
//   ) {}

//   train(drill: string, iterations: number) {
//     for (let i = 0; i < iterations; i++) {
//       switch (drill) {
//         case "dribbling":
//           this.specs["dribbling"] = Math.min(20, this.specs["dribbling"] + 1);
//           break;
//         case "shooting":
//           this.specs["shooting"] = Math.min(20, this.specs["shooting"] + 1);
//           this.specs["goal_ratio"] = Math.min(20, this.specs["goal_ratio"] + 0.5);
//           break;
//         case "defending":
//           this.specs["defending"] = Math.min(20, this.specs["defending"] + 1);
//           break;
//         case "speed":
//           this.specs["speed"] = Math.min(20, this.specs["speed"] + 1);
//           break;
//       }
//     }
//     updateRanks();
//   }
// }

// // Derived Classes
// class Striker extends BlueLockPlayer {}
// class Midfielder extends BlueLockPlayer {}
// class Defender extends BlueLockPlayer {}
// class Goalkeeper extends BlueLockPlayer {}

// // Match System
// class Match {
//   static playMatch(players: BlueLockPlayer[]) {
//     const shuffled = players.sort(() => Math.random() - 0.5);
//     const redTeam = shuffled.slice(0, 4);
//     const whiteTeam = shuffled.slice(4, 8);

//     console.log("White Team:");
//     whiteTeam.forEach(p => console.log(p.name));

//     console.log("Red Team:");
//     redTeam.forEach(p => console.log(p.name));

//     const winner = Math.random() > 0.5 ? "Red" : "White";
//     console.log(`Match Result: ${winner} Team Wins!`);

//     (winner === "Red" ? redTeam : whiteTeam).forEach(p => p.specs["wins"]++);
//     (winner === "White" ? redTeam : whiteTeam).forEach(p => {
//       p.specs["losses"]++;
//       Object.keys(p.specs).forEach(stat => {
//         if (stat !== "wins" && stat !== "losses") {
//           p.specs[stat] = Math.max(0, p.specs[stat] - 1);
//         }
//       });
//     });

//     updateRanks();
//   }
// }

// // User Interaction
// const players: BlueLockPlayer[] = [];

// const generateRandomSpecs = (rank: number) => ({
//   dribbling: Math.floor(Math.random() * (20 - rank / 2)),
//   shooting: Math.floor(Math.random() * (20 - rank / 2)),
//   goal_ratio: Math.floor(Math.random() * (20 - rank / 2)),
//   passing: Math.floor(Math.random() * (20 - rank / 2)),
//   adaptability: Math.floor(Math.random() * (20 - rank / 2)),
//   speed: Math.floor(Math.random() * (20 - rank / 2)),
//   reflexes: Math.floor(Math.random() * (20 - rank / 2)),
//   playmaking: Math.floor(Math.random() * (20 - rank / 2)),
//   defending: Math.floor(Math.random() * (20 - rank / 2)),
//   wins: 0,
//   losses: 0,
// });

// const initializePlayers = () => {
//   rl.question("Enter 20 player names (comma-separated): ", (input) => {
//     const names = input.split(",").map(n => n.trim());
//     if (names.length !== 20) {
//       console.log("Please enter exactly 20 names.");
//       return initializePlayers();
//     }

//     names.forEach((name, index) => {
//       players.push(new BlueLockPlayer(name, index + 1, generateRandomSpecs(index + 1)));
//     });

//     mainMenu();
//   });
// };

// const updateRanks = () => {
//   players.sort((a, b) => {
//     const aScore = a.specs["wins"] * 2 - a.specs["losses"];
//     const bScore = b.specs["wins"] * 2 - b.specs["losses"];
//     return bScore - aScore; 
//   });

//   players.forEach((p, i) => p.blue_lock_rank = i + 1);
// };

// const mainMenu = () => {
//   console.log("\n1. Train Player");
//   console.log("2. Play Match");
//   console.log("3. Weekly Report");
//   console.log("4. Display Specs");
//   console.log("5. Show Graph");
//   console.log("6. Exit");

//   rl.question("Choose an option: ", (choice) => {
//     switch (choice) {
//       case "1":
//         trainPlayer();
//         break;
//       case "2":
//         Match.playMatch(players);
//         mainMenu();
//         break;
//       case "3":
//         weeklyReport();
//         mainMenu();
//         break;
//       case "4":
//         displaySpecs();
//         mainMenu();
//         break;
//       case "5":
//         showGraph();
//         break;
//       case "6":
//         rl.close();
//         break;
//       default:
//         console.log("Invalid option.");
//         mainMenu();
//     }
//   });
// };

// const trainPlayer = () => {
//   rl.question("Enter player name to train: ", (name) => {
//     const player = players.find(p => p.name.toLowerCase() === name.toLowerCase());
//     if (!player) {
//       console.log("Player not found.");
//       return trainPlayer();
//     }
//     rl.question("Enter drill type (dribbling, shooting, defending, speed): ", (drill) => {
//       rl.question("Enter iterations: ", (iterations) => {
//         player.train(drill, parseInt(iterations));
//         console.log(`${player.name} has trained in ${drill}.`);
//         mainMenu();
//       });
//     });
//   });
// };

// const weeklyReport = () => {
//   console.log("\nWeekly Report");
//   players.forEach(p => console.log(`${p.name}: Rank ${p.blue_lock_rank}, Wins: ${p.specs["wins"]}, Losses: ${p.specs["losses"]}`));
//   console.log("Manager and coach - Jinpachi Ego. SAH - Placido Furtado");
// };

// const displaySpecs = () => {
//   console.log("\nPlayer Specs:");
//   players.forEach(p => {
//     console.log(`\n${p.name} (Rank ${p.blue_lock_rank}):`);
//     console.table(p.specs);
//   });
// };

// const showGraph = () => {
//   rl.question("Enter player name for graph: ", (name) => {
//     const player = players.find(p => p.name.toLowerCase() === name.toLowerCase());
//     if (!player) {
//       console.log("Player not found.");
//       return showGraph();
//     }

//     const canvas = createCanvas(500, 300);
//     const ctx = canvas.getContext("2d");

//     ctx.fillStyle = "white";
//     ctx.fillRect(0, 0, 500, 300);

//     const keys = Object.keys(player.specs).filter(k => k !== "wins" && k !== "losses");
//     const values = keys.map(k => player.specs[k]);

//     ctx.fillStyle = "red";
//     keys.forEach((key, i) => {
//       ctx.fillRect(i * 40 + 40, 280 - values[i] * 10, 30, values[i] * 10);
//     });

//     ctx.fillStyle = "yellow";
//     ctx.font = "12px Arial";
//     keys.forEach((key, i) => {
//       ctx.fillText(key, i * 40 + 30, 295);
//     });

//     const filename = `${player.name}_graph.png`;
//     fs.writeFileSync(filename, canvas.toBuffer("image/png"));
//     console.log(`Graph saved as ${filename}`);
    
//     mainMenu();
//   });
// };

// initializePlayers();


//---------------------------------------------------------------------------------------------------------//

import * as readline from "readline";
import * as fs from "fs";
import { createCanvas } from "canvas";

// CLI Input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Base Class: BlueLockPlayer
class BlueLockPlayer {
  constructor(
    public name: string,
    public blue_lock_rank: number,
    public specs: { [key: string]: number }
  ) {}

  train(drill: string, iterations: number) {
    for (let i = 0; i < iterations; i++) {
      switch (drill) {
        case "dribbling":
          this.specs["dribbling"] = Math.min(20, this.specs["dribbling"] + 1);
          break;
        case "shooting":
          this.specs["shooting"] = Math.min(20, this.specs["shooting"] + 1);
          this.specs["goal_ratio"] = Math.min(20, this.specs["goal_ratio"] + 0.5);
          break;
        case "defending":
          this.specs["defending"] = Math.min(20, this.specs["defending"] + 1);
          break;
        case "speed":
          this.specs["speed"] = Math.min(20, this.specs["speed"] + 1);
          break;
      }
    }
    updateRanks();
  }
}

// Derived Classes
class Striker extends BlueLockPlayer {}
class Midfielder extends BlueLockPlayer {}
class Defender extends BlueLockPlayer {}
class Goalkeeper extends BlueLockPlayer {}

// Match System
class Match {
  static playMatch(players: BlueLockPlayer[]) {
    const shuffled = players.sort(() => Math.random() - 0.5);
    const redTeam = shuffled.slice(0, 4);
    const whiteTeam = shuffled.slice(4, 8);

    console.log("White Team:");
    whiteTeam.forEach(p => console.log(p.name));

    console.log("Red Team:");
    redTeam.forEach(p => console.log(p.name));

    const winner = Math.random() > 0.5 ? "Red" : "White";
    console.log(`Match Result: ${winner} Team Wins!`);

    (winner === "Red" ? redTeam : whiteTeam).forEach(p => p.specs["wins"]++);
    (winner === "White" ? redTeam : whiteTeam).forEach(p => {
      p.specs["losses"]++;
      Object.keys(p.specs).forEach(stat => {
        if (stat !== "wins" && stat !== "losses") {
          p.specs[stat] = Math.max(0, p.specs[stat] - 1);
        }
      });
    });

    updateRanks();
  }
}

// User Interaction
const players: BlueLockPlayer[] = [];

// Randomly generate player stats based on rank
const generateRandomSpecs = (rank: number) => ({
  dribbling: Math.floor(Math.random() * (20 - rank / 2)),
  shooting: Math.floor(Math.random() * (20 - rank / 2)),
  goal_ratio: Math.floor(Math.random() * (20 - rank / 2)),
  passing: Math.floor(Math.random() * (20 - rank / 2)),
  adaptability: Math.floor(Math.random() * (20 - rank / 2)),
  speed: Math.floor(Math.random() * (20 - rank / 2)),
  reflexes: Math.floor(Math.random() * (20 - rank / 2)),
  playmaking: Math.floor(Math.random() * (20 - rank / 2)),
  defending: Math.floor(Math.random() * (20 - rank / 2)),
  wins: 0,
  losses: 0,
});

// Initialize 20 players
const initializePlayers = () => {
  rl.question("Enter 20 player names (comma-separated): ", (input) => {
    const names = input.split(",").map(n => n.trim());
    if (names.length !== 20) {
      console.log("Please enter exactly 20 names.");
      return initializePlayers();
    }

    names.forEach((name, index) => {
      players.push(new BlueLockPlayer(name, index + 1, generateRandomSpecs(index + 1)));
    });

    mainMenu();
  });
};

// Update ranks based on match performance
const updateRanks = () => {
  players.sort((a, b) => {
    const aScore = a.specs["wins"] * 2 - a.specs["losses"];
    const bScore = b.specs["wins"] * 2 - b.specs["losses"];
    return bScore - aScore; 
  });

  players.forEach((p, i) => p.blue_lock_rank = i + 1);
};

// Main menu
const mainMenu = () => {
  console.log("\n1. Train Player");
  console.log("2. Play Match");
  console.log("3. Weekly Report");
  console.log("4. Display Specs");
  console.log("5. Show Graph");
  console.log("6. Exit");

  rl.question("Choose an option: ", (choice) => {
    switch (choice) {
      case "1":
        trainPlayer();
        break;
      case "2":
        Match.playMatch(players);
        mainMenu();
        break;
      case "3":
        weeklyReport();
        mainMenu();
        break;
      case "4":
        displaySpecs();
        mainMenu();
        break;
      case "5":
        showGraph();
        break;
      case "6":
        rl.close();
        break;
      default:
        console.log("Invalid option.");
        mainMenu();
    }
  });
};

// Train a selected player
const trainPlayer = () => {
  rl.question("Enter player name to train: ", (name) => {
    const player = players.find(p => p.name.toLowerCase() === name.toLowerCase());
    if (!player) {
      console.log("Player not found.");
      return trainPlayer();
    }
    rl.question("Enter drill type (dribbling, shooting, defending, speed): ", (drill) => {
      rl.question("Enter iterations: ", (iterations) => {
        player.train(drill, parseInt(iterations));
        console.log(`${player.name} has trained in ${drill}.`);
        mainMenu();
      });
    });
  });
};

// Display weekly report
const weeklyReport = () => {
  console.log("\nWeekly Report");
  players.forEach(p => console.log(`${p.name}: Rank ${p.blue_lock_rank}, Wins: ${p.specs["wins"]}, Losses: ${p.specs["losses"]}`));
  console.log("Manager and coach - Jinpachi Ego. SAH - Placido Furtado");
};

// Display player statistics
const displaySpecs = () => {
  console.log("\nPlayer Specs:");
  players.forEach(p => {
    console.log(`\n${p.name} (Rank ${p.blue_lock_rank}):`);
    console.table(p.specs);
  });
};

// Show graph for selected player
const showGraph = () => {
  rl.question("Enter player name for graph: ", (name) => {
    const player = players.find(p => p.name.toLowerCase() === name.toLowerCase());
    if (!player) {
      console.log("Player not found.");
      return showGraph();
    }

    const canvas = createCanvas(500, 300);
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, 500, 300);

    const keys = Object.keys(player.specs).filter(k => k !== "wins" && k !== "losses");
    const values = keys.map(k => player.specs[k]);

    ctx.fillStyle = "red";
    keys.forEach((key, i) => {
      ctx.fillRect(i * 40 + 40, 280 - values[i] * 10, 30, values[i] * 10);
    });

    ctx.fillStyle = "yellow";
    ctx.font = "12px Arial";
    keys.forEach((key, i) => {
      ctx.fillText(key, i * 40 + 30, 295);
    });

    const filename = `${player.name}_graph.png`;
    fs.writeFileSync(filename, canvas.toBuffer("image/png"));
    console.log(`Graph saved as ${filename}`);
    
    mainMenu();
  });
};

// Start program
initializePlayers();
