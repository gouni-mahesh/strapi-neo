import path from 'path';
console.log('Strapi temp folder:', path.resolve(__dirname, '../../.tmp'));


export default ({ env }: { env: any }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  app: {
    keys: env.array('APP_KEYS'),
  },
  paths: {
    
    tmp: path.resolve(__dirname, '../../.tmp'), // <- must be here
  },
});
