import path from 'path';
import express from 'express';
import type { Request, Response } from 'express';

export const Subrouter = express.Router();

// Get the directory name for ES Modules
const __dirname = import.meta.dirname;

Subrouter.get(/^\/$|^\/sub(.html)?$/, (req: Request, res: Response) => {
    // 1. Point to the HTML file, NOT the .ts file
    // 2. Use path.join to go from /routers -> up one level -> public -> views -> subdir
    const filePath = path.join(__dirname, '..', 'public', 'views', 'subdir', 'sub.html');
    
    res.sendFile(filePath);
    console.log("The sub page was summoned! ⛩️");
});

export default Subrouter;