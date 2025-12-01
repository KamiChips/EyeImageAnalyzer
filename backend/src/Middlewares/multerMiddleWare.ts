import multer from 'multer';

// Define the storage engine: use memory storage to avoid saving files to disk
const storage = multer.memoryStorage();

// Multer limits (for security)
const limits = {
    fileSize: 1024 * 1024 * 5, // 5 MB file size limit
};

// File filter to accept only images
const fileFilter = (req: any, file: any, cb: any) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Only image files are allowed!'), false);
    }
};

// The Multer instance configured for single file upload named 'image'
export const upload = multer({ 
    storage: storage,
    limits: limits,
    fileFilter: fileFilter 
}).single('image'); 
// The string 'image' MUST match the field name in your frontend form data.