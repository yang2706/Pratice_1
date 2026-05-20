// main_load.js
import { RaceResultsService } from "./service/RaceResultsService.js";
import { RaceResult } from "./model/RaceResult.js";
import { Duration } from "./model/Duration.js";

const service = new RaceResultsService();

// Add data
service.addRaceResult(new RaceResult("P1", "Running", new Duration(2, 50)));
service.addRaceResult(new RaceResult("P1", "Swimming", new Duration(1, 30)));
service.addRaceResult(new RaceResult("P2", "Running", new Duration(3, 10)));

// Save
service.saveToFile("data.json");

// Load
service.loadFromFile("data.json");

// Test
console.log("All results:", service.raceResults);

const time = service.getTimeForParticipant("P1", "Running");
console.log("P1 Running:", time?.toString());

const total = service.getTotalTimeForParticipant("P1");
console.log("P1 Total:", total?.toString());