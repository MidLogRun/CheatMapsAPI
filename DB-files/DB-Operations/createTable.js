"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTable = void 0;
const client_dynamodb_1 = require("@aws-sdk/client-dynamodb");
const index_js_1 = require("../index.js");
const createTable = async () => {
    const command = new client_dynamodb_1.CreateTableCommand({
        TableName: "Observations",
        AttributeDefinitions: [
            {
                AttributeName: "UserID",
                AttributeType: "S",
            },
            {
                AttributeName: "ObservationID",
                AttributeType: "S",
            },
        ],
        KeySchema: [
            {
                AttributeName: "UserID",
                KeyType: "HASH", // Partition Key
            },
            {
                AttributeName: "ObservationID",
                KeyType: "RANGE", // Sort Key
            },
        ],
        ProvisionedThroughput: {
            ReadCapacityUnits: 5,
            WriteCapacityUnits: 5,
        },
    });
    try {
        const response = await index_js_1.client.send(command);
        console.log("Table created successfully:", response);
        return response;
    }
    catch (error) {
        console.error("Error creating table:", error);
        throw error;
    }
};
exports.createTable = createTable;
