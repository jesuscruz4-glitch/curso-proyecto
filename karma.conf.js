module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],
    files: [{ pattern: 'reports/junit/project-tests.js', watched: false }],
    reporters: ['progress', 'junit'],
    junitReporter: {
      outputDir: 'reports/junit',
      outputFile: 'karma-junit.xml',
      useBrowserName: false,
    },
    browsers: ['jsdom'],
    singleRun: true,
    restartOnFileChange: false,
  });
};
