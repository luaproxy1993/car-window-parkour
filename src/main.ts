import { startSuburbanDrive } from "./game/SuburbanDriveApp";

const canvas = document.getElementById("game-canvas") as HTMLCanvasElement | null;
if (!canvas) {
  throw new Error("Missing #game-canvas element");
}

void startSuburbanDrive(canvas);
