"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.processFile = void 0;
const turn_file_multi_1 = require("./turn-file_multi");
const client_s3_1 = require("@aws-sdk/client-s3");
const lib_storage_1 = require("@aws-sdk/lib-storage");
const uuid_1 = require("uuid");
const region = "us-east-1";
const s3Client = new client_s3_1.S3Client({
    region,
    endpoint: "http://localhost:4566",
    credentials: {
        accessKeyId: "test",
        secretAccessKey: "test",
    },
    forcePathStyle: true
});
async function s3MultipartUpload(bucket, key, file) {
    const upload = new lib_storage_1.Upload({
        client: s3Client,
        params: {
            Bucket: bucket,
            Key: key,
            Body: file,
        },
    });
    try {
        await upload.done();
        console.log(`File uploaded successfully to ${bucket}/${key}`);
        return `https://${bucket}.s3.${region}.amazonaws.com/${key}`; // return the location of the file
    }
    catch (e) {
        console.error("Upload failed", e);
        return undefined;
    }
}
const id = (0, uuid_1.v4)();
async function processFile(encodedFileString) {
    try {
        const chunks = await (0, turn_file_multi_1.splitFileToChunks)(encodedFileString);
        const chunkBuffers = Buffer.concat(chunks);
        const location = await s3MultipartUpload("test-cow", "test-photos/" + (0, uuid_1.v4)() + ".jpg", chunkBuffers);
        console.log(location); // For testing
        return location;
    }
    catch (err) {
        console.error(err);
        return undefined;
    }
}
exports.processFile = processFile;
