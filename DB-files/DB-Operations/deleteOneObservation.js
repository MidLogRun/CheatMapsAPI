"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.main = void 0;
//function for if verifier decides to delete an entries manually using observation ID
const client_dynamodb_1 = require("@aws-sdk/client-dynamodb");
const lib_dynamodb_1 = require("@aws-sdk/lib-dynamodb");
const client = new client_dynamodb_1.DynamoDBClient({});
const docClient = lib_dynamodb_1.DynamoDBDocumentClient.from(client);
const main = async (ObservationIDToDelete) => {
    const tableName = "Observations";
    const command = new lib_dynamodb_1.DeleteCommand({
        TableName: tableName,
        Key: {
            ObservationID: "observationIDToDelete",
        },
    });
    try {
        const response = await docClient.send(command);
        console.log("Item deleted successfully:", response);
        return response;
    }
    catch (error) {
        console.error("Error deleting item:", error);
        throw error; // Rethrow the error to indicate failure
    }
};
exports.main = main;
