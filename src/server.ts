import express, { type Request, type Response } from 'express'

const port = process.env.PORT || 5000

const app = express();

app.get('/', (req: Request, res: Response) => { 
    res.send('Hello World');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});