function calculateResult() {

    // Get values from input fields
    let name = document.getElementById("name").value;
    let sub1 = parseInt(document.getElementById("sub1").value);
    let sub2 = parseInt(document.getElementById("sub2").value);
    let sub3 = parseInt(document.getElementById("sub3").value);

    // Check if any field is empty
    if (name === "" || isNaN(sub1) || isNaN(sub2) || isNaN(sub3)) {
        document.getElementById("result").innerHTML =
            "Please enter all details correctly!";
        return;
    }

    // Calculate total and percentage
    let total = sub1 + sub2 + sub3;
    let percentage = total / 3;
    let grade = "";

    // Decide grade
    if (percentage >= 90) {
        grade = "A+";
    } 
    else if (percentage >= 75) {
        grade = "A";
    } 
    else if (percentage >= 60) {
        grade = "B";
    } 
    else if (percentage >= 50) {
        grade = "C";
    } 
    else {
        grade = "Fail";
    }

    // Display result
    document.getElementById("result").innerHTML =
        "Student Name: " + name + "<br>" +
        "Total Marks: " + total + "<br>" +
        "Percentage: " + percentage.toFixed(2) + "%<br>" +
        "Grade: " + grade;
}