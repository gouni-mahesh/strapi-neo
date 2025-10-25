'use strict';

const AWS = require('aws-sdk');
const fs = require('fs');

module.exports = {
  init: (config) => {
    const s3 = new AWS.S3({
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
      region: config.region,
    });

    return {
      // Upload file to S3
      upload: async (file) => {
        const fileStream = fs.createReadStream(file.path);
        const params = {
          Bucket: config.params.Bucket,
          Key: `${file.hash}${file.ext}`,
          Body: fileStream,
          ContentType: file.mime,
        };
        await s3.upload(params).promise();

        return {
          url: `https://${config.params.Bucket}.s3.${config.region}.amazonaws.com/${file.hash}${file.ext}`,
        };
      },

      // Delete file from S3
      delete: async (file) => {
        const params = {
          Bucket: config.params.Bucket,
          Key: `${file.hash}${file.ext}`,
        };
        await s3.deleteObject(params).promise();
      },
    };
  },
};
