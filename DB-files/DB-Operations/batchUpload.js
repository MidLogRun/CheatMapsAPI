"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.batchUploadItems = void 0;
const client_dynamodb_1 = require("@aws-sdk/client-dynamodb");
const index_js_1 = require("../index.js");
const batchUploadItems = async (observations) => {
    const putRequests = observations.map((observation) => ({
        PutRequest: {
            Item: observation,
        },
    }));
    const batchSize = 25; // Specify the desired batch size, max 25
    const batchPromises = [];
    for (let i = 0; i < putRequests.length; i += batchSize) {
        const batchWriteInput = {
            RequestItems: {
                "Observations": putRequests.slice(i, i + batchSize),
            },
        };
        const command = new client_dynamodb_1.BatchWriteItemCommand(batchWriteInput);
        const promise = index_js_1.client.send(command);
        batchPromises.push(promise);
    }
    try {
        const batchResults = await Promise.all(batchPromises);
        console.log("Batch upload successful:", batchResults);
        return batchResults;
    }
    catch (error) {
        console.error("Error performing batch upload:", error);
        throw error;
    }
};
exports.batchUploadItems = batchUploadItems;
