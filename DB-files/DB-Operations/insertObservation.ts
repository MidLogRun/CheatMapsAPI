import {PutItemCommand, PutItemCommandInput, AttributeValue} from "@aws-sdk/client-dynamodb";
// import {Observation} from './interfaces';
import {client} from '../index.js';
import {v4 as uuidv4} from 'uuid';
import {processFile} from '../../DB-files/DB-Operations/s3-Operations/test-Upload';


type ObservationInput = {
    UserID: string;
    notes: string;
    verificationRating: number;
    latitude: number;
    longitude: number;
    accuracy: number;
    timestamp: number; //epoch ms
    image: string;
}

export const insertObservation = async (o: ObservationInput) => {
    const imageLocation = await processFile(o.image);
    // console.log(observation.image)

    if (!imageLocation) {
        throw new Error("Failed to process image.");
    }

    const ObservationID = uuidv4();


    const params: PutItemCommandInput = {
        TableName: "Observations",
        Item: {
            UserID: {S: o.UserID},
            ObservationID: {S: ObservationID},
            verificationRating: {N: String(o.verificationRating)},
            latitude: {N: String(o.latitude)},
            longitude: {N: String(o.longitude)},
            accuracy: {N: String(o.accuracy)},
            timestamp: {N: String(o.timestamp)},
            imageLocation: {S: imageLocation},
            notes: {S: String(o.notes)}
        }
    }


    try {
        console.log("o.UserID: ", o.UserID);
        const command = new PutItemCommand(params);
        const response = await client.send(command);
        // console.log("Observation inserted successfully:", response);
        return response;
    } catch (error) {
        console.error("Error inserting observation:", error);
        throw error;
    }
};