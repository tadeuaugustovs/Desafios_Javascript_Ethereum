function getAverage(scores) {
  let sum = 0;
  for (const score of scores) {
    sum += score;
  }
  return sum / scores.length;
}

function getGrade(score) {
  if (score === 100) {
    return "A++";
  } else if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 60) {
    return "D";
  } else {
    return "F";
  }
}

function hasPassingGrade(score) {
  return getGrade(score) !== "F";
}

function studentMsg(totalScores, studentScore) {
  const classAverage = getAverage(totalScores);
  const studentGrade = getGrade(studentScore);

  let finalMessage;
  if (hasPassingGrade(studentScore)) {
    finalMessage = "Você passou no curso.";
  } else {
    finalMessage = "Você reprovou no curso.";
  }

  return `Média da turma: ${classAverage}. Sua nota: ${studentGrade}. ${finalMessage}`;
}

console.log(studentMsg([92, 88, 12, 77, 57, 100, 67, 38, 97, 89], 37));
// "Média da turma: 71.7. Sua nota: F. Você reprovou no curso."

console.log(studentMsg([56, 23, 89, 42, 75, 11, 68, 34, 91, 19], 100));
// "Média da turma: 50.8. Sua nota: A++. Você passou no curso."
