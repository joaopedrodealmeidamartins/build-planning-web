// jest.config.cjs
module.exports = {
  testEnvironment: "jsdom",
  testMatch: ["**/tests/**/*.test.(js|jsx)"],
  transform: {
    "^.+\\.(js|jsx)$": "babel-jest"
  },
  moduleFileExtensions: ["js", "jsx"],
  setupFilesAfterEnv: ["<rootDir>/tests/setupTests.js"]
};
