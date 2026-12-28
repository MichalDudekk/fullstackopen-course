import express, { type Request, type Response } from 'express';
const app = express();
const PORT = 3000;
import { calculateBmi, type BmiResult } from './bmiCalculator.ts';
import {
    calculateExercises,
    // type Result,
    type CalculateExercisesArgs,
} from './exerciseCalculator.ts';

app.use(express.json());

app.get('/hello', (_req, res) => {
    res.send('Hello Full Stack!');
});

app.post(
    '/exercises',
    (
        req: Request<
            object,
            object,
            { daily_exercises: number[]; target: number }
        >,
        res: Response,
    ) => {
        if (
            req.body === undefined ||
            req.body.daily_exercises === undefined ||
            req.body.target === undefined
        ) {
            res.status(400).json({
                error: 'parameters missing',
            });
            return;
        }
        const { daily_exercises, target } = req.body;
        const args: CalculateExercisesArgs = [daily_exercises, target];
        try {
            const result = calculateExercises(...args);
            res.json(result);
        } catch (err: unknown) {
            if (err instanceof Error) {
                res.status(400).json({
                    error: 'malformatted parameters',
                });
                return;
            } else
                res.status(400).json({
                    error: `unknown error: ${err}`,
                });
        }
    },
);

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
