"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.insertObservation = void 0;
const client_dynamodb_1 = require("@aws-sdk/client-dynamodb");
// import {Observation} from './interfaces';
const index_js_1 = require("../index.js");
const uuid_1 = require("uuid");
const test_Upload_1 = require("../../DB-files/DB-Operations/s3-Operations/test-Upload");
const insertObservation = async (o) => {
    const imageLocation = await (0, test_Upload_1.processFile)(o.image);
    // console.log(observation.image)
    if (!imageLocation) {
        throw new Error("Failed to process image.");
    }
    const ObservationID = (0, uuid_1.v4)();
    const params = {
        TableName: "Observations",
        Item: {
            UserID: { S: o.UserID },
            ObservationID: { S: ObservationID },
            verificationRating: { N: String(o.verificationRating) },
            latitude: { N: String(o.latitude) },
            longitude: { N: String(o.longitude) },
            accuracy: { N: String(o.accuracy) },
            timestamp: { N: String(o.timestamp) },
            imageLocation: { S: imageLocation },
            notes: { S: String(o.notes) }
        }
    };
    try {
        console.log("o.UserID: ", o.UserID);
        const command = new client_dynamodb_1.PutItemCommand(params);
        const response = await index_js_1.client.send(command);
        // console.log("Observation inserted successfully:", response);
        return response;
    }
    catch (error) {
        console.error("Error inserting observation:", error);
        throw error;
    }
};
exports.insertObservation = insertObservation;
