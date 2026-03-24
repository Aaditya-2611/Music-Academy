function enroll() {
    alert("Enrollment is coming soon. Stay tuned!");
  }
  
  function takeTest() {
    const ready = confirm("Have you completed your course?");
    if (ready) {
      alert("Congrats! You’ll receive your certificate via email soon.");
    } else {
      alert("Please complete the course first.");
    }
  }
  