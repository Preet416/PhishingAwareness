function checkQuiz() {

    let score = 0;

    const questions = ['q1','q2','q3','q4','q5'];

    questions.forEach(question => {
        const answer =
            document.querySelector(`input[name="${question}"]:checked`);

        if(answer && answer.value === "correct"){
            score++;
        }
    });

    document.getElementById("result").innerHTML =
        `You scored ${score} out of 5`;
}