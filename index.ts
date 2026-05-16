/**
 * Hello World Production Implementation
 * Developed by: Pixel
 */

// Define a custom type for our application response
type AppResponse = {
    status: 'success' | 'error';
    message: string;
    timestamp: string;
};

/**
 * Core Application Logic
 * Encapsulated to separate concerns from the process wrapper.
 */
function getGreeting(name: string = "World"): string {
    if (!name) {
        throw new Error("Invalid name provided.");
    }
    return `Hello, ${name}!`;
}

/**
 * Main Entry Point
 * Handles the lifecycle of the script.
 */
async function main(): Promise<void> {
    try {
        // Business Logic
        const greeting = getGreeting("World");
        
        // Production-ready output using stdout
        const output: AppResponse = {
            status: 'success',
            message: greeting,
            timestamp: new Date().toISOString()
        };

        process.stdout.write(`${output.message}\n`);
        
        // Optional: Detailed logging for observability
        // console.debug('Payload:', JSON.stringify(output));

        // Graceful Exit
        process.exit(0);
    } catch (error) {
        // Error Handling: Ensure errors are written to stderr
        const errorMessage = error instanceof Error ? error.message : String(error);
        process.stderr.write(`Fatal Error: ${errorMessage}\n`);
        
        // Exit with failure code
        process.exit(1);
    }
}

// Execute the application
main();