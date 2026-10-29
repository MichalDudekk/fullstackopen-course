import express, { type Request } from 'express';
const app = express();
const PORT = 3003;
import { calculateBmi, type BmiResult } from './bmiCalculator.ts';

app.get('/hello', (_req, res) => {
    res.send('Hello Full Stack!');
});

app.get(
    '/bmi',
    (
        req: Request<
            object,
            object,
            object,
            { weight: string; height: string }
        >,
        res,
    ) => {
        const weight = Number(req.query.weight);
        const height = Number(req.query.height);

        if (isNaN(weight) || isNaN(height))
            return res.status(400).json({ error: 'malformatted parameters' });

        const result: BmiResult = calculateBmi(height, weight);
        return res.json({
            weight,
            height,
            bmi: result,
        });
    },
);

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
