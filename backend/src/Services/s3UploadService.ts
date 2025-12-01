// This service handles the actual communication with the cloud provider (AWS S3 in this example).

import AWS from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';

// Initialize S3 (ensure AWS credentials are set in environment or AWS config)
const s3 = new AWS.S3({
    accessKeyId: String(process.env.AWS_ACCESS_KEY_ID),
    secretAccessKey: String(process.env.AWS_SECRET_ACCESS_KEY),
    region: String(process.env.AWS_REGION)
});

const S3_BUCKET = process.env.S3_BUCKET_NAME;

/**
 * Uploads a file buffer to S3 and returns the URL and key.
 * @param file The file object from Multer (req.file)
 * @returns { key: string, url_s3: string }
 */
export const uploadImageToS3 = async (file: Express.Multer.File) => {
    // Generate a unique file name (UUID)
    const imageKeyId = uuidv4();
    const fileExtension = file.originalname.split('.').pop();
    const uniqueKey = `${imageKeyId}.${fileExtension}`;

    const params: AWS.S3.PutObjectRequest = {
        Bucket: String(S3_BUCKET),
        Key: uniqueKey, // The file path/name in S3
        Body: file.buffer, // The file buffer from Multer
        ContentType: file.mimetype, // The MIME type
    };

    try {
        const data = await s3.upload(params).promise();
        
        return {
            key: uniqueKey, // This is your file name/id for database reference
            url_s3: data.Location, // The permanent public URL
            fileFormat: String(fileExtension)
        };
    } catch (error) {
        console.error('S3 Upload Error:', error);
        throw new Error('Failed to upload image to cloud storage.');
    }
};

/**
 * @async
 * @function deleteImageFromS3
 * @description Deletes an object (image) from the configured AWS S3 bucket.
 * @param {string} key The unique key (file name/path) of the object to delete.
 * @returns {Promise<void>}
 */
export const deleteImageFromS3 = async (key: string): Promise<void> => {
    if (!key) {
        throw new Error("S3 key (file name) is required for deletion.");
    }
    
    // Parameters for the delete operation
    const params: AWS.S3.DeleteObjectRequest = {
        Bucket: String(S3_BUCKET),
        Key: key, // The unique file name (keyId) of the image to delete
    };

    try {
        // Send the delete request to S3 and wait for the response
        await s3.deleteObject(params).promise();
        console.log(`Successfully deleted object with key: ${key} from S3.`);
    } catch (error) {
        // Log the error but rethrow a clean error message. 
        // Note: S3 delete requests typically succeed even if the object doesn't exist, 
        // but network/credential errors can still occur.
        console.error('S3 Deletion Error:', error);
        throw new Error(`Failed to delete image with key ${key} from cloud storage.`);
    }
};