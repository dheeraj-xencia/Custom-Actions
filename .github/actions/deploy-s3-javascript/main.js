const core = require('@actions/core');
const github = require('@actions/github');
const exec = require('@actions/exec');

function run() {
  // Get some input values from the workflow
  const bucket = core.getInput('bucket', { required: true });
  const bucketRegion = core.getInput('bucket-region', { required: true });
  const distFolder = core.getInput('dist-folder', { required: true });
  core.notice("Hello from my custom JavaScript action");
  core.notice(`Bucket: ${bucket}`);
  core.notice(`Bucket Region: ${bucketRegion}`);
  core.notice(`Dist Folder: ${distFolder}`);
  core.notice("Deployment action inputs loaded successfully.");
  core.notice("Starting deployment...");
  // Here you would add the logic to deploy to S3 using the AWS SDK or CLI
  const s3uri = `s3://${bucket}`;
  exec.exec('aws', ['s3', 'sync', distFolder, s3uri, '--region', bucketRegion]);
  const websiteUrl = `https://${bucket}.s3.${bucketRegion}.amazonaws.com`;
  core.setOutput('website-url', websiteUrl);
  core.notice(`Website URL: ${websiteUrl}`);
}

run();