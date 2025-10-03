import {DynamoDBClient} from "@aws-sdk/client-dynamodb";



export const client = new DynamoDBClient({
  region: "us-east-1",                        //Not needed for local dev
  endpoint: "http://localhost:8000",
  credentials: {
    accessKeyId: "myDummyKey",
    secretAccessKey: "dummy",
  },
});
