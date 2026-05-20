import { Duration } from "./Duration.js";

/**
 * This class handle a single race time for a given particicpant and sport type
 */
export class RaceResult {
  constructor(participantId, sport, duration) {
    if (!(duration instanceof Duration)) {
      throw new Error("duration must be a Duration object");
    }

    this.participantId = participantId;
    this.sport = sport;
    this.duration = duration;
  }
}