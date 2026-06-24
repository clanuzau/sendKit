import { Command } from "Commander";

const program = new Command();

program
    .name("sendkit")
    .description('sendKit Tutorial CLI')
    .command("telegram")
    .description('Send a message using sendKit')
    .argument("<chatId>", "Chat Id")
    .argument("<message>", "Message to send")
    .action(async (ChatId: string, message: string) => { 
        console.log("chatId", ChatId);
        console.log("message", message);
        process.exit(1);
        // Here you would add the logic to send the message using sendKit
    });

    program.parseAsync(process.argv);