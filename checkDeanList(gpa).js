// Function to check Dean's List eligibility
function checkDeanList(gpa) {
    if (gpa >= 3.50) {
        return "Dean's List Eligible";
    } else {
        return "Not Dean's List Eligible";
    }
}

// Multi-Dimensional Array: student records
let studentData = [
    ["Ali Bin Ahmad", 15, 3.75],
    ["Bala A/L Muthu", 12, 3.40],
    ["Siti Nurhaliza", 18, 4.00],
    ["Wong Mei Ling", 10, 3.50],
    ["David Lee", 15, 2.95]
];

// Display student data and Dean's List status
for (let i = 0; i < studentData.length; i++) {
    let name = studentData[i][0];
    let creditHours = studentData[i][1];
    let gpa = studentData[i][2];

    console.log(
        "Name: " + name +
        ", Credit Hours: " + creditHours +
        ", GPA: " + gpa +
        ", Status: " + checkDeanList(gpa)
    );
}