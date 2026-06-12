const students = [

    {
        name:"Swetha",
        maths:90,
        science:85,
        english:88
    },

    {
        name:"Priya",
        maths:95,
        science:92,
        english:91
    },

    {
        name:"Arun",
        maths:78,
        science:80,
        english:75
    },

    {
        name:"Kavin",
        maths:88,
        science:84,
        english:90
    }

];

let totalStudents = students.length;

let totalMarks = 0;

let topStudent = "";

let highest = 0;

students.forEach(student=>{

    let total =
        student.maths +
        student.science +
        student.english;

    totalMarks += total;

    if(total > highest){

        highest = total;

        topStudent =
            student.name;
    }

});

let averageMarks =
(
totalMarks /
(totalStudents * 3)
).toFixed(2);

document.getElementById(
    "totalStudents"
).innerText =
    totalStudents;

document.getElementById(
    "averageMarks"
).innerText =
    averageMarks;

document.getElementById(
    "topStudent"
).innerText =
    topStudent;

new Chart(

document.getElementById(
    "marksChart"
),

{
    type:"bar",

    data:{

        labels:
        students.map(
            s=>s.name
        ),

        datasets:[{

            label:"Total Marks",

            data:
            students.map(
                s=>
                s.maths+
                s.science+
                s.english
            )

        }]
    }
});

new Chart(

document.getElementById(
    "subjectChart"
),

{
    type:"pie",

    data:{

        labels:[
            "Maths",
            "Science",
            "English"
        ],

        datasets:[{

            data:[
                88,
                85,
                86
            ]

        }]
    }
});