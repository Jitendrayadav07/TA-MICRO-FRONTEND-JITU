const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  entry: './index.js',
  devServer: {
    port: 3000,
    historyApiFallback: true,
    hot: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.jsx', '.js'],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'shell',
      filename: 'remoteEntry.js',
      exposes: {
        './atoms': './src/atoms/index.ts',
        './styles': './src/styles/globals.css',
      },
      remotes: {
        integriti: 'integriti@http://localhost:3001/remoteEntry.js',
        vigil: 'vigil@http://localhost:3002/remoteEntry.js',
        clarity: 'clarity@http://localhost:3003/remoteEntry.js',
        watchdog: 'watchdog@http://localhost:3004/remoteEntry.js',
        company: 'company@http://localhost:3005/remoteEntry.js',
        finance: 'finance@http://localhost:3006/remoteEntry.js',
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: '^18.0.0',
          eager: true,
        },
        'react-dom': {
          singleton: true,
          requiredVersion: '^18.0.0',
          eager: true,
        },
        'react-router-dom': {
          singleton: true,
          requiredVersion: '^6.0.0',
          eager: true,
        },
        'lucide-react': {
          singleton: true,
          eager: true,
        },
        'class-variance-authority': {
          singleton: true,
          eager: true,
        },
        'clsx': {
          singleton: true,
          eager: true,
        },
        'tailwind-merge': {
          singleton: true,
          eager: true,
        },
      },
    }),
    new HtmlWebpackPlugin({
      template: './public/index.html',
    }),
  ],
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: {
          loader: 'ts-loader',
          options: {
            transpileOnly: true,
            compilerOptions: {
              noEmit: false,
            },
          },
        },
        exclude: /node_modules/,
      },
      {
        test: /\.jsx?$/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-react', '@babel/preset-env'],
          },
        },
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader', 'postcss-loader'],
      },
    ],
  },
  stats: {
    errorDetails: false,
    warnings: false,
  },
};
