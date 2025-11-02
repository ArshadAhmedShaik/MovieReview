const express = require("express");
const app = express();
const port = 3000;
const data = require('./data.json');
const path = require('path');

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.redirect("/movies");
});

app.get("/movies", (req, res) => {
    const { genre } = req.query;
    console.log(genre);
    let movies = data.movies;
    if (genre) {
        movies = movies.filter((m) => {
            return m.genre.toLowerCase() === genre.toLowerCase();
        });
    }
    console.log(movies)
    res.render("movies", {movies, genre});
});

app.get("/movies/:id", (req, res) => {
        const { id } = req.params;
        const movies = data.movies;
        const movie = movies.find((m) => {
                return m.id == id;
        });
        console.log(movie);
        if(!movie) {
            return res.status(404).send("Movie not found!");
        }

    res.render("movieDetails", { movie });            

})

app.use((req, res) => {
        res.send("Page Not found!");
});

app.listen(port, (req, res) => {
        console.log(`App is listening at port ${port}`);
})