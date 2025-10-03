"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getObservation = void 0;
const client_dynamodb_1 = require("@aws-sdk/client-dynamodb");
const index_js_1 = require("../index.js");
const getObservation = async (userID, observationID) => {
    const params = {
        TableName: "Observations",
        Key: {
            "userID": { S: userID },
            "ObservationID": { S: observationID },
        },
    };
    const command = new client_dynamodb_1.GetItemCommand(params);
    try {
        const result = await index_js_1.client.send(command);
        if (result.Item) {
            console.log("Item retrieved:", result.Item);
            return result.Item;
        }
    }
    catch (error) {
        console.error("Error getting the item:", error);
        throw error;
    }
};
exports.getObservation = getObservation;
