module.exports = {
  default: {
    importModule: ['tsx'],
    paths: ['features/**/*.feature'],
    require: ['features/step_definitions/**/*.ts', 'features/support/**/*.ts']
  }
};
