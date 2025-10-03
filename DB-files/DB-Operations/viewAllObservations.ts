import {ScanCommand} from "@aws-sdk/client-dynamodb";
import {client} from "../index.js";

function toCompatible(itemsArray) {
    const newArray = []
    for (const item of itemsArray) {
        const coords = {
            latitude: item.latitude.N,
            longitude: item.longitude.N,
            accuracy: item.accuracy.N
        }
        const compatibleItem = {
            ObservationID: item.ObservationID.S,
            notes: item.notes.S,
            UserID: item.UserID.S,
            coords: coords,
            verificationRating: item.verificationRating.N,
            timestamp: item.timestamp.N,
            imageLocation: item.imageLocation.S,
        }

        newArray.push(compatibleItem)
    }
    return newArray;
}


export const viewAllObservations = async () => {

    const scanInput = {
        TableName: "Observations",
    };

    const command = new ScanCommand(scanInput);

    try {
        const results = await client.send(command);
        return toCompatible(results.Items);
    } catch (error) {
        console.error("Error Viewing results:", error);
        throw error;
    }
}