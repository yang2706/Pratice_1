import fs from "fs/promises";

const filePath = "./hello.txt";

async function main() {
  try {
    // Write to file (async)
    await fs.writeFile(filePath, "Hello, Node.js beginner!");
    console.log("File written successfully!");

    // Read from file (async)
    const content = await fs.readFile(filePath, "utf8");
    console.log("File content:", content);

  } catch (error) {
    console.error("Error:", error);
  }
}

main();