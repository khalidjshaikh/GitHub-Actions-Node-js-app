/**
 * Simple module to demonstrate a hello world function.
 * @returns {string} The hello world greeting.
 */
function helloWorld() {
  return "hello world";
}

// Check if the script is run directly and print the greeting
if (require.main === module) {
  console.log(helloWorld());
}

// Export the function for testing
module.exports = helloWorld;
