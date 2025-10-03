import {ListTablesCommand, DescribeTableCommand} from "@aws-sdk/client-dynamodb";
import {client} from '../index.js'

(async () => {
    const region = typeof client.config.region === 'function'
        ? await client.config.region()
        : client.config.region;
    const endpoint = typeof client.config.endpoint === 'function'
        ? (await client.config.endpoint())?.hostname
        : client.config.endpoint;
    console.log("DDB region:", region);
    console.log("DDB endpoint:", endpoint); // undefined means AWS default endpoint for that region

    console.log("Tables:", await client.send(new ListTablesCommand({})));

    const desc = await client.send(new DescribeTableCommand({TableName: "Observations"}));
    console.log("DescribeTable ItemCount:", desc.Table?.ItemCount, "ARN:", desc.Table?.TableArn);


})();
