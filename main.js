function generateReport(studentName, score, subject) {
  let Grade = "";
  let status = "";

  if (score >= 90) {
    Grade = "Grade: A ";
    status = "Status: Excellent 🔥";
  } else if (score >= 75 && score < 90) {
    Grade = "Grade: B ";
    status = "Status: Very Good ";
  } else if (score >= 60 && score < 75) {
    Grade = "Grade: C ";
    status = "Status: Good 🙂";
  } else {
    Grade = " Grade: F";
    status = "Status: Needs Improvement 😔";
  }

  
  return `
<div class="card">
 <h1> Student Report📜</h1>
 <hr>
<div>  name : ${studentName}</div>  
<div class="score">score: ${score}</div>
<div>  subject : ${subject}</div>
<div>${Grade}</div>      
<div class="status">${status}</div>
</div>

   `;
}

document.write(generateReport("Ali", 90, "Math"));
