export type ResultQuizType = {
    id: number,
    test: {
        name: string,
        questions: Array<{
            question: string,
            answers: Array<{
                correct?: boolean,
                answer: string
            }>
        }>
    },

}