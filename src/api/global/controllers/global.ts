/**
 * global controller
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::global.global', ({ strapi }) => ({
  async findBlogInfoById(ctx) {
    const { blogInfoId } = ctx.params;

    const entity = await strapi.db.query('api::global.global').findOne({
      where: { id: 1 }, // or correct global id
      populate: { blogInfo: true },
    });

    if (!entity) {
      return ctx.notFound('Global not found');
    }

    const filtered = entity.blogInfo?.find(
      (b) => b.blogInfoId === Number(blogInfoId)
    );

    if (!filtered) {
      return ctx.notFound('BlogInfo not found');
    }

    return filtered;
  },
}));
