const express = require('express')

const app = express()

app.set("view engine", "ejs")

app.use(express.urlencoded())

const student = [{
    id: 1,
    name: "eajaz"
},
{
    id: 2,
    name: "gani"
}
]

app.get("/", (req, res) => {
    res.render("home", { student })
})
app.post("/insertData", (req, res) => {
    const { id, name } = req.body;
    let obj = { id, name }
    student.push(obj)
    res.redirect("/")
})

app.get("/edit/:id", (req, res) => {


    try {
        const Edit = student.find(s => s.id == req.params.id);

        if (!Edit) {
            return res.redirect("/");
        }
        res.render("edit", { student: Edit });

    } catch (error) {
        console.log("Error")

    }

});

app.post("/update/:id", (req, res) => {


    try {
        const { id, name } = req.body;
        const index = student.findIndex(s => s.id == id);
        if (index !== -1) {
            student[index] = { id, name };
        }
        res.redirect("/");
    } catch (error) {
        console.log('Error')

    }

});

app.post("/delete", (req, res) => {

    try {
        const { delete: id } = req.body;
        const index = student.findIndex(s => s.id == id);
        if (index !== -1) {
            student.splice(index, 1);
        }
        res.redirect("/");
    } catch (error) {
        console.log(Error)
    }

});

app.listen(5300, () => {
    console.log("server Listen")
})


