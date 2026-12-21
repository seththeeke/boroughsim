import { App } from "aws-cdk-lib";
import { Nyc311Stack } from "../stack/Nyc311Stack";
import { APP_STACK_NAME_BY_ENV } from "../pipeline/stackNames";

const app = new App();

const env = {
  account: process.env.CDK_DEFAULT_ACCOUNT,
  region: process.env.CDK_DEFAULT_REGION,
};

new Nyc311Stack(app, APP_STACK_NAME_BY_ENV.TEST, { envName: "TEST", env });
new Nyc311Stack(app, APP_STACK_NAME_BY_ENV.PROD, { envName: "PROD", env });
