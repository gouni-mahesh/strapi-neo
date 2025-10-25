export default ({ env }: { env: any }) => ({
  upload: {
    config: {
      provider: 'aws-s3', // relative path from project root
      providerOptions: {
        accessKeyId: env('AWS_ACCESS_KEY_ID'),
        secretAccessKey: env('AWS_SECRET_ACCESS_KEY'),
        region: env('AWS_REGION'),
        params: {
          Bucket: env('AWS_BUCKET_NAME'),
          ACL: null,
        },
        tmpUploadPath: './.tmp', // temp folder in project root
      },
      actionOptions: {
        upload: {
          path: 'gridha/', // folder inside S3 bucket
        },
        delete: {},
      },
    },
  },
});
