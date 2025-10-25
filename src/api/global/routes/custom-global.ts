export default {
  routes: [
    {
      method: 'GET',
      path: '/global/blogInfo/:blogInfoId',
      handler: 'global.findBlogInfoById',
      config: {
        auth: false, // make true if you want auth
      },
    },
  ],
};
