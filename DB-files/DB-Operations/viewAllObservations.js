"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.viewAllObservations = void 0;
const client_dynamodb_1 = require("@aws-sdk/client-dynamodb");
const index_js_1 = require("../index.js");
function toCompatible(itemsArray) {
    const newArray = [];
    for (const item of itemsArray) {
        const coords = {
            latitude: item.latitude.N,
            longitude: item.longitude.N,
            accuracy: item.accuracy.N
        };
        const compatibleItem = {
            ObservationID: item.ObservationID.S,
            notes: item.notes.S,
            UserID: item.UserID.S,
            coords: coords,
            verificationRating: item.verificationRating.N,
            timestamp: item.timestamp.N,
            imageLocation: item.imageLocation.S,
        };
        newArray.push(compatibleItem);
    }
    return newArray;
}
const viewAllObservations = async () => {
    const scanInput = {
        TableName: "Observations",
    };
    const command = new client_dynamodb_1.ScanCommand(scanInput);
    try {
        const results = await index_js_1.client.send(command);
        return toCompatible(results.Items);
    }
    catch (error) {
        console.error("Error Viewing results:", error);
        throw error;
    }
};
exports.viewAllObservations = viewAllObservations;
