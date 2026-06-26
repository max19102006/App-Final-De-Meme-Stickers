// babel.config.js
// ⚠️ Le plugin 'react-native-reanimated/plugin' DOIT rester en dernier
// dans la liste des plugins — c'est une exigence stricte de Reanimated.
// Le CanvasEditor (Membre 3) ne fonctionnera pas sans cette config.

module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module:react-native-dotenv',
      {
        moduleName: '@env',
        path: '.env',
      },
    ],
    'react-native-reanimated/plugin',
  ],
};
