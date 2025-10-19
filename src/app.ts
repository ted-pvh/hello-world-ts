import { greet, formatName } from "./greeter";
import { GreetOptions } from "./types";
import * as readline from "readline";

function main(): void {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    rl.question("Enter your name: ", (inputName: string) => {
        const options: GreetOptions = {
            name: formatName(inputName),
            greeting: "Hello"
        };
        console.log(greet(options));
        rl.close();
    });
}

main();